// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  Product,
  ProductChanges,
  ProductInput,
} from './models/product.models';
import type { ProductGateway } from './ports/product-gateway.port';

export interface UseProductCrudResult {
  products: Product[];
  loading: boolean;
  error: string | null;
  create(input: ProductInput): Promise<void>;
  update(id: string, changes: ProductChanges): Promise<void>;
  remove(id: string): Promise<void>;
  reload(): Promise<void>;
}

const LOAD_ERROR = 'No fue posible cargar los productos.';
const CREATE_ERROR = 'No fue posible crear el producto.';
const UPDATE_ERROR = 'No fue posible actualizar el producto.';
const DELETE_ERROR = 'No fue posible eliminar el producto.';

function resolveErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim().length > 0) {
    return error;
  }

  return fallback;
}

export function useProductCrud(
  gateway: ProductGateway,
): UseProductCrudResult {
  throw new Error('TODO(reto): useProductCrud');
}