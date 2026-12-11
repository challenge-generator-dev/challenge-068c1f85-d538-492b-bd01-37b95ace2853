import { Module, Provider } from '@nestjs/common';
import {
  DatabaseConfig,
  loadDatabaseConfig,
} from './config/database.config';
import { ProductsController } from './products/infrastructure/http/products.controller';
import { StorageHealthController } from './products/infrastructure/http/storage-health.controller';
import { ProductCatalogService } from './products/core/product-catalog.service';
import { ProductWriteOptimizer } from './products/core/product-write-optimizer';
import {
  PRODUCT_REPOSITORY,
  ProductRepository,
} from './products/core/ports/product-repository.port';
import { DynamoDbClient } from './products/infrastructure/dynamodb/dynamo-db.client';
import { DynamoDbDocumentClient } from './products/infrastructure/dynamodb/dynamo-db-document.client';
import { DynamoProductRepository } from './products/infrastructure/dynamodb/dynamo-product.repository';
import { MongoDbClient } from './products/infrastructure/mongodb/mongo-db.client';
import { MongoProductRepository } from './products/infrastructure/mongodb/mongo-product.repository';
import {
  PRODUCT_DATABASE_CONFIG,
  ProductStorageProvisioner,
} from './products/infrastructure/provisioning/product-storage-provisioner';

// Un único token para la configuración: el mismo que consume el provisioner.
const DATABASE_CONFIG_TOKEN = PRODUCT_DATABASE_CONFIG;

// La configuración se lee una sola vez desde el entorno del servidor.
const databaseConfigProvider: Provider = {
  provide: DATABASE_CONFIG_TOKEN,
  useFactory: (): DatabaseConfig => loadDatabaseConfig(process.env),
};

// Los clientes de bajo nivel leen su propia configuración desde variables de entorno.
const dynamoDbClientProvider: Provider = {
  provide: DynamoDbClient,
  useFactory: (): DynamoDbClient => new DynamoDbClient(),
};

const mongoDbClientProvider: Provider = {
  provide: MongoDbClient,
  useFactory: (): MongoDbClient => new MongoDbClient(),
};

const dynamoDocumentClientProvider: Provider = {
  provide: DynamoDbDocumentClient,
  useFactory: (dynamoDbClient: DynamoDbClient): DynamoDbDocumentClient =>
    new DynamoDbDocumentClient(dynamoDbClient),
  inject: [DynamoDbClient],
};

const dynamoRepositoryProvider: Provider = {
  provide: DynamoProductRepository,
  useFactory: (
    documentClient: DynamoDbDocumentClient,
    dynamoDbClient: DynamoDbClient,
    writeOptimizer: ProductWriteOptimizer,
  ) =>
    new DynamoProductRepository(documentClient, dynamoDbClient, writeOptimizer),
  inject: [DynamoDbDocumentClient, DynamoDbClient, ProductWriteOptimizer],
};

const mongoRepositoryProvider: Provider = {
  provide: MongoProductRepository,
  useFactory: (mongoDbClient: MongoDbClient) =>
    new MongoProductRepository(mongoDbClient),
  inject: [MongoDbClient],
};

// Selecciona el repositorio activo según PRODUCT_REPOSITORY.
const activeRepositoryProvider: Provider = {
  provide: PRODUCT_REPOSITORY,
  useFactory: (
    config: DatabaseConfig,
    dynamoRepository: DynamoProductRepository,
    mongoRepository: MongoProductRepository,
  ): ProductRepository =>
    config.activeRepository === 'mongodb' ? mongoRepository : dynamoRepository,
  inject: [
    DATABASE_CONFIG_TOKEN,
    DynamoProductRepository,
    MongoProductRepository,
  ],
};

const productCatalogProvider: Provider = {
  provide: ProductCatalogService,
  useFactory: (
    repository: ProductRepository,
    writeOptimizer: ProductWriteOptimizer,
  ) => new ProductCatalogService(repository, writeOptimizer),
  inject: [PRODUCT_REPOSITORY, ProductWriteOptimizer],
};

const storageProvisionerProvider: Provider = {
  provide: ProductStorageProvisioner,
  useFactory: (
    dynamoDbClient: DynamoDbClient,
    mongoDbClient: MongoDbClient,
    config: DatabaseConfig,
  ) => new ProductStorageProvisioner(dynamoDbClient, mongoDbClient, config),
  inject: [DynamoDbClient, MongoDbClient, DATABASE_CONFIG_TOKEN],
};

// Cada tipo se registra exactamente una vez: los providers con `provide`
// son la única fuente de registro de estos componentes.
@Module({
  controllers: [ProductsController, StorageHealthController],
  providers: [
    databaseConfigProvider,
    { provide: ProductWriteOptimizer, useClass: ProductWriteOptimizer },
    dynamoDbClientProvider,
    mongoDbClientProvider,
    dynamoDocumentClientProvider,
    dynamoRepositoryProvider,
    mongoRepositoryProvider,
    activeRepositoryProvider,
    productCatalogProvider,
    storageProvisionerProvider,
    ProductCatalogService,
    ProductStorageProvisioner,
  ],
  exports: [
    PRODUCT_REPOSITORY,
    ProductCatalogService,
    ProductStorageProvisioner,
  ],
})
export class AppModule {}