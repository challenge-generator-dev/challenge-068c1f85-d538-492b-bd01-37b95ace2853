import {
  Collection,
  Db,
  Document,
  MongoClient,
  MongoClientOptions,
} from 'mongodb';
import { Injectable, OnModuleDestroy } from '@nestjs/common';
import {
  MongoDbConfig,
  loadDatabaseConfig,
} from '../../../config/database.config';

interface ResolvedMongoSettings {
  uri: string;
  database: string;
  collection: string;
}

/**
 * Administra la conexión perezosa a MongoDB y expone la base y la colección de
 * productos. No contiene operaciones CRUD: el repositorio decide qué hacer con
 * la colección. La configuración se lee de loadDatabaseConfig(), no de un
 * token inyectado que ningún módulo registra.
 */
@Injectable()
export class MongoDbClient implements OnModuleDestroy {
  private readonly settings: ResolvedMongoSettings;
  private client?: MongoClient;
  private connecting?: Promise<MongoClient>;

  constructor() {
    this.settings = this.resolveSettings();
  }

  getDatabaseName(): string {
    return this.settings.database;
  }

  getCollectionName(): string {
    return this.settings.collection;
  }

  isConnected(): boolean {
    return this.client !== undefined;
  }

  async connect(): Promise<MongoClient> {
    if (this.client) {
      return this.client;
    }

    if (!this.connecting) {
      this.connecting = this.openConnection();
    }

    try {
      this.client = await this.connecting;
      return this.client;
    } catch (error) {
      this.connecting = undefined;
      throw error;
    }
  }

  async getClient(): Promise<MongoClient> {
    return this.connect();
  }

  async getDb(): Promise<Db> {
    const client = await this.connect();
    return client.db(this.settings.database);
  }

  async getDatabase(): Promise<Db> {
    return this.getDb();
  }

  async db(): Promise<Db> {
    return this.getDb();
  }

  async getCollection<TSchema extends Document = Document>(
    collectionName: string = this.settings.collection,
  ): Promise<Collection<TSchema>> {
    const database = await this.getDb();
    return database.collection<TSchema>(collectionName);
  }

  async getProductsCollection<
    TSchema extends Document = Document,
  >(): Promise<Collection<TSchema>> {
    return this.getCollection<TSchema>(this.settings.collection);
  }

  async collection<TSchema extends Document = Document>(
    collectionName: string = this.settings.collection,
  ): Promise<Collection<TSchema>> {
    return this.getCollection<TSchema>(collectionName);
  }

  async ping(): Promise<boolean> {
    try {
      const database = await this.getDb();
      await database.command({ ping: 1 });
      return true;
    } catch {
      return false;
    }
  }

  async close(): Promise<void> {
    const client = this.client;
    this.client = undefined;
    this.connecting = undefined;

    if (client) {
      await client.close();
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.close();
  }

  private async openConnection(): Promise<MongoClient> {
    const options: MongoClientOptions = {
      serverSelectionTimeoutMS: 5000,
      appName: 'product-catalog',
    };

    const client = new MongoClient(this.settings.uri, options);
    await client.connect();
    return client;
  }

  private resolveSettings(): ResolvedMongoSettings {
    const fallback: ResolvedMongoSettings = {
      uri: process.env.MONGODB_URI?.trim() || 'mongodb://localhost:27017',
      database: process.env.MONGODB_DATABASE?.trim() || 'products',
      collection: process.env.MONGODB_COLLECTION?.trim() || 'products',
    };

    const mongoConfig: MongoDbConfig = loadDatabaseConfig().mongodb;

    return {
      uri: mongoConfig.uri?.trim() || fallback.uri,
      database: mongoConfig.database?.trim() || fallback.database,
      collection: fallback.collection,
    };
  }
}