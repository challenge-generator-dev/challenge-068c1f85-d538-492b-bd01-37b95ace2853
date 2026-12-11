export const DEFAULT_API_BASE_URL = 'http://localhost:3000';

const ENV_API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string | undefined;

function stripTrailingSlashes(value: string): string {
  return value.replace(/\/+$/, '');
}

export function resolveApiBaseUrl(
  rawBaseUrl: string | undefined = ENV_API_BASE_URL,
): string {
  const candidate = rawBaseUrl?.trim() || DEFAULT_API_BASE_URL;

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(candidate);
  } catch {
    throw new Error(
      `VITE_API_BASE_URL debe ser una URL absoluta válida; se recibió "${candidate}".`,
    );
  }

  if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
    throw new Error('VITE_API_BASE_URL solo admite los protocolos HTTP o HTTPS.');
  }

  if (parsedUrl.username || parsedUrl.password) {
    throw new Error('VITE_API_BASE_URL no debe contener credenciales.');
  }

  if (parsedUrl.search || parsedUrl.hash) {
    throw new Error('VITE_API_BASE_URL no debe contener query strings ni fragmentos.');
  }

  return stripTrailingSlashes(candidate);
}

export function buildApiUrl(
  path: string,
  baseUrl: string = API_BASE_URL,
): string {
  const normalizedPath = path.trim();
  if (!normalizedPath) {
    throw new Error('La ruta de la API no puede estar vacía.');
  }

  const pathWithLeadingSlash = normalizedPath.startsWith('/')
    ? normalizedPath
    : `/${normalizedPath}`;

  return `${stripTrailingSlashes(baseUrl)}${pathWithLeadingSlash}`;
}

export const API_BASE_URL = resolveApiBaseUrl();