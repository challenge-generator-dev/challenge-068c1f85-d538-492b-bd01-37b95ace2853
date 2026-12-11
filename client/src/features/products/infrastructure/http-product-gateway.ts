import {
  API_BASE_URL,
  buildApiUrl,
  resolveApiBaseUrl,
} from '../../../config/api-config';
import type {
  Product,
  ProductChanges,
  ProductInput,
  StorageProvisionReport,
} from '../core/models/product.models';
import {
  ProductGatewayError,
  type ProductGateway,
  type ProductGatewayOperation,
  type StorageHealthGateway,
} from '../core/ports/product-gateway.port';

function extractApiErrorMessage(payload: unknown): string | null {
  if (typeof payload === 'string') {
    return payload.trim() || null;
  }

  if (typeof payload !== 'object' || payload === null) {
    return null;
  }

  const body = payload as Record<string, unknown>;

  for (const key of ['message', 'error', 'detail'] as const) {
    const value = body[key];

    if (typeof value === 'string' && value.trim()) {
      return value.trim();
    }

    if (Array.isArray(value)) {
      const messages = value.filter(
        (item): item is string =>
          typeof item === 'string' && item.trim().length > 0,
      );

      if (messages.length > 0) {
        return messages.join(' ');
      }
    }
  }

  return null;
}

export class HttpProductGateway
  implements ProductGateway, StorageHealthGateway
{
  private readonly baseUrl: string;
  private readonly fetcher: typeof fetch;

  constructor(baseUrl: string = API_BASE_URL, fetcher?: typeof fetch) {
    this.baseUrl = resolveApiBaseUrl(baseUrl);

    if (fetcher) {
      this.fetcher = fetcher;
    } else if (typeof globalThis.fetch === 'function') {
      this.fetcher = globalThis.fetch.bind(globalThis);
    } else {
      throw new Error('El entorno actual no dispone de fetch para consumir la API.');
    }
  }

  async createProduct(input: ProductInput): Promise<Product> {
    return this.request<Product>('createProduct', '/products', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  }

  async listProducts(): Promise<Product[]> {
    return this.request<Product[]>('listProducts', '/products', {
      method: 'GET',
    });
  }

  async getProduct(id: string): Promise<Product> {
    return this.request<Product>(
      'getProduct',
      `/products/${encodeURIComponent(id)}`,
      { method: 'GET' },
    );
  }

  async updateProduct(
    id: string,
    changes: ProductChanges,
  ): Promise<Product> {
    return this.request<Product>(
      'updateProduct',
      `/products/${encodeURIComponent(id)}`,
      {
        method: 'PUT',
        body: JSON.stringify(changes),
      },
    );
  }

  async deleteProduct(id: string): Promise<void> {
    await this.request<void>(
      'deleteProduct',
      `/products/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
    );
  }

  async checkStorage(): Promise<StorageProvisionReport> {
    return this.request<StorageProvisionReport>(
      'checkStorage',
      '/health/storage',
      { method: 'GET' },
    );
  }

  private async request<T>(
    operation: ProductGatewayOperation,
    path: string,
    init: RequestInit,
  ): Promise<T> {
    const headers = new Headers(init.headers);
    headers.set('Accept', 'application/json');

    if (init.body !== undefined && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    let response: Response;

    try {
      response = await this.fetcher(buildApiUrl(path, this.baseUrl), {
        ...init,
        headers,
      });
    } catch (cause) {
      throw new ProductGatewayError(
        operation,
        'No fue posible conectar con la API de productos.',
        { cause },
      );
    }

    if (!response.ok) {
      const message = await this.readErrorMessage(response);
      throw new ProductGatewayError(operation, message, {
        status: response.status,
      });
    }

    if (response.status === 204) {
      return undefined as T;
    }

    let rawBody: string;
    try {
      rawBody = await response.text();
    } catch (cause) {
      throw new ProductGatewayError(
        operation,
        'No fue posible leer la respuesta de la API.',
        { cause },
      );
    }

    if (!rawBody.trim()) {
      return undefined as T;
    }

    try {
      return JSON.parse(rawBody) as T;
    } catch (cause) {
      throw new ProductGatewayError(
        operation,
        'La API respondió con un cuerpo JSON inválido.',
        { cause },
      );
    }
  }

  private async readErrorMessage(response: Response): Promise<string> {
    const status = response.statusText
      ? `${response.status} ${response.statusText}`
      : String(response.status);
    const fallback = `La API respondió con estado HTTP ${status}.`;

    try {
      const rawBody = await response.text();
      const text = rawBody.trim();

      if (!text) {
        return fallback;
      }

      try {
        const payload: unknown = JSON.parse(text);
        return extractApiErrorMessage(payload) ?? fallback;
      } catch {
        return text.length > 280 ? `${text.slice(0, 280)}…` : text;
      }
    } catch {
      return fallback;
    }
  }
}

export default HttpProductGateway;