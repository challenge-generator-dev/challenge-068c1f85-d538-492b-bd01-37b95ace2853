// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Optional } from '@nestjs/common';
import {
  Product,
  ProductPatch,
} from '../../core/models/product.models';
import { ProductRepository } from '../../core/ports/product-repository.port';
import { ProductWriteOptimizer } from '../../core/product-write-optimizer';
import { DynamoDbClient } from './dynamo-db.client';
import { DynamoDbDocumentClient } from './dynamo-db-document.client';

@Injectable()
export class DynamoProductRepository implements ProductRepository {
  private readonly writeOptimizer: ProductWriteOptimizer;

  constructor(
    @Optional()
    documentClientOrDbClient?: DynamoDbDocumentClient | DynamoDbClient,
    @Optional()
    dynamoDbClientOrOptimizer?: DynamoDbClient | ProductWriteOptimizer,
    @Optional()
    writeOptimizer?: ProductWriteOptimizer,
  ) {
    this.writeOptimizer =
      writeOptimizer ??
      (dynamoDbClientOrOptimizer instanceof ProductWriteOptimizer
        ? dynamoDbClientOrOptimizer
        : new ProductWriteOptimizer());
  }

  async create(product: Product): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async findAll(): Promise<Product[]> {
    // TODO(reto): leer los elementos de la tabla y reconstruir los productos.
    throw new Error('TODO(reto): implement DynamoProductRepository.findAll');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async findByName(name: string): Promise<Product | null> {
    // TODO(reto): consultar el indice de nombre normalizado.
    throw new Error('TODO(reto): implement DynamoProductRepository.findByName');
  }

  async update(id: string, patch: ProductPatch): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<void> {
    // TODO(reto): eliminar por identificador y resolver la ausencia de forma
    // coherente con el contrato ProductRepository.
    throw new Error('TODO(reto): implement DynamoProductRepository.delete');
  }
}