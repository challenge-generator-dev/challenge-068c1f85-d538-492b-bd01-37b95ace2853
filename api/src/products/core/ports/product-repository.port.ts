import {
  Product,
  ProductChanges,
  ProductPatch,
} from '../models/product.models';

export const PRODUCT_REPOSITORY = 'PRODUCT_REPOSITORY';
export const PRODUCT_REPOSITORY_TOKEN = PRODUCT_REPOSITORY;

/**
 * Puerto de salida del catálogo. El núcleo desconoce si la implementación usa
 * una tabla de DynamoDB o una colección de MongoDB.
 */
export interface ProductRepository {
  create(product: Product): Promise<Product>;

  findAll(): Promise<Product[]>;

  findById(id: string): Promise<Product | null>;

  findByName(name: string): Promise<Product | null>;

  update(id: string, patch: ProductPatch): Promise<Product>;

  delete(id: string): Promise<void>;
}

export interface ProductRepositoryWriteContext {
  repository: ProductRepositoryDriverName;
  operation: 'create' | 'update' | 'delete';
}

export type ProductRepositoryDriverName = 'dynamodb' | 'mongodb';

export type ProductRepositoryChanges = ProductChanges;