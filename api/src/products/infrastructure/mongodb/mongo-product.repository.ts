// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable, Optional } from '@nestjs/common';
import { Product, ProductPatch } from '../../core/models/product.models';
import { ProductNotFoundError } from '../../core/models/product-not-found.error';
import { ProductRepository } from '../../core/ports/product-repository.port';
import { ProductWriteOptimizer } from '../../core/product-write-optimizer';
import { MongoDbClient } from './mongo-db.client';

export const MONGO_PRODUCT_COLLECTION = 'MONGO_PRODUCT_COLLECTION';

const PRODUCTS_COLLECTION = 'products';

export interface MongoProductDocument {
  _id?: string;
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  nameNormalized: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Contrato mínimo de la colección que necesita el repositorio. Permite usar el
 * driver real de MongoDB y, en pruebas, un doble en memoria sin servidor.
 */
export interface MongoCollectionLike {
  insertOne(document: MongoProductDocument): Promise<unknown>;
  findOne(
    filter: Record<string, unknown>,
  ): Promise<MongoProductDocument | null>;
  updateOne(
    filter: Record<string, unknown>,
    update: Record<string, unknown>,
  ): Promise<unknown>;
  deleteOne(filter: Record<string, unknown>): Promise<unknown>;
  find(filter: Record<string, unknown>): {
    toArray(): Promise<MongoProductDocument[]>;
  };
}

@Injectable()
export class MongoProductRepository implements ProductRepository {
  private readonly writeOptimizer = new ProductWriteOptimizer();

  private injectedCollection?: MongoCollectionLike;
  private mongoDbClient?: MongoDbClient;
  private resolvedCollection?: MongoCollectionLike;

  constructor(
    @Optional()
    @Inject(MONGO_PRODUCT_COLLECTION)
    collectionOrClient?: MongoCollectionLike | MongoDbClient,
    @Optional() mongoDbClient?: MongoDbClient,
  ) {
    if (this.looksLikeCollection(collectionOrClient)) {
      this.injectedCollection = collectionOrClient;
    } else if (collectionOrClient) {
      this.mongoDbClient = collectionOrClient as MongoDbClient;
    }

    if (mongoDbClient) {
      this.mongoDbClient = mongoDbClient;
    }
  }

  async create(product: Product): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async findByName(name: string): Promise<Product | null> {
    throw new Error('TODO(reto): findByName');
  }

  async update(id: string, patch: ProductPatch): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  private toDocument(product: Product): MongoProductDocument {
    throw new Error('TODO(reto): toDocument');
  }

  private toDomain(document: MongoProductDocument): Product {
    throw new Error('TODO(reto): toDomain');
  }

  private normalizeName(name: string): string {
    throw new Error('TODO(reto): normalizeName');
  }

  private async collection(): Promise<MongoCollectionLike> {
    throw new Error('TODO(reto): collection');
  }

  private async resolveCollectionFromClient(
    client: unknown,
  ): Promise<MongoCollectionLike | null> {
    throw new Error('TODO(reto): resolveCollectionFromClient');
  }

  private looksLikeCollection(value: unknown): value is MongoCollectionLike {
    if (!value || typeof value !== 'object') {
      return false;
    }

    const candidate = value as Record<string, unknown>;

    return (
      typeof candidate.insertOne === 'function' &&
      typeof candidate.findOne === 'function' &&
      typeof candidate.updateOne === 'function' &&
      typeof candidate.deleteOne === 'function' &&
      typeof candidate.find === 'function'
    );
  }
}