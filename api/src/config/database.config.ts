export type ProductRepositoryDriver = 'dynamodb' | 'mongodb';

export interface DynamoDbConfig {
  endpoint: string;
  region: string;
  tableName: string;
}

export interface MongoDbConfig {
  uri: string;
  database: string;
}

export interface DatabaseConfig {
  dynamodb: DynamoDbConfig;
  mongodb: MongoDbConfig;
  activeRepository: ProductRepositoryDriver;
}

export const DATABASE_CONFIG = 'DATABASE_CONFIG';
export const DEFAULT_DYNAMODB_TABLE = 'products';
export const DEFAULT_MONGODB_DATABASE = 'product_catalog';

function readValue(value: string | undefined, fallback: string): string {
  const normalized = value?.trim();
  return normalized && normalized.length > 0 ? normalized : fallback;
}

function readRepositoryDriver(value: string | undefined): ProductRepositoryDriver {
  const driver = readValue(value, 'dynamodb').toLowerCase();

  if (driver === 'dynamodb' || driver === 'mongodb') {
    return driver;
  }

  throw new Error(
    `PRODUCT_REPOSITORY must be "dynamodb" or "mongodb"; received "${value}".`,
  );
}

/**
 * Construye la configuración sin resolver credenciales: el SDK de AWS y el
 * driver de MongoDB conservan la responsabilidad de leer sus proveedores
 * estándar de autenticación.
 */
export function loadDatabaseConfig(
  environment: NodeJS.ProcessEnv = process.env,
): DatabaseConfig {
  const region = readValue(
    environment.AWS_REGION ?? environment.AWS_DEFAULT_REGION,
    'us-east-1',
  );

  return {
    dynamodb: {
      endpoint: readValue(
        environment.DYNAMODB_ENDPOINT,
        'http://localhost:8000',
      ),
      region,
      tableName: readValue(
        environment.DYNAMODB_TABLE,
        DEFAULT_DYNAMODB_TABLE,
      ),
    },
    mongodb: {
      uri: readValue(environment.MONGODB_URI, 'mongodb://localhost:27017'),
      database: readValue(
        environment.MONGODB_DATABASE,
        DEFAULT_MONGODB_DATABASE,
      ),
    },
    activeRepository: readRepositoryDriver(environment.PRODUCT_REPOSITORY),
  };
}

export function resolveDatabaseConfig(
  environment: NodeJS.ProcessEnv = process.env,
): DatabaseConfig {
  return loadDatabaseConfig(environment);
}