# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `api/src/products/infrastructure/provisioning/product-storage-provisioner.ts` — La pieza p1 (definición idempotente de estructuras y verificación de conectividad, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/products/core/product-catalog.service.ts` — La pieza p2 (validación y orquestación de casos de uso CRUD, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/products/infrastructure/dynamodb/dynamo-product.repository.ts` — La pieza p3 (manipulación de elementos y expresiones de actualización en DynamoDB, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/products/infrastructure/mongodb/mongo-product.repository.ts` — La pieza p4 (manipulación de documentos y operaciones CRUD en MongoDB, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/products/core/product-write-optimizer.ts` — La pieza p6 (optimización de escrituras mediante parches mínimos y detección de operaciones innecesarias, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/products/infrastructure/http/products.controller.ts` — absorbida: fuga de la pieza p4
- `client/src/features/products/core/use-product-crud.ts` — La pieza p5 (orquestación de estado CRUD y manejo de errores en cliente, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `api` | `api/` | practice | server | Node | DynamoDB, MongoDB |
| `client` | `client/` | chapter, support | client | React | - |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB, MongoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd api && npm install --no-audit --no-fund && npm run build` — componente `api` (practice).
3. `cd client && npm install --no-audit --no-fund && npm run build` — componente `client` (chapter, support).

### Contratos entre componentes

- `api` expone http (api: http://localhost:3000):
  - `POST /products`
  - `GET /products`
  - `GET /products/{id}`
  - `PUT /products/{id}`
  - `DELETE /products/{id}`
  - `GET /health/storage`
- `client` expone http (api: http://localhost:3000):
  - `POST /products`
  - `GET /products`
  - `GET /products/{id}`
  - `PUT /products/{id}`
  - `DELETE /products/{id}`
  - `GET /health/storage`

## Herramientas

- **IntelliJ IDEA Debugger**: Depura el componente con la run-config de IntelliJ IDEA (menu Run, carpeta .run/): pone breakpoints donde implementas el reto y arranca en modo debug.

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Archivos que la arquitectura del reto declara y no estan

Creálos con implementacion real, en la capa que les corresponde:

- `api/src/acceptance/f1.test.ts`
- `api/src/acceptance/f2.test.ts`

## Como saber que terminaste

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Frontend, Especialidad Desarrollador, Tecnología React, Trainee L2

### Brecha de conocimiento
Construye operaciones básicas, como crear, obtener, actualizar y eliminar (CRUD), en bases de datos SQL o NoSQL utilizando definición y manipulación de datos (DDL y DML)

### Reto
- Tema: Construye operaciones CRUD en Bases de Datos SQL y NoSQL
- Seniority: trainee-l2
- Tipo: practical
- Título: Implementación de Operaciones CRUD en Bases de Datos SQL y NoSQL
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración del Entorno — objetivo: Configurar el entorno de desarrollo para trabajar con bases de datos SQL y NoSQL. — entregable (NO resolver): Guía reproducible de configuración local, acompañada de un aprovisionador ejecutable de las estructuras de productos y evidencia de sus pruebas.
- Fase 2: Implementación de Operaciones CRUD — objetivo: Implementar las operaciones CRUD para productos en bases de datos SQL y NoSQL. — entregable (NO resolver): Funciones que implementan las operaciones CRUD para productos en bases de datos SQL y NoSQL.
- Fase 3: Pruebas y Optimización — objetivo: Realizar pruebas y optimizar las operaciones CRUD implementadas. — entregable (NO resolver): Reporte de pruebas y optimización de escrituras, respaldado por ProductWriteOptimizer y por la evidencia ejecutable de sus casos de aceptación.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: api/package.json ===
{
  "name": "reto-nest",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1189.0",
    "@aws-sdk/lib-dynamodb": "3.1189.0",
    "@nestjs/common": "10.4.22",
    "@nestjs/core": "10.4.22",
    "@nestjs/platform-express": "10.4.22",
    "@types/supertest": "7.2.1",
    "class-transformer": "0.5.1",
    "class-validator": "0.15.1",
    "mongodb": "7.10.0",
    "reflect-metadata": "0.2.2",
    "rxjs": "7.8.2",
    "ts-node": "10.9.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: api/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}

// === ARCHIVO: api/src/config/database.config.ts ===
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

// === ARCHIVO: api/src/products/core/models/product.models.ts ===
export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductInput {
  name: string;
  price: number;
  stock: number;
  category: string;
}

export interface ProductChanges {
  name?: string;
  price?: number;
  stock?: number;
  category?: string;
}

/**
 * Parche seguro para persistencia: las claves técnicas del producto quedan
 * fuera para que un adaptador no pueda reemplazarlas accidentalmente.
 */
export interface ProductPatch {
  name?: string;
  price?: number;
  stock?: number;
  category?: string;
}

export interface ProductPersistencePatch extends ProductPatch {
  nameNormalized?: string;
}

export interface StoredProduct extends Product {
  nameNormalized: string;
}

export type ProductUpdatePatch = ProductPatch;

export function normalizeProductName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLocaleLowerCase('es-CO');
}

export function createProductPatch(changes: ProductChanges): ProductPatch {
  const patch: ProductPatch = {};

  if (changes.name !== undefined) {
    patch.name = changes.name.trim().replace(/\s+/g, ' ');
  }

  if (changes.price !== undefined) {
    patch.price = changes.price;
  }

  if (changes.stock !== undefined) {
    patch.stock = changes.stock;
  }

  if (changes.category !== undefined) {
    patch.category = changes.category.trim();
  }

  return patch;
}

export function hasProductChanges(patch: ProductPatch): boolean {
  return Object.values(patch).some((value) => value !== undefined);
}

// === ARCHIVO: api/src/products/core/models/product-not-found.error.ts ===
export const PRODUCT_NOT_FOUND_CODE = 'PRODUCT_NOT_FOUND';

export interface ProductNotFoundErrorBody {
  code: typeof PRODUCT_NOT_FOUND_CODE;
  message: string;
  productId: string;
}

export class ProductNotFoundError extends Error {
  readonly code = PRODUCT_NOT_FOUND_CODE;
  readonly statusCode = 404;
  readonly productId: string;

  constructor(productId: string) {
    const normalizedId = productId?.trim() || 'unknown';
    super(`Product with id "${normalizedId}" was not found.`);

    this.name = 'ProductNotFoundError';
    this.productId = normalizedId;
    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ProductNotFoundError);
    }
  }

  toJSON(): ProductNotFoundErrorBody {
    return {
      code: this.code,
      message: this.message,
      productId: this.productId,
    };
  }

  static isInstance(error: unknown): error is ProductNotFoundError {
    return (
      error instanceof ProductNotFoundError ||
      (error instanceof Error &&
        error.name === 'ProductNotFoundError' &&
        'productId' in error)
    );
  }
}

// === ARCHIVO: api/src/products/core/models/storage-provision-report.ts ===
export const STORAGE_STATUS = {
  ready: 'ready',
  created: 'created',
  missing: 'missing',
  unavailable: 'unavailable',
  skipped: 'skipped',
} as const;

export type StorageBackendStatus =
  (typeof STORAGE_STATUS)[keyof typeof STORAGE_STATUS];

export interface StorageProvisionReport {
  ready: boolean;
  dynamodb: string;
  mongodb: string;
  checkedAt: string;
}

export interface StorageProvisionReportInput {
  dynamodb: string;
  mongodb: string;
  checkedAt?: string | Date;
  ready?: boolean;
}

export function isOperationalStorageStatus(status: string): boolean {
  const normalized = status.trim().toLowerCase();
  return (
    normalized === STORAGE_STATUS.ready ||
    normalized === STORAGE_STATUS.created
  );
}

export function createStorageProvisionReport(
  input: StorageProvisionReportInput,
): StorageProvisionReport {
  const checkedAt =
    input.checkedAt instanceof Date
      ? input.checkedAt.toISOString()
      : input.checkedAt ?? new Date().toISOString();

  return {
    ready:
      input.ready ??
      (isOperationalStorageStatus(input.dynamodb) &&
        isOperationalStorageStatus(input.mongodb)),
    dynamodb: input.dynamodb,
    mongodb: input.mongodb,
    checkedAt,
  };
}

export const buildStorageProvisionReport = createStorageProvisionReport;

// === ARCHIVO: api/src/products/core/ports/product-repository.port.ts ===
import {
  Product,
  ProductChanges,
  ProductPatch,
} from '../models/product.models';

export const PRODUCT_REPOSITORY = 'PRODUCT_REPOSITORY';
export const PRODUCT_REPOSITORY_TOKEN = PRODUCT_REPOSITORY;

/**
 * Puerto de salida del catálogo. El núcleo desconoce si la implementación usa
 * una tabla de DynamoDB o una colección de MongoDB.
 */
export interface ProductRepository {
  create(product: Product): Promise<Product>;

  findAll(): Promise<Product[]>;

  findById(id: string): Promise<Product | null>;

  findByName(name: string): Promise<Product | null>;

  update(id: string, patch: ProductPatch): Promise<Product>;

  delete(id: string): Promise<void>;
}

export interface ProductRepositoryWriteContext {
  repository: ProductRepositoryDriverName;
  operation: 'create' | 'update' | 'delete';
}

export type ProductRepositoryDriverName = 'dynamodb' | 'mongodb';

export type ProductRepositoryChanges = ProductChanges;

// === ARCHIVO: api/src/products/infrastructure/dynamodb/dynamo-db.client.ts ===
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

// === ARCHIVO: api/src/products/infrastructure/mongodb/mongo-product.repository.ts ===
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

// === ARCHIVO: api/src/products/core/product-write-optimizer.ts ===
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

// === ARCHIVO: api/src/acceptance/f3.test.ts ===
import { Product, ProductPatch } from '../products/core/models/product.models';
import { ProductWriteOptimizer } from '../products/core/product-write-optimizer';

function buildProduct(overrides: Partial<Product> = {}): Product {
  const now = new Date('2026-02-15T09:30:00.000Z').toISOString();

  return {
    id: 'product-7',
    name: 'Monitor 24 pulgadas',
    price: 650000,
    stock: 8,
    category: 'Pantallas',
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

describe('ProductWriteOptimizer', () => {
  it('Parche limitado a campos modificados', () => {
    const optimizer = new ProductWriteOptimizer();
    const current = buildProduct();

    const patch = optimizer.buildPatch(current, {
      name: 'Monitor 27 pulgadas',
    });

    expect(patch).toEqual({ name: 'Monitor 27 pulgadas' });
    expect(patch).not.toHaveProperty('id');
    expect(patch).not.toHaveProperty('price');
    expect(optimizer.hasChanges(patch)).toBe(true);
  });

  it('Diagnóstico de una actualización sin cambios', () => {
    const optimizer = new ProductWriteOptimizer();
    const current = buildProduct();
    const changes = {
      name: current.name,
      price: current.price,
      stock: current.stock,
      category: current.category,
    };

    const patch = optimizer.buildPatch(current, changes);

    expect(patch).toEqual({});
    expect(optimizer.hasChanges(patch)).toBe(false);

    const writes: ProductPatch[] = [];
    if (optimizer.hasChanges(patch)) {
      writes.push(patch);
    }

    expect(writes).toHaveLength(0);
  });

  it('Parche de varios campos sin identificador', () => {
    const optimizer = new ProductWriteOptimizer();
    const current = buildProduct();

    const patch = optimizer.buildPatch(current, {
      name: 'Monitor curvo',
      price: 899000,
    });

    expect(patch).toEqual({
      name: 'Monitor curvo',
      price: 899000,
    });
    expect(patch).not.toHaveProperty('id');
    expect(patch).not.toHaveProperty('stock');
    expect(patch).not.toHaveProperty('category');
    expect(patch).not.toHaveProperty('createdAt');
    expect(patch).not.toHaveProperty('updatedAt');
  });
});

// === ARCHIVO: api/src/products/infrastructure/dynamodb/dynamo-db-document.client.ts ===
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

// === ARCHIVO: api/src/products/infrastructure/mongodb/mongo-db.client.ts ===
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

// === ARCHIVO: api/src/products/infrastructure/http/dto/create-product.dto.ts ===
import { Transform } from 'class-transformer';
import {
  IsDefined,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  Min,
} from 'class-validator';

/**
 * La validación HTTP rechaza espacios vacíos antes de que la petición llegue
 * al núcleo. No se convierten cadenas a números: el contrato exige tipos JSON
 * nativos para price y stock.
 */
function trimString(value: unknown): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

export class CreateProductDto {
  @Transform(({ value }) => trimString(value))
  @IsDefined({ message: 'name es obligatorio' })
  @IsString({ message: 'name debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'name no puede estar vacío' })
  name: string;

  @IsDefined({ message: 'price es obligatorio' })
  @IsNumber(
    { allowInfinity: false, allowNaN: false },
    { message: 'price debe ser un número finito' },
  )
  @Min(0, { message: 'price no puede ser negativo' })
  price: number;

  @IsDefined({ message: 'stock es obligatorio' })
  @IsInt({ message: 'stock debe ser un número entero' })
  @Min(0, { message: 'stock no puede ser negativo' })
  stock: number;

  @Transform(({ value }) => trimString(value))
  @IsDefined({ message: 'category es obligatoria' })
  @IsString({ message: 'category debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'category no puede estar vacía' })
  category: string;
}

// === ARCHIVO: api/src/products/infrastructure/http/dto/update-product.dto.ts ===
import { Transform } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  Min,
  Validate,
  ValidateIf,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

const PRODUCT_CHANGE_FIELDS = ['name', 'price', 'stock', 'category'] as const;

function trimString(value: unknown): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

/**
 * Una actualización vacía o compuesta únicamente por propiedades desconocidas
 * no representa un cambio. Esta restricción se evalúa sobre el objeto completo
 * para poder mirar los cuatro campos opcionales desde un solo validador.
 */
@ValidatorConstraint({ name: 'atLeastOneProductChange', async: false })
class AtLeastOneProductChangeConstraint
  implements ValidatorConstraintInterface
{
  validate(_value: unknown, args: ValidationArguments): boolean {
    const candidate = args.object as Record<string, unknown>;
    return PRODUCT_CHANGE_FIELDS.some(
      (field) => candidate[field] !== undefined,
    );
  }

  defaultMessage(): string {
    return 'debe enviar al menos uno de estos campos: name, price, stock o category';
  }
}

export class UpdateProductDto {
  @ValidateIf((_object, value) => value !== undefined)
  @Transform(({ value }) => trimString(value))
  @IsString({ message: 'name debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'name no puede estar vacío' })
  name?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsNumber(
    { allowInfinity: false, allowNaN: false },
    { message: 'price debe ser un número finito' },
  )
  @Min(0, { message: 'price no puede ser negativo' })
  price?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt({ message: 'stock debe ser un número entero' })
  @Min(0, { message: 'stock no puede ser negativo' })
  stock?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @Transform(({ value }) => trimString(value))
  @IsString({ message: 'category debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'category no puede estar vacía' })
  category?: string;

  /**
   * Propiedad sintética, sin datos de negocio: permite ejecutar una regla
   * entre campos incluso cuando el cuerpo recibido no contiene ninguno.
   */
  @Validate(AtLeastOneProductChangeConstraint, { always: true })
  private readonly _atLeastOneField?: undefined;
}

// === ARCHIVO: api/src/products/infrastructure/provisioning/product-storage-provisioner.ts ===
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

// === ARCHIVO: api/src/products/core/product-catalog.service.ts ===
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

// === ARCHIVO: api/src/products/infrastructure/dynamodb/dynamo-product.repository.ts ===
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

// === ARCHIVO: api/src/products/infrastructure/http/products.controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ProductCatalogService } from '../../core/product-catalog.service';
import { ProductNotFoundError } from '../../core/models/product-not-found.error';
import {
  Product,
  ProductChanges,
  ProductInput,
} from '../../core/models/product.models';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productCatalog: ProductCatalogService) {}

  @Post()
  async create(@Body() dto: CreateProductDto): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  @Get()
  async list(): Promise<Product[]> {
    return this.run(() => this.productCatalog.listProducts());
  }

  @Get(':id')
  async getById(@Param('id') id: string): Promise<Product> {
    return this.run(() => this.productCatalog.getProduct(id));
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateProductDto,
  ): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    await this.run(() => this.productCatalog.deleteProduct(id));
  }

  private toProductInput(dto: CreateProductDto): ProductInput {
    return {
      name: dto.name,
      price: dto.price,
      stock: dto.stock,
      category: dto.category,
    };
  }

  private toProductChanges(dto: UpdateProductDto): ProductChanges {
    const changes: ProductChanges = {};

    if (dto.name !== undefined) {
      changes.name = dto.name;
    }
    if (dto.price !== undefined) {
      changes.price = dto.price;
    }
    if (dto.stock !== undefined) {
      changes.stock = dto.stock;
    }
    if (dto.category !== undefined) {
      changes.category = dto.category;
    }

    return changes;
  }

  private async run<T>(operation: () => Promise<T>): Promise<T> {
    try {
      return await operation();
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  private toHttpException(error: unknown): Error {
    if (error instanceof HttpException) {
      return error;
    }

    if (ProductNotFoundError.isInstance(error)) {
      return new NotFoundException(error.toJSON());
    }

    const message = this.errorMessage(error);

    if (this.isConflict(error, message)) {
      return new ConflictException({
        statusCode: HttpStatus.CONFLICT,
        code: 'PRODUCT_CONFLICT',
        message,
      });
    }

    if (this.isValidationError(error, message)) {
      return new BadRequestException({
        statusCode: HttpStatus.BAD_REQUEST,
        code: 'INVALID_PRODUCT',
        message,
      });
    }

    return error instanceof Error ? error : new Error(message);
  }

  private isConflict(error: unknown, message: string): boolean {
    const candidate = this.asErrorRecord(error);
    const name = typeof candidate.name === 'string' ? candidate.name : '';
    const code =
      candidate.code === undefined ? '' : String(candidate.code);
    const searchable = `${name} ${code}`;

    return (
      candidate.statusCode === HttpStatus.CONFLICT ||
      candidate.status === HttpStatus.CONFLICT ||
      code === '11000' ||
      /duplicate|conflict|conditionalcheckfailed/i.test(searchable) ||
      /already exists|duplicate|conflict|ya existe|duplicad/i.test(message)
    );
  }

  private isValidationError(error: unknown, message: string): boolean {
    const candidate = this.asErrorRecord(error);
    const name = typeof candidate.name === 'string' ? candidate.name : '';
    const code =
      candidate.code === undefined ? '' : String(candidate.code);
    const searchable = `${name} ${code}`;

    return (
      /validation|invalid/i.test(searchable) ||
      /must be|required|invalid|at least one|non-negative|greater than|cannot be|no puede|negativ|vac[ií]o|empty/i.test(
        message,
      )
    );
  }

  private asErrorRecord(error: unknown): Record<string, unknown> {
    return typeof error === 'object' && error !== null
      ? (error as Record<string, unknown>)
      : {};
  }

  private errorMessage(error: unknown): string {
    if (error instanceof Error && error.message.trim().length > 0) {
      return error.message;
    }

    if (typeof error === 'string' && error.trim().length > 0) {
      return error;
    }

    return 'Unexpected product catalog error';
  }
}

// === ARCHIVO: api/src/products/infrastructure/http/storage-health.controller.ts ===
import {
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Post,
  ServiceUnavailableException,
} from '@nestjs/common';
import { StorageProvisionReport } from '../../core/models/storage-provision-report';
import { ProductStorageProvisioner } from '../provisioning/product-storage-provisioner';

@Controller('health/storage')
export class StorageHealthController {
  constructor(
    private readonly storageProvisioner: ProductStorageProvisioner,
  ) {}

  @Get()
  async checkStorage(): Promise<StorageProvisionReport> {
    return this.runStorageOperation(() =>
      this.storageProvisioner.checkStorage(),
    );
  }

  @Post()
  @HttpCode(HttpStatus.OK)
  async provisionStorage(): Promise<StorageProvisionReport> {
    return this.runStorageOperation(() =>
      this.storageProvisioner.provision(),
    );
  }

  private async runStorageOperation(
    operation: () => Promise<StorageProvisionReport>,
  ): Promise<StorageProvisionReport> {
    try {
      return await operation();
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      const message =
        error instanceof Error && error.message.trim().length > 0
          ? error.message
          : 'The storage backends could not be inspected';

      throw new ServiceUnavailableException({
        statusCode: HttpStatus.SERVICE_UNAVAILABLE,
        code: 'STORAGE_UNAVAILABLE',
        message,
        checkedAt: new Date().toISOString(),
      });
    }
  }
}

// === ARCHIVO: api/src/app.module.ts ===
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

// === ARCHIVO: api/src/main.ts ===
import 'reflect-metadata';

import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

const DEFAULT_PORT = 3000;
const DEFAULT_LOCAL_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4200',
  'http://127.0.0.1:4200',
  'http://localhost:8080',
  'http://127.0.0.1:8080',
];

const logger = new Logger('Bootstrap');

function resolvePort(): number {
  const rawPort = process.env.PORT;

  if (rawPort === undefined || rawPort.trim() === '') {
    return DEFAULT_PORT;
  }

  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`PORT must be an integer between 1 and 65535; received "${rawPort}".`);
  }

  return port;
}

function resolveCorsOrigins(): string[] {
  const configuredOrigins = (
    process.env.CORS_ORIGINS ??
    process.env.CORS_ORIGIN ??
    ''
  )
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  return configuredOrigins.length > 0
    ? [...new Set(configuredOrigins)]
    : [...DEFAULT_LOCAL_ORIGINS];
}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: resolveCorsOrigins(),
    credentials: true,
    methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
    exposedHeaders: ['Location'],
    maxAge: 600,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
      validationError: {
        target: false,
        value: false,
      },
    }),
  );

  app.enableShutdownHooks();

  const port = resolvePort();
  await app.listen(port, '0.0.0.0');

  const baseUrl = await app.getUrl();
  logger.log(`Product catalog API is listening on ${baseUrl}`);
  logger.log('CORS is enabled for the configured local client origins');
}

void bootstrap().catch((error: unknown) => {
  const details =
    error instanceof Error ? error.stack ?? error.message : String(error);

  logger.error(`Application bootstrap failed: ${details}`);
  process.exitCode = 1;
});

// === ARCHIVO: client/src/main.tsx ===
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ProductsPage } from './features/products/pages/products-page';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz para montar la aplicación.');
}

createRoot(rootElement).render(
  <StrictMode>
    <ProductsPage />
  </StrictMode>,
);

// === ARCHIVO: client/package.json ===
{
  "name": "reto-react",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc --noEmit && vite build",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "vitest": "4.0.18"
  },
  "devDependencies": {
    "@types/react": "18.3.31",
    "@types/react-dom": "18.3.7",
    "@vitejs/plugin-react": "4.7.0",
    "typescript": "5.7.3",
    "vite": "5.4.21"
  }
}

// === ARCHIVO: client/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": [
      "ES2020",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "strictPropertyInitialization": false,
    "noEmit": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "allowImportingTsExtensions": true,
    "useDefineForClassFields": true,
    "types": [
      "vite/client"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "src/**/*.test.ts",
    "src/**/*.test.tsx",
    "src/**/*.spec.ts",
    "src/**/*.spec.tsx"
  ]
}

// === ARCHIVO: client/vite.config.ts ===
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()] });

// === ARCHIVO: client/index.html ===
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Reto</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

// === ARCHIVO: client/src/vite-env.d.ts ===
/// <reference types="vite/client" />

// === ARCHIVO: client/src/features/products/core/models/product.models.ts ===
export const PRODUCT_FIELDS = ['name', 'price', 'stock', 'category'] as const;

export type ProductField = (typeof PRODUCT_FIELDS)[number];

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductInput {
  name: string;
  price: number;
  stock: number;
  category: string;
}

export interface ProductChanges {
  name?: string;
  price?: number;
  stock?: number;
  category?: string;
}

export interface StorageProvisionReport {
  ready: boolean;
  dynamodb: string;
  mongodb: string;
  checkedAt: string;
}

export type ProductFieldErrors = Partial<Record<ProductField, string>>;

export function createEmptyProductInput(): ProductInput {
  return {
    name: '',
    price: 0,
    stock: 0,
    category: '',
  };
}

export function isProductField(value: string): value is ProductField {
  return (PRODUCT_FIELDS as readonly string[]).includes(value);
}

// === ARCHIVO: client/src/features/products/core/ports/product-gateway.port.ts ===
import type {
  Product,
  ProductChanges,
  ProductInput,
  StorageProvisionReport,
} from '../models/product.models';

export type ProductGatewayOperation =
  | 'createProduct'
  | 'listProducts'
  | 'getProduct'
  | 'updateProduct'
  | 'deleteProduct'
  | 'checkStorage';

export interface ProductGatewayErrorOptions {
  status?: number;
  cause?: unknown;
}

export class ProductGatewayError extends Error {
  readonly operation: ProductGatewayOperation;
  readonly status?: number;
  readonly cause?: unknown;

  constructor(
    operation: ProductGatewayOperation,
    message: string,
    options: ProductGatewayErrorOptions = {},
  ) {
    super(message);
    this.name = 'ProductGatewayError';
    this.operation = operation;
    this.status = options.status;
    this.cause = options.cause;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export interface ProductGateway {
  createProduct(input: ProductInput): Promise<Product>;
  listProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product>;
  updateProduct(id: string, changes: ProductChanges): Promise<Product>;
  deleteProduct(id: string): Promise<void>;
}

export interface StorageHealthGateway {
  checkStorage(): Promise<StorageProvisionReport>;
}

// === ARCHIVO: client/src/config/api-config.ts ===
export const DEFAULT_API_BASE_URL = 'http://localhost:3000';

const ENV_API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string | undefined;

function stripTrailingSlashes(value: string): string {
  return value.replace(/\/+$/, '');
}

export function resolveApiBaseUrl(
  rawBaseUrl: string | undefined = ENV_API_BASE_URL,
): string {
  const candidate = rawBaseUrl?.trim() || DEFAULT_API_BASE_URL;

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(candidate);
  } catch {
    throw new Error(
      `VITE_API_BASE_URL debe ser una URL absoluta válida; se recibió "${candidate}".`,
    );
  }

  if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
    throw new Error('VITE_API_BASE_URL solo admite los protocolos HTTP o HTTPS.');
  }

  if (parsedUrl.username || parsedUrl.password) {
    throw new Error('VITE_API_BASE_URL no debe contener credenciales.');
  }

  if (parsedUrl.search || parsedUrl.hash) {
    throw new Error('VITE_API_BASE_URL no debe contener query strings ni fragmentos.');
  }

  return stripTrailingSlashes(candidate);
}

export function buildApiUrl(
  path: string,
  baseUrl: string = API_BASE_URL,
): string {
  const normalizedPath = path.trim();
  if (!normalizedPath) {
    throw new Error('La ruta de la API no puede estar vacía.');
  }

  const pathWithLeadingSlash = normalizedPath.startsWith('/')
    ? normalizedPath
    : `/${normalizedPath}`;

  return `${stripTrailingSlashes(baseUrl)}${pathWithLeadingSlash}`;
}

export const API_BASE_URL = resolveApiBaseUrl();

// === ARCHIVO: client/src/features/products/infrastructure/http-product-gateway.ts ===
import {
  API_BASE_URL,
  buildApiUrl,
  resolveApiBaseUrl,
} from '../../../config/api-config';
import type {
  Product,
  ProductChanges,
  ProductInput,
  StorageProvisionReport,
} from '../core/models/product.models';
import {
  ProductGatewayError,
  type ProductGateway,
  type ProductGatewayOperation,
  type StorageHealthGateway,
} from '../core/ports/product-gateway.port';

function extractApiErrorMessage(payload: unknown): string | null {
  if (typeof payload === 'string') {
    return payload.trim() || null;
  }

  if (typeof payload !== 'object' || payload === null) {
    return null;
  }

  const body = payload as Record<string, unknown>;

  for (const key of ['message', 'error', 'detail'] as const) {
    const value = body[key];

    if (typeof value === 'string' && value.trim()) {
      return value.trim();
    }

    if (Array.isArray(value)) {
      const messages = value.filter(
        (item): item is string =>
          typeof item === 'string' && item.trim().length > 0,
      );

      if (messages.length > 0) {
        return messages.join(' ');
      }
    }
  }

  return null;
}

export class HttpProductGateway
  implements ProductGateway, StorageHealthGateway
{
  private readonly baseUrl: string;
  private readonly fetcher: typeof fetch;

  constructor(baseUrl: string = API_BASE_URL, fetcher?: typeof fetch) {
    this.baseUrl = resolveApiBaseUrl(baseUrl);

    if (fetcher) {
      this.fetcher = fetcher;
    } else if (typeof globalThis.fetch === 'function') {
      this.fetcher = globalThis.fetch.bind(globalThis);
    } else {
      throw new Error('El entorno actual no dispone de fetch para consumir la API.');
    }
  }

  async createProduct(input: ProductInput): Promise<Product> {
    return this.request<Product>('createProduct', '/products', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  }

  async listProducts(): Promise<Product[]> {
    return this.request<Product[]>('listProducts', '/products', {
      method: 'GET',
    });
  }

  async getProduct(id: string): Promise<Product> {
    return this.request<Product>(
      'getProduct',
      `/products/${encodeURIComponent(id)}`,
      { method: 'GET' },
    );
  }

  async updateProduct(
    id: string,
    changes: ProductChanges,
  ): Promise<Product> {
    return this.request<Product>(
      'updateProduct',
      `/products/${encodeURIComponent(id)}`,
      {
        method: 'PUT',
        body: JSON.stringify(changes),
      },
    );
  }

  async deleteProduct(id: string): Promise<void> {
    await this.request<void>(
      'deleteProduct',
      `/products/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
    );
  }

  async checkStorage(): Promise<StorageProvisionReport> {
    return this.request<StorageProvisionReport>(
      'checkStorage',
      '/health/storage',
      { method: 'GET' },
    );
  }

  private async request<T>(
    operation: ProductGatewayOperation,
    path: string,
    init: RequestInit,
  ): Promise<T> {
    const headers = new Headers(init.headers);
    headers.set('Accept', 'application/json');

    if (init.body !== undefined && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    let response: Response;

    try {
      response = await this.fetcher(buildApiUrl(path, this.baseUrl), {
        ...init,
        headers,
      });
    } catch (cause) {
      throw new ProductGatewayError(
        operation,
        'No fue posible conectar con la API de productos.',
        { cause },
      );
    }

    if (!response.ok) {
      const message = await this.readErrorMessage(response);
      throw new ProductGatewayError(operation, message, {
        status: response.status,
      });
    }

    if (response.status === 204) {
      return undefined as T;
    }

    let rawBody: string;
    try {
      rawBody = await response.text();
    } catch (cause) {
      throw new ProductGatewayError(
        operation,
        'No fue posible leer la respuesta de la API.',
        { cause },
      );
    }

    if (!rawBody.trim()) {
      return undefined as T;
    }

    try {
      return JSON.parse(rawBody) as T;
    } catch (cause) {
      throw new ProductGatewayError(
        operation,
        'La API respondió con un cuerpo JSON inválido.',
        { cause },
      );
    }
  }

  private async readErrorMessage(response: Response): Promise<string> {
    const status = response.statusText
      ? `${response.status} ${response.statusText}`
      : String(response.status);
    const fallback = `La API respondió con estado HTTP ${status}.`;

    try {
      const rawBody = await response.text();
      const text = rawBody.trim();

      if (!text) {
        return fallback;
      }

      try {
        const payload: unknown = JSON.parse(text);
        return extractApiErrorMessage(payload) ?? fallback;
      } catch {
        return text.length > 280 ? `${text.slice(0, 280)}…` : text;
      }
    } catch {
      return fallback;
    }
  }
}

export default HttpProductGateway;

// === ARCHIVO: client/src/features/products/components/product-form.tsx ===
// Formulario presentacional sin estado propio: los campos son no controlados y se
// reinician con `key` desde el contenedor. Las validaciones se muestran con la API
// nativa del navegador (setCustomValidity / reportValidity).
import type { FormEvent, ReactNode } from 'react';
import {
  PRODUCT_FIELDS,
  type Product,
  type ProductField,
  type ProductFieldErrors,
  type ProductInput,
} from '../core/models/product.models';

export interface ProductFormValues {
  name: string;
  price: string;
  stock: string;
  category: string;
}

export interface ProductValidationContext {
  products?: readonly Product[];
  currentProductId?: string;
}

export interface ProductValidationResult {
  errors: ProductFieldErrors;
  input: ProductInput | null;
}

export type ProductFormSubmitHandler = (
  input: ProductInput,
  productId?: string,
) => void | Promise<void>;

export interface ProductFormProps {
  product?: Product | null;
  initialValues?: ProductInput | null;
  products?: readonly Product[];
  onSubmit: ProductFormSubmitHandler;
  onCancel?: () => void;
  isSubmitting?: boolean;
  submitError?: string | null;
}

export const EMPTY_PRODUCT_FORM_VALUES: Readonly<ProductFormValues> = {
  name: '',
  price: '',
  stock: '',
  category: '',
};

function toFormValues(
  product: Product | null,
  initialValues: ProductInput | null,
): ProductFormValues {
  const source = product ?? initialValues;

  if (!source) {
    return { ...EMPTY_PRODUCT_FORM_VALUES };
  }

  return {
    name: source.name,
    price: String(source.price),
    stock: String(source.stock),
    category: source.category,
  };
}

export function validateProductForm(
  values: ProductFormValues,
  context: ProductValidationContext = {},
): ProductValidationResult {
  const errors: ProductFieldErrors = {};
  const name = values.name.trim();
  const category = values.category.trim();
  const priceText = values.price.trim();
  const stockText = values.stock.trim();

  let price = 0;
  let stock = 0;

  if (!name) {
    errors.name = 'El nombre del producto es obligatorio.';
  } else {
    const duplicated = context.products?.some(
      (product) =>
        product.id !== context.currentProductId &&
        product.name.trim().toLocaleLowerCase() ===
          name.toLocaleLowerCase(),
    );

    if (duplicated) {
      errors.name = 'Ya existe un producto con ese nombre.';
    }
  }

  if (!priceText) {
    errors.price = 'El precio es obligatorio.';
  } else {
    price = Number(priceText);
    if (!Number.isFinite(price) || price < 0) {
      errors.price = 'El precio debe ser un número mayor o igual que cero.';
    }
  }

  if (!stockText) {
    errors.stock = 'El stock es obligatorio.';
  } else {
    stock = Number(stockText);
    if (!Number.isInteger(stock) || stock < 0) {
      errors.stock = 'El stock debe ser un número entero mayor o igual que cero.';
    }
  }

  if (!category) {
    errors.category = 'La categoría es obligatoria.';
  }

  const hasErrors = PRODUCT_FIELDS.some((field) => Boolean(errors[field]));

  return {
    errors,
    input: hasErrors ? null : { name, price, stock, category },
  };
}

function readField(data: FormData, field: ProductField): string {
  const value = data.get(field);
  return typeof value === 'string' ? value : '';
}

function readFormValues(data: FormData): ProductFormValues {
  return {
    name: readField(data, 'name'),
    price: readField(data, 'price'),
    stock: readField(data, 'stock'),
    category: readField(data, 'category'),
  };
}

function markField(
  form: HTMLFormElement,
  field: ProductField,
  message: string | undefined,
): void {
  const control = form.elements.namedItem(field);

  if (control instanceof HTMLInputElement) {
    control.setCustomValidity(message ?? '');
    control.setAttribute('aria-invalid', String(Boolean(message)));
  }
}

function renderField(
  field: ProductField,
  label: string,
  defaults: ProductFormValues,
  options: {
    type: 'text' | 'number';
    disabled: boolean;
    autoComplete?: string;
    min?: string;
    step?: string;
    inputMode?: 'decimal' | 'numeric' | 'text';
  },
): ReactNode {
  return (
    <div className="product-form__field" key={field}>
      <label htmlFor={`product-form-${field}`}>{label}</label>
      <input
        id={`product-form-${field}`}
        name={field}
        type={options.type}
        defaultValue={defaults[field]}
        disabled={options.disabled}
        required
        autoComplete={options.autoComplete}
        min={options.min}
        step={options.step}
        inputMode={options.inputMode}
      />
    </div>
  );
}

export function ProductForm({
  product = null,
  initialValues = null,
  products = [],
  onSubmit,
  onCancel,
  isSubmitting = false,
  submitError = null,
}: ProductFormProps) {
  const isEditing = product !== null;
  const defaults = toFormValues(product, initialValues);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const form = event.currentTarget;
    const validation = validateProductForm(
      readFormValues(new FormData(form)),
      { products, currentProductId: product?.id },
    );

    for (const field of PRODUCT_FIELDS) {
      markField(form, field, validation.errors[field]);
    }

    if (!validation.input) {
      form.reportValidity();
      return;
    }

    await onSubmit(validation.input, product?.id);
  };

  const handleInput = (event: FormEvent<HTMLFormElement>): void => {
    const target = event.target;

    if (target instanceof HTMLInputElement) {
      target.setCustomValidity('');
      target.setAttribute('aria-invalid', 'false');
    }
  };

  return (
    <form
      className="product-form"
      aria-labelledby="product-form-title"
      aria-busy={isSubmitting}
      onSubmit={handleSubmit}
      onInput={handleInput}
      noValidate
    >
      <div className="product-form__header">
        <h2 id="product-form-title">
          {isEditing ? 'Editar producto' : 'Nuevo producto'}
        </h2>
        <p>Completa los datos del producto. Todos los campos son obligatorios.</p>
      </div>

      {submitError ? (
        <div className="product-form__alert" role="alert">
          {submitError}
        </div>
      ) : null}

      <div className="product-form__grid">
        {renderField('name', 'Nombre', defaults, {
          type: 'text',
          disabled: isSubmitting,
          autoComplete: 'off',
        })}
        {renderField('price', 'Precio', defaults, {
          type: 'number',
          disabled: isSubmitting,
          min: '0',
          step: '0.01',
          inputMode: 'decimal',
        })}
        {renderField('stock', 'Stock', defaults, {
          type: 'number',
          disabled: isSubmitting,
          min: '0',
          step: '1',
          inputMode: 'numeric',
        })}
        {renderField('category', 'Categoría', defaults, {
          type: 'text',
          disabled: isSubmitting,
          autoComplete: 'off',
        })}
      </div>

      <p className="product-form__status" role="status" aria-live="polite">
        {isSubmitting ? 'Guardando producto…' : ''}
      </p>

      <div className="product-form__actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? 'Guardando…'
            : isEditing
              ? 'Guardar cambios'
              : 'Crear producto'}
        </button>
        {onCancel ? (
          <button type="button" onClick={onCancel} disabled={isSubmitting}>
            Cancelar
          </button>
        ) : null}
      </div>
    </form>
  );
}

export default ProductForm;

// === ARCHIVO: client/src/features/products/core/use-product-crud.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  Product,
  ProductChanges,
  ProductInput,
} from './models/product.models';
import type { ProductGateway } from './ports/product-gateway.port';

export interface UseProductCrudResult {
  products: Product[];
  loading: boolean;
  error: string | null;
  create(input: ProductInput): Promise<void>;
  update(id: string, changes: ProductChanges): Promise<void>;
  remove(id: string): Promise<void>;
  reload(): Promise<void>;
}

const LOAD_ERROR = 'No fue posible cargar los productos.';
const CREATE_ERROR = 'No fue posible crear el producto.';
const UPDATE_ERROR = 'No fue posible actualizar el producto.';
const DELETE_ERROR = 'No fue posible eliminar el producto.';

function resolveErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim().length > 0) {
    return error;
  }

  return fallback;
}

export function useProductCrud(
  gateway: ProductGateway,
): UseProductCrudResult {
  throw new Error('TODO(reto): useProductCrud');
}

// === ARCHIVO: client/src/features/products/components/product-table.tsx ===
import type { Product } from '../core/models/product.models';

export interface ProductTableProps {
  products: readonly Product[];
  loading?: boolean;
  disabled?: boolean;
  deletingId?: string | null;
  emptyMessage?: string;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

const priceFormatter = new Intl.NumberFormat('es-CO', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat('es-CO', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

function formatPrice(value: number): string {
  if (!Number.isFinite(value)) {
    return '—';
  }

  return `$${priceFormatter.format(value)}`;
}

function formatUpdatedAt(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Fecha no disponible';
  }

  return dateFormatter.format(date);
}

export function ProductTable({
  products,
  loading = false,
  disabled = false,
  deletingId = null,
  emptyMessage = 'No hay productos registrados. Usa el formulario para crear el primero.',
  onEdit,
  onDelete,
}: ProductTableProps) {
  if (loading && products.length === 0) {
    return (
      <div
        className="product-table product-table--loading"
        role="status"
        aria-live="polite"
      >
        <p>Cargando productos…</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="product-table product-table--empty">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="product-table" aria-busy={loading}>
      {loading ? (
        <p className="product-table__status" role="status" aria-live="polite">
          Actualizando productos…
        </p>
      ) : null}

      <div className="product-table__scroll">
        <table className="product-table__table">
          <caption className="product-table__caption">
            Listado de productos
          </caption>
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Precio</th>
              <th scope="col">Stock</th>
              <th scope="col">Categoría</th>
              <th scope="col">Actualizado</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const isDeleting = deletingId === product.id;

              return (
                <tr key={product.id} data-product-id={product.id}>
                  <th scope="row" className="product-table__name">
                    {product.name}
                  </th>
                  <td className="product-table__price">
                    {formatPrice(product.price)}
                  </td>
                  <td
                    className={
                      product.stock === 0
                        ? 'product-table__stock product-table__stock--empty'
                        : 'product-table__stock'
                    }
                  >
                    {product.stock}
                  </td>
                  <td>{product.category}</td>
                  <td>
                    <time dateTime={product.updatedAt}>
                      {formatUpdatedAt(product.updatedAt)}
                    </time>
                  </td>
                  <td>
                    <div className="product-table__actions">
                      <button
                        type="button"
                        className="product-table__edit"
                        aria-label={`Editar ${product.name}`}
                        disabled={disabled || loading || isDeleting}
                        onClick={() => onEdit(product)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="product-table__delete"
                        aria-label={`Eliminar ${product.name}`}
                        disabled={disabled || loading || isDeleting}
                        onClick={() => onDelete(product)}
                      >
                        {isDeleting ? 'Eliminando…' : 'Eliminar'}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductTable;

// === ARCHIVO: client/src/features/products/pages/products-page.tsx ===
// Página contenedora: el estado de productos, carga y error vive en useProductCrud.
// El estado de la vista (edición, confirmación de borrado, avisos) se gestiona de forma
// explícita con useReducer, sin reimplementar la lógica de la pieza CRUD.
import { useReducer } from 'react';
import { ProductForm } from '../components/product-form';
import { ProductTable } from '../components/product-table';
import type {
  Product,
  ProductChanges,
  ProductInput,
} from '../core/models/product.models';
import type { ProductGateway } from '../core/ports/product-gateway.port';
import { useProductCrud } from '../core/use-product-crud';
import { HttpProductGateway } from '../infrastructure/http-product-gateway';

const defaultGateway = new HttpProductGateway();

export interface ProductsPageProps {
  gateway?: ProductGateway;
}

interface ProductsPageState {
  editingProduct: Product | null;
  pendingDelete: Product | null;
  isSubmitting: boolean;
  deletingId: string | null;
  formError: string | null;
  deleteError: string | null;
  notice: string | null;
  dismissedError: string | null;
  formKey: number;
}

const INITIAL_STATE: ProductsPageState = {
  editingProduct: null,
  pendingDelete: null,
  isSubmitting: false,
  deletingId: null,
  formError: null,
  deleteError: null,
  notice: null,
  dismissedError: null,
  formKey: 0,
};

function pageReducer(
  state: ProductsPageState,
  patch: Partial<ProductsPageState>,
): ProductsPageState {
  return { ...state, ...patch };
}

function toErrorMessage(cause: unknown, fallback: string): string {
  if (cause instanceof Error && cause.message.trim().length > 0) {
    return cause.message;
  }

  if (typeof cause === 'string' && cause.trim().length > 0) {
    return cause;
  }

  return fallback;
}

export function ProductsPage({ gateway = defaultGateway }: ProductsPageProps) {
  const { products, loading, error, create, update, remove, reload } =
    useProductCrud(gateway);
  const [state, dispatch] = useReducer(pageReducer, INITIAL_STATE);

  const visibleError =
    error !== null && error !== state.dismissedError ? error : null;
  const isDeleting = state.deletingId !== null;

  const handleRetry = () => {
    dispatch({ dismissedError: null });
    void reload();
  };

  const handleEdit = (product: Product) => {
    dispatch({ editingProduct: product, formError: null, notice: null });
  };

  const handleCancelEdit = () => {
    dispatch({ editingProduct: null, formError: null });
  };

  const handleSubmit = async (input: ProductInput): Promise<void> => {
    const editing = state.editingProduct;

    dispatch({ isSubmitting: true, formError: null, notice: null });

    try {
      if (editing) {
        const changes: ProductChanges = { ...input };
        await update(editing.id, changes);
        dispatch({
          editingProduct: null,
          notice: `Producto "${input.name}" actualizado correctamente.`,
        });
      } else {
        await create(input);
        dispatch({
          formKey: state.formKey + 1,
          notice: `Producto "${input.name}" creado correctamente.`,
        });
      }
    } catch (cause) {
      dispatch({
        formError: toErrorMessage(
          cause,
          'No se pudo guardar el producto. Revisa los datos e inténtalo de nuevo.',
        ),
      });
    } finally {
      dispatch({ isSubmitting: false });
    }
  };

  const handleDeleteRequest = (product: Product) => {
    dispatch({ pendingDelete: product, deleteError: null, notice: null });
  };

  const handleCancelDelete = () => {
    if (isDeleting) {
      return;
    }

    dispatch({ pendingDelete: null, deleteError: null });
  };

  const handleConfirmDelete = async (): Promise<void> => {
    const target = state.pendingDelete;

    if (!target) {
      return;
    }

    const wasEditing = state.editingProduct?.id === target.id;

    dispatch({ deletingId: target.id, deleteError: null });

    try {
      await remove(target.id);
      dispatch({
        pendingDelete: null,
        notice: `Producto "${target.name}" eliminado correctamente.`,
      });

      if (wasEditing) {
        dispatch({ editingProduct: null, formError: null });
      }
    } catch (cause) {
      dispatch({
        deleteError: toErrorMessage(
          cause,
          'No se pudo eliminar el producto. Puedes reintentar o cancelar.',
        ),
      });
    } finally {
      dispatch({ deletingId: null });
    }
  };

  return (
    <main className="products-page">
      <header className="products-page__header">
        <h1>Productos</h1>
        <p>Crea, consulta, actualiza y elimina productos del catálogo.</p>
      </header>

      {visibleError ? (
        <div className="products-page__alert" role="alert">
          <p>{visibleError}</p>
          <div className="products-page__alert-actions">
            <button type="button" onClick={handleRetry}>
              Reintentar
            </button>
            <button
              type="button"
              onClick={() => dispatch({ dismissedError: error })}
            >
              Ocultar
            </button>
          </div>
        </div>
      ) : null}

      {state.notice ? (
        <div className="products-page__notice" role="status">
          <p>{state.notice}</p>
          <button
            type="button"
            aria-label="Cerrar mensaje"
            onClick={() => dispatch({ notice: null })}
          >
            Cerrar
          </button>
        </div>
      ) : null}

      <div className="products-page__layout">
        <section
          className="products-page__form-panel"
          aria-labelledby="products-page-form-title"
        >
          <h2 id="products-page-form-title">
            {state.editingProduct ? 'Editar producto' : 'Nuevo producto'}
          </h2>
          <ProductForm
            key={`${state.editingProduct?.id ?? 'new'}-${state.formKey}`}
            product={state.editingProduct}
            products={products}
            onSubmit={handleSubmit}
            onCancel={state.editingProduct ? handleCancelEdit : undefined}
            isSubmitting={state.isSubmitting}
            submitError={state.formError}
          />
        </section>

        <section
          className="products-page__list-panel"
          aria-labelledby="products-page-list-title"
        >
          <div className="products-page__list-header">
            <h2 id="products-page-list-title">Listado de productos</h2>
            <button type="button" onClick={handleRetry} disabled={loading}>
              Actualizar
            </button>
          </div>

          <ProductTable
            products={products}
            loading={loading}
            disabled={isDeleting}
            deletingId={state.deletingId}
            onEdit={handleEdit}
            onDelete={handleDeleteRequest}
          />
        </section>
      </div>

      {state.pendingDelete ? (
        <div className="products-page__dialog-backdrop">
          <section
            className="products-page__dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="products-page-delete-title"
            aria-describedby="products-page-delete-description"
          >
            <h2 id="products-page-delete-title">Eliminar producto</h2>
            <p id="products-page-delete-description">
              ¿Seguro que quieres eliminar{' '}
              <strong>{state.pendingDelete.name}</strong>? Esta acción no se
              puede deshacer.
            </p>

            {state.deleteError ? (
              <p className="products-page__dialog-error" role="alert">
                {state.deleteError}
              </p>
            ) : null}

            <div className="products-page__dialog-actions">
              <button
                type="button"
                onClick={handleCancelDelete}
                disabled={isDeleting}
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  void handleConfirmDelete();
                }}
                disabled={isDeleting}
              >
                {isDeleting ? 'Eliminando…' : 'Eliminar'}
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </main>
  );
}

export default ProductsPage;

// === ARCHIVO: .run/api.run.xml ===
<component name="ProjectRunConfigurationManager">
  <configuration default="false" name="api" type="js.build_tools.npm" nameIsGenerated="false">
    <package-json value="$PROJECT_DIR$/api/package.json" />
    <command value="run" />
    <scripts>
      <script value="start" />
    </scripts>
    <node-interpreter value="project" />
    <envs>
      <env name="DYNAMODB_ENDPOINT" value="http://localhost:8000" />
      <env name="AWS_REGION" value="us-east-1" />
      <env name="AWS_ACCESS_KEY_ID" value="local" />
      <env name="AWS_SECRET_ACCESS_KEY" value="local" />
      <env name="MONGODB_URI" value="mongodb://localhost:27017/app" />
      <env name="DYNAMODB_TABLE" value="products" />
    </envs>
    <method v="2" />
  </configuration>
</component>


// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s
  mongo:
    image: "mongo:7.0.14"
    ports:
      - "127.0.0.1:27017:27017"
    environment:
      MONGO_INITDB_DATABASE: "app"
    volumes:
      - "./infra-local/mongo/init.js:/docker-entrypoint-initdb.d/init.js:ro"
    healthcheck:
      test: ["CMD","mongosh","--quiet","--eval","db.adminCommand('ping').ok"]
      interval: 10s
      timeout: 10s
      retries: 10
      start_period: 20s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |
| MongoDB | `mongo:7.0.14` | 27017 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.

Tablas de DynamoDB: `products` (pk `id`).


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "products" "id"


// === ARCHIVO: infra-local/mongo/init.js ===
// Se ejecuta una sola vez al crear el volumen de MongoDB (docker-entrypoint-initdb.d).
db = db.getSiblingDB('app');
db.createCollection('items');
db.items.createIndex({ name: 1 });

```
