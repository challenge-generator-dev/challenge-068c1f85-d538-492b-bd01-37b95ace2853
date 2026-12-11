export const PRODUCT_FIELDS = ['name', 'price', 'stock', 'category'] as const;

export type ProductField = (typeof PRODUCT_FIELDS)[number];

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductInput {
  name: string;
  price: number;
  stock: number;
  category: string;
}

export interface ProductChanges {
  name?: string;
  price?: number;
  stock?: number;
  category?: string;
}

export interface StorageProvisionReport {
  ready: boolean;
  dynamodb: string;
  mongodb: string;
  checkedAt: string;
}

export type ProductFieldErrors = Partial<Record<ProductField, string>>;

export function createEmptyProductInput(): ProductInput {
  return {
    name: '',
    price: 0,
    stock: 0,
    category: '',
  };
}

export function isProductField(value: string): value is ProductField {
  return (PRODUCT_FIELDS as readonly string[]).includes(value);
}