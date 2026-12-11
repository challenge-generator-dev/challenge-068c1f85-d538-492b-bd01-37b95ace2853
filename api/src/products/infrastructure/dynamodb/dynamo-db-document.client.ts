import {
  DynamoDBClient,
  DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import {
  DeleteCommand,
  DeleteCommandInput,
  DynamoDBDocumentClient,
  GetCommand,
  GetCommandInput,
  PutCommand,
  PutCommandInput,
  QueryCommand,
  QueryCommandInput,
  ScanCommand,
  ScanCommandInput,
} from '@aws-sdk/lib-dynamodb';
import { Injectable, OnModuleDestroy, Optional } from '@nestjs/common';
import {
  DynamoDbConfig,
  loadDatabaseConfig,
} from '../../../config/database.config';
import { DynamoDbClient } from './dynamo-db.client';

export type DynamoDocument = Record<string, unknown>;
export type DynamoKey = Record<string, unknown>;

export interface DynamoQueryOptions {
  keyConditionExpression: string;
  filterExpression?: string;
  expressionAttributeNames?: Record<string, string>;
  expressionAttributeValues?: Record<string, unknown>;
  indexName?: string;
  limit?: number;
  scanIndexForward?: boolean;
  consistentRead?: boolean;
}

export interface DynamoScanOptions {
  filterExpression?: string;
  expressionAttributeNames?: Record<string, string>;
  expressionAttributeValues?: Record<string, unknown>;
  indexName?: string;
  limit?: number;
  consistentRead?: boolean;
  exclusiveStartKey?: DynamoKey;
}

export interface DynamoUpdateOptions {
  key: DynamoKey;
  updateExpression: string;
  conditionExpression?: string;
  expressionAttributeNames?: Record<string, string>;
  expressionAttributeValues?: Record<string, unknown>;
  returnValues?:
    | 'NONE'
    | 'ALL_OLD'
    | 'UPDATED_OLD'
    | 'ALL_NEW'
    | 'UPDATED_NEW';
}

interface ResolvedDynamoSettings {
  endpoint: string;
  region: string;
  tableName: string;
}

/**
 * Cliente de documentos de DynamoDB. Los repositorios trabajan con objetos
 * planos y expresiones ya construidas, sin conocer los comandos del SDK.
 * La edicion de productos NO vive aqui: la aplica el repositorio dueño
 * (DynamoProductRepository / MongoProductRepository), que consume este cliente.
 */
@Injectable()
export class DynamoDbDocumentClient implements OnModuleDestroy {
  private readonly documentClient: DynamoDBDocumentClient;
  private readonly baseClient: DynamoDBClient;
  private readonly tableName: string;
  private readonly ownsBaseClient: boolean;

  constructor(@Optional() dynamoDbClient?: DynamoDbClient) {
    const settings = this.resolveSettings();
    const sharedClient = dynamoDbClient?.getClient();

    this.tableName = dynamoDbClient?.getTableName() || settings.tableName;

    if (sharedClient) {
      this.baseClient = sharedClient;
      this.ownsBaseClient = false;
    } else {
      this.baseClient = new DynamoDBClient(this.buildClientConfig(settings));
      this.ownsBaseClient = true;
    }

    this.documentClient = DynamoDBDocumentClient.from(this.baseClient, {
      marshallOptions: {
        removeUndefinedValues: true,
        convertEmptyValues: false,
      },
      unmarshallOptions: {
        wrapNumbers: false,
      },
    });
  }

  getDocumentClient(): DynamoDBDocumentClient {
    return this.documentClient;
  }

  getClient(): DynamoDBDocumentClient {
    return this.documentClient;
  }

  getTableName(): string {
    return this.tableName;
  }

  async putItem(
    item: DynamoDocument,
    tableName: string = this.tableName,
  ): Promise<void> {
    const input: PutCommandInput = {
      TableName: tableName,
      Item: item,
    };

    await this.documentClient.send(new PutCommand(input));
  }

  async getItem<T extends DynamoDocument = DynamoDocument>(
    key: DynamoKey,
    tableName: string = this.tableName,
  ): Promise<T | null> {
    const input: GetCommandInput = {
      TableName: tableName,
      Key: key,
    };

    const result = await this.documentClient.send(new GetCommand(input));
    return (result.Item as T | undefined) ?? null;
  }

  async deleteItem(
    key: DynamoKey,
    tableName: string = this.tableName,
  ): Promise<void> {
    const input: DeleteCommandInput = {
      TableName: tableName,
      Key: key,
    };

    await this.documentClient.send(new DeleteCommand(input));
  }

  async queryItems<T extends DynamoDocument = DynamoDocument>(
    options: DynamoQueryOptions,
    tableName: string = this.tableName,
  ): Promise<T[]> {
    const input: QueryCommandInput = {
      TableName: tableName,
      IndexName: options.indexName,
      KeyConditionExpression: options.keyConditionExpression,
      FilterExpression: options.filterExpression,
      ExpressionAttributeNames: options.expressionAttributeNames,
      ExpressionAttributeValues: options.expressionAttributeValues,
      Limit: options.limit,
      ScanIndexForward: options.scanIndexForward,
      ConsistentRead: options.consistentRead,
    };

    const result = await this.documentClient.send(new QueryCommand(input));
    return (result.Items as T[] | undefined) ?? [];
  }

  async scanItems<T extends DynamoDocument = DynamoDocument>(
    options: DynamoScanOptions = {},
    tableName: string = this.tableName,
  ): Promise<T[]> {
    const input: ScanCommandInput = {
      TableName: tableName,
      IndexName: options.indexName,
      FilterExpression: options.filterExpression,
      ExpressionAttributeNames: options.expressionAttributeNames,
      ExpressionAttributeValues: options.expressionAttributeValues,
      Limit: options.limit,
      ConsistentRead: options.consistentRead,
      ExclusiveStartKey: options.exclusiveStartKey,
    };

    const result = await this.documentClient.send(new ScanCommand(input));
    return (result.Items as T[] | undefined) ?? [];
  }

  async send<TResult = unknown>(command: unknown): Promise<TResult> {
    const sender = this.documentClient.send.bind(
      this.documentClient,
    ) as (input: unknown) => Promise<unknown>;

    return (await sender(command)) as TResult;
  }

  put(item: DynamoDocument, tableName?: string): Promise<void> {
    return this.putItem(item, tableName);
  }

  get<T extends DynamoDocument = DynamoDocument>(
    key: DynamoKey,
    tableName?: string,
  ): Promise<T | null> {
    return this.getItem<T>(key, tableName);
  }

  delete(key: DynamoKey, tableName?: string): Promise<void> {
    return this.deleteItem(key, tableName);
  }

  query<T extends DynamoDocument = DynamoDocument>(
    options: DynamoQueryOptions,
    tableName?: string,
  ): Promise<T[]> {
    return this.queryItems<T>(options, tableName);
  }

  scan<T extends DynamoDocument = DynamoDocument>(
    options: DynamoScanOptions = {},
    tableName?: string,
  ): Promise<T[]> {
    return this.scanItems<T>(options, tableName);
  }

  onModuleDestroy(): void {
    if (this.ownsBaseClient) {
      this.baseClient.destroy();
    }
  }

  private resolveSettings(): ResolvedDynamoSettings {
    const fallback: ResolvedDynamoSettings = {
      endpoint: process.env.DYNAMODB_ENDPOINT ?? 'http://localhost:4566',
      region: process.env.AWS_REGION ?? 'us-east-1',
      tableName: process.env.DYNAMODB_TABLE ?? 'products',
    };

    const config: DynamoDbConfig = loadDatabaseConfig().dynamodb;

    return {
      endpoint: config.endpoint?.trim() || fallback.endpoint,
      region: config.region?.trim() || fallback.region,
      tableName: config.tableName?.trim() || fallback.tableName,
    };
  }

  private buildClientConfig(
    settings: ResolvedDynamoSettings,
  ): DynamoDBClientConfig {
    const clientConfig: DynamoDBClientConfig = {
      region: settings.region,
    };

    const endpoint = settings.endpoint;

    if (endpoint) {
      clientConfig.endpoint = endpoint;

      const hasCredentials =
        Boolean(process.env.AWS_ACCESS_KEY_ID) &&
        Boolean(process.env.AWS_SECRET_ACCESS_KEY);

      if (!hasCredentials) {
        clientConfig.credentials = {
          accessKeyId: 'local',
          secretAccessKey: 'local',
        };
      }
    }

    return clientConfig;
  }
}