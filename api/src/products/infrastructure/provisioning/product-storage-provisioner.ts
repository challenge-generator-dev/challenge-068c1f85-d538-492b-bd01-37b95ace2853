// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable, Optional } from '@nestjs/common';
import { DatabaseConfig } from '../../../config/database.config';
import {
  STORAGE_STATUS,
  StorageProvisionReport,
  createStorageProvisionReport,
} from '../../core/models/storage-provision-report';
import { DynamoDbClient } from '../dynamodb/dynamo-db.client';
import { MongoDbClient } from '../mongodb/mongo-db.client';

export const PRODUCT_DATABASE_CONFIG = 'PRODUCT_DATABASE_CONFIG';

@Injectable()
export class ProductStorageProvisioner {
  constructor(
    @Optional()
    private readonly dynamoDbClient?: DynamoDbClient,
    @Optional()
    private readonly mongoDbClient?: MongoDbClient,
    @Optional()
    @Inject(PRODUCT_DATABASE_CONFIG)
    private readonly databaseConfig?: DatabaseConfig,
  ) {}

  async provision(): Promise<StorageProvisionReport> {
    throw new Error('TODO(reto): provision');
  }

  async checkStorage(): Promise<StorageProvisionReport> {
    throw new Error('TODO(reto): checkStorage');
  }

  async provisionStorage(): Promise<StorageProvisionReport> {
    throw new Error('TODO(reto): provisionStorage');
  }

  async ensureStorage(): Promise<StorageProvisionReport> {
    throw new Error('TODO(reto): ensureStorage');
  }

  async check(): Promise<StorageProvisionReport> {
    throw new Error('TODO(reto): check');
  }

  private pendingReport(): StorageProvisionReport {
    throw new Error('TODO(reto): pendingReport');
  }
}

export { ProductStorageProvisioner as StorageProvisioner };