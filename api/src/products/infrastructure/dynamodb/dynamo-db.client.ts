import {
  CreateTableCommand,
  CreateTableCommandInput,
  DescribeTableCommand,
  DynamoDBClient as AwsDynamoDbClient,
  DynamoDBClientConfig,
  ResourceNotFoundException,
  TableDescription,
} from '@aws-sdk/client-dynamodb';
import { Injectable, OnModuleDestroy } from '@nestjs/common';
import {
  DynamoDbConfig,
  loadDatabaseConfig,
} from '../../../config/database.config';

export interface DynamoTableProvisionResult {
  tableName: string;
  status: 'exists' | 'created';
  table: TableDescription;
}

/**
 * Cliente base de DynamoDB. Lee su configuración directamente de
 * loadDatabaseConfig(), porque ningún módulo registra un token de configuración
 * que pueda inyectarse por @Inject.
 */
@Injectable()
export class DynamoDbClient implements OnModuleDestroy {
  private readonly client: AwsDynamoDbClient;
  private readonly tableName: string;

  constructor() {
    const settings: DynamoDbConfig = loadDatabaseConfig().dynamodb;
    const clientConfig: DynamoDBClientConfig = {
      region: settings.region,
    };

    if (settings.endpoint && settings.endpoint.trim().length > 0) {
      clientConfig.endpoint = settings.endpoint.trim();
    }

    this.tableName = settings.tableName;
    this.client = new AwsDynamoDbClient(clientConfig);
  }

  getClient(): AwsDynamoDbClient {
    return this.client;
  }

  getTableName(): string {
    return this.tableName;
  }

  async describeTable(
    tableName: string = this.tableName,
  ): Promise<TableDescription | null> {
    try {
      const response = await this.client.send(
        new DescribeTableCommand({ TableName: tableName }),
      );
      return response.Table ?? null;
    } catch (error: unknown) {
      if (this.isResourceNotFound(error)) {
        return null;
      }
      throw error;
    }
  }

  async tableExists(tableName: string = this.tableName): Promise<boolean> {
    return (await this.describeTable(tableName)) !== null;
  }

  async createTable(
    input: CreateTableCommandInput,
  ): Promise<TableDescription> {
    const response = await this.client.send(new CreateTableCommand(input));

    if (!response.TableDescription) {
      throw new Error(
        `DynamoDB did not return a description for table "${input.TableName}".`,
      );
    }

    return response.TableDescription;
  }

  async createProductsTable(
    tableName: string = this.tableName,
  ): Promise<TableDescription> {
    return this.createTable({
      TableName: tableName,
      BillingMode: 'PAY_PER_REQUEST',
      AttributeDefinitions: [{ AttributeName: 'id', AttributeType: 'S' }],
      KeySchema: [{ AttributeName: 'id', KeyType: 'HASH' }],
    });
  }

  async ensureProductsTable(
    tableName: string = this.tableName,
  ): Promise<DynamoTableProvisionResult> {
    const existing = await this.describeTable(tableName);

    if (existing) {
      return { tableName, status: 'exists', table: existing };
    }

    try {
      const table = await this.createProductsTable(tableName);
      return { tableName, status: 'created', table };
    } catch (error: unknown) {
      if (!this.isResourceInUse(error)) {
        throw error;
      }

      const concurrentTable = await this.describeTable(tableName);
      if (!concurrentTable) {
        throw error;
      }

      return { tableName, status: 'exists', table: concurrentTable };
    }
  }

  onModuleDestroy(): void {
    this.client.destroy();
  }

  private isResourceNotFound(error: unknown): boolean {
    return (
      error instanceof ResourceNotFoundException ||
      (error instanceof Error && error.name === 'ResourceNotFoundException')
    );
  }

  private isResourceInUse(error: unknown): boolean {
    return error instanceof Error && error.name === 'ResourceInUseException';
  }
}