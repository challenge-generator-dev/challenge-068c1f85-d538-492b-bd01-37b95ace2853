// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  Product,
  ProductChanges,
  ProductPatch,
} from './models/product.models';

/**
 * Calcula parches mínimos para que la capa de persistencia escriba solo los
 * campos que realmente cambiaron. El identificador y las marcas de tiempo no
 * forman parte del parche de negocio.
 */
export class ProductWriteOptimizer {
  buildPatch(current: Product, changes: ProductChanges): ProductPatch {
    throw new Error('TODO(reto): buildPatch');
  }

  hasChanges(patch: ProductPatch): boolean {
    throw new Error('TODO(reto): hasChanges');
  }
}