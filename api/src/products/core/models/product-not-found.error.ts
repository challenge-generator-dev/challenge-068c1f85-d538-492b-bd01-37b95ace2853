export const PRODUCT_NOT_FOUND_CODE = 'PRODUCT_NOT_FOUND';

export interface ProductNotFoundErrorBody {
  code: typeof PRODUCT_NOT_FOUND_CODE;
  message: string;
  productId: string;
}

export class ProductNotFoundError extends Error {
  readonly code = PRODUCT_NOT_FOUND_CODE;
  readonly statusCode = 404;
  readonly productId: string;

  constructor(productId: string) {
    const normalizedId = productId?.trim() || 'unknown';
    super(`Product with id "${normalizedId}" was not found.`);

    this.name = 'ProductNotFoundError';
    this.productId = normalizedId;
    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ProductNotFoundError);
    }
  }

  toJSON(): ProductNotFoundErrorBody {
    return {
      code: this.code,
      message: this.message,
      productId: this.productId,
    };
  }

  static isInstance(error: unknown): error is ProductNotFoundError {
    return (
      error instanceof ProductNotFoundError ||
      (error instanceof Error &&
        error.name === 'ProductNotFoundError' &&
        'productId' in error)
    );
  }
}