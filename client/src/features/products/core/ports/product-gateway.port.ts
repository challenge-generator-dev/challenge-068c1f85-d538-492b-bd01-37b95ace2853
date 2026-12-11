import type {
  Product,
  ProductChanges,
  ProductInput,
  StorageProvisionReport,
} from '../models/product.models';

export type ProductGatewayOperation =
  | 'createProduct'
  | 'listProducts'
  | 'getProduct'
  | 'updateProduct'
  | 'deleteProduct'
  | 'checkStorage';

export interface ProductGatewayErrorOptions {
  status?: number;
  cause?: unknown;
}

export class ProductGatewayError extends Error {
  readonly operation: ProductGatewayOperation;
  readonly status?: number;
  readonly cause?: unknown;

  constructor(
    operation: ProductGatewayOperation,
    message: string,
    options: ProductGatewayErrorOptions = {},
  ) {
    super(message);
    this.name = 'ProductGatewayError';
    this.operation = operation;
    this.status = options.status;
    this.cause = options.cause;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export interface ProductGateway {
  createProduct(input: ProductInput): Promise<Product>;
  listProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product>;
  updateProduct(id: string, changes: ProductChanges): Promise<Product>;
  deleteProduct(id: string): Promise<void>;
}

export interface StorageHealthGateway {
  checkStorage(): Promise<StorageProvisionReport>;
}