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

/**
 * Parche seguro para persistencia: las claves técnicas del producto quedan
 * fuera para que un adaptador no pueda reemplazarlas accidentalmente.
 */
export interface ProductPatch {
  name?: string;
  price?: number;
  stock?: number;
  category?: string;
}

export interface ProductPersistencePatch extends ProductPatch {
  nameNormalized?: string;
}

export interface StoredProduct extends Product {
  nameNormalized: string;
}

export type ProductUpdatePatch = ProductPatch;

export function normalizeProductName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLocaleLowerCase('es-CO');
}

export function createProductPatch(changes: ProductChanges): ProductPatch {
  const patch: ProductPatch = {};

  if (changes.name !== undefined) {
    patch.name = changes.name.trim().replace(/\s+/g, ' ');
  }

  if (changes.price !== undefined) {
    patch.price = changes.price;
  }

  if (changes.stock !== undefined) {
    patch.stock = changes.stock;
  }

  if (changes.category !== undefined) {
    patch.category = changes.category.trim();
  }

  return patch;
}

export function hasProductChanges(patch: ProductPatch): boolean {
  return Object.values(patch).some((value) => value !== undefined);
}