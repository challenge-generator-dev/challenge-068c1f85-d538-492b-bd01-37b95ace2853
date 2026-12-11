// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable, Optional } from '@nestjs/common';
import {
  Product,
  ProductChanges,
  ProductInput,
} from './models/product.models';
import {
  PRODUCT_REPOSITORY,
  ProductRepository,
} from './ports/product-repository.port';
import { ProductWriteOptimizer } from './product-write-optimizer';

@Injectable()
export class ProductCatalogService {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: ProductRepository,
    @Optional()
    private readonly writeOptimizer: ProductWriteOptimizer = new ProductWriteOptimizer(),
  ) {}

  async createProduct(input: ProductInput): Promise<Product> {
    // TODO(reto): normalizar y validar la entrada, comprobar el nombre
    // duplicado y delegar el alta en ProductRepository.
    throw new Error('TODO(reto): implement ProductCatalogService.createProduct');
  }

  async listProducts(): Promise<Product[]> {
    // TODO(reto): recuperar el catalogo completo desde el puerto de salida.
    throw new Error('TODO(reto): implement ProductCatalogService.listProducts');
  }

  async getProduct(id: string): Promise<Product> {
    // TODO(reto): consultar por identificador y lanzar ProductNotFoundError
    // cuando el repositorio no encuentre el producto.
    throw new Error('TODO(reto): implement ProductCatalogService.getProduct');
  }

  async updateProduct(
    id: string,
    changes: ProductChanges,
  ): Promise<Product> {
    // TODO(reto): validar los cambios, comprobar colisiones de nombre y
    // aplicar la actualizacion mediante el repositorio.
    throw new Error('TODO(reto): implement ProductCatalogService.updateProduct');
  }

  async deleteProduct(id: string): Promise<void> {
    // TODO(reto): comprobar la existencia del producto y delegar su baja.
    throw new Error('TODO(reto): implement ProductCatalogService.deleteProduct');
  }
}