# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de Operaciones CRUD en Bases de Datos SQL y NoSQL**.

| | |
|---|---|
| Tema | Construye operaciones CRUD en Bases de Datos SQL y NoSQL |
| Nivel | trainee-l2 |
| Chapter | Frontend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / NestJS 10 |
| Patron arquitectonico | API modular por productos con núcleo de dominio, puertos y adaptadores HTTP, DynamoDB y MongoDB |
| Tiempo estimado | 8 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `modulo raiz de Nest`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1189.0
- @aws-sdk/lib-dynamodb 3.1189.0
- @nestjs/common 10.4.22
- @nestjs/core 10.4.22
- @nestjs/platform-express 10.4.22
- @types/supertest 7.2.1
- class-transformer 0.5.1
- class-validator 0.15.1
- mongodb 7.10.0
- reflect-metadata 0.2.2
- rxjs 7.8.2
- ts-node 10.9.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración del Entorno**: Guía reproducible de configuración local, acompañada de un aprovisionador ejecutable de las estructuras de productos y evidencia de sus pruebas.
- **Fase 2 — Implementación de Operaciones CRUD**: Funciones que implementan las operaciones CRUD para productos en bases de datos SQL y NoSQL.
- **Fase 3 — Pruebas y Optimización**: Reporte de pruebas y optimización de escrituras, respaldado por ProductWriteOptimizer y por la evidencia ejecutable de sus casos de aceptación.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `api/src/products/infrastructure/provisioning/product-storage-provisioner.ts` — La pieza p1 (definición idempotente de estructuras y verificación de conectividad, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/products/core/product-catalog.service.ts` — La pieza p2 (validación y orquestación de casos de uso CRUD, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/products/infrastructure/dynamodb/dynamo-product.repository.ts` — La pieza p3 (manipulación de elementos y expresiones de actualización en DynamoDB, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/products/infrastructure/mongodb/mongo-product.repository.ts` — La pieza p4 (manipulación de documentos y operaciones CRUD en MongoDB, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/products/core/product-write-optimizer.ts` — La pieza p6 (optimización de escrituras mediante parches mínimos y detección de operaciones innecesarias, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/products/infrastructure/http/products.controller.ts` — absorbida: fuga de la pieza p4
- [ ] `client/src/features/products/core/use-product-crud.ts` — La pieza p5 (orquestación de estado CRUD y manejo de errores en cliente, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración del Entorno | definición idempotente de estructuras y verificación de conectividad | — | Siguiendo la guía, una persona puede preparar el entorno local y comprobar el estado de ambos almacenes de productos.; La primera ejecución crea las estructuras requeridas y una ejecución posterior no las borra ni las recrea.; Un endpoint no disponible produce un error accionable y el entorno no queda marcado como listo. | — | — |
| f2 — Implementación de Operaciones CRUD | validación y orquestación de casos de uso CRUD | — | Un mismo contrato de catálogo y repositorio permite crear, obtener, actualizar y eliminar productos en DynamoDB y MongoDB.; Los datos inválidos y los productos inexistentes se manejan de forma consistente, sin escrituras parciales.; El estado del cliente refleja las operaciones exitosas y conserva el último estado válido cuando el gateway falla. | — | — |
| f2 — Implementación de Operaciones CRUD | manipulación de elementos y expresiones de actualización en DynamoDB | — | Un mismo contrato de catálogo y repositorio permite crear, obtener, actualizar y eliminar productos en DynamoDB y MongoDB.; Los datos inválidos y los productos inexistentes se manejan de forma consistente, sin escrituras parciales.; El estado del cliente refleja las operaciones exitosas y conserva el último estado válido cuando el gateway falla. | — | — |
| f2 — Implementación de Operaciones CRUD | manipulación de documentos y operaciones CRUD en MongoDB | `api/src/products/infrastructure/mongodb/mongo-product.repository.ts:MongoProductRepository` | Un mismo contrato de catálogo y repositorio permite crear, obtener, actualizar y eliminar productos en DynamoDB y MongoDB.; Los datos inválidos y los productos inexistentes se manejan de forma consistente, sin escrituras parciales.; El estado del cliente refleja las operaciones exitosas y conserva el último estado válido cuando el gateway falla. | — | — |
| f2 — Implementación de Operaciones CRUD | orquestación de estado CRUD y manejo de errores en cliente | `client/src/features/products/core/use-product-crud.ts:useProductCrud` | Un mismo contrato de catálogo y repositorio permite crear, obtener, actualizar y eliminar productos en DynamoDB y MongoDB.; Los datos inválidos y los productos inexistentes se manejan de forma consistente, sin escrituras parciales.; El estado del cliente refleja las operaciones exitosas y conserva el último estado válido cuando el gateway falla. | — | — |
| f3 — Pruebas y Optimización | optimización de escrituras mediante parches mínimos y detección de operaciones innecesarias | `api/src/products/core/product-write-optimizer.ts:ProductWriteOptimizer` | El reporte contiene los resultados de las pruebas CRUD y los casos borde ejecutados en ambos almacenes.; Una actualización parcial genera un parche limitado a los campos modificados y una actualización idéntica no solicita escritura.; El reporte incluye la evidencia de depuración y una comparación verificable del trabajo de escritura antes y después de la optimización. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Archivos que la arquitectura declara (2 de 35)

La propuesta arquitectonica del reto los lista y no llegaron al repo. Crealos con implementacion real, respetando la capa en la que viven:

- [ ] `api/src/acceptance/f1.test.ts`
- [ ] `api/src/acceptance/f2.test.ts`

### Presentes (41)

- `api/package.json`
- `api/tsconfig.json`
- `api/src/config/database.config.ts`
- `api/src/products/core/models/product.models.ts`
- `api/src/products/core/models/product-not-found.error.ts`
- `api/src/products/core/models/storage-provision-report.ts`
- `api/src/products/core/ports/product-repository.port.ts`
- `api/src/products/infrastructure/dynamodb/dynamo-db.client.ts`
- `api/src/products/infrastructure/mongodb/mongo-product.repository.ts`
- `api/src/products/core/product-write-optimizer.ts`
- `api/src/acceptance/f3.test.ts`
- `api/src/products/infrastructure/dynamodb/dynamo-db-document.client.ts`
- `api/src/products/infrastructure/mongodb/mongo-db.client.ts`
- `api/src/products/infrastructure/http/dto/create-product.dto.ts`
- `api/src/products/infrastructure/http/dto/update-product.dto.ts`
- `api/src/products/infrastructure/provisioning/product-storage-provisioner.ts`
- `api/src/products/core/product-catalog.service.ts`
- `api/src/products/infrastructure/dynamodb/dynamo-product.repository.ts`
- `api/src/products/infrastructure/http/products.controller.ts`
- `api/src/products/infrastructure/http/storage-health.controller.ts`
- `api/src/app.module.ts`
- `api/src/main.ts`
- `client/src/main.tsx`
- `client/package.json`
- `client/tsconfig.json`
- `client/vite.config.ts`
- `client/index.html`
- `client/src/vite-env.d.ts`
- `client/src/features/products/core/models/product.models.ts`
- `client/src/features/products/core/ports/product-gateway.port.ts`
- `client/src/config/api-config.ts`
- `client/src/features/products/infrastructure/http-product-gateway.ts`
- `client/src/features/products/components/product-form.tsx`
- `client/src/features/products/core/use-product-crud.ts`
- `client/src/features/products/components/product-table.tsx`
- `client/src/features/products/pages/products-page.tsx`
- `.run/api.run.xml`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`
- `infra-local/mongo/init.js`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `api` (presente)
- `api/src` (presente)
- `api/src/config` (presente)
- `api/src/docs` (ausente)
- `api/src/products/core` (presente)
- `api/src/products/core/models` (presente)
- `api/src/products/core/ports` (presente)
- `api/src/products/infrastructure` (presente)
- `api/src/products/infrastructure/http` (presente)
- `api/src/products/infrastructure/http/dto` (presente)
- `api/src/products/infrastructure/dynamodb` (presente)
- `api/src/products/infrastructure/mongodb` (presente)
- `api/src/products/infrastructure/provisioning` (presente)
- `client` (presente)
- `client/src` (presente)
- `client/src/app` (ausente)
- `client/src/config` (presente)
- `client/src/docs` (ausente)
- `client/src/features/products/core` (presente)
- `client/src/features/products/core/models` (presente)
- `client/src/features/products/core/ports` (presente)
- `client/src/features/products/infrastructure` (presente)
- `client/src/features/products/components` (presente)
- `client/src/features/products/pages` (presente)

## Verificacion

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **API modular por productos con núcleo de dominio, puertos y adaptadores HTTP, DynamoDB y MongoDB**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Frontend, Especialidad Desarrollador, Tecnología React, Trainee L2
- Brecha que el reto ataca: Construye operaciones básicas, como crear, obtener, actualizar y eliminar (CRUD), en bases de datos SQL o NoSQL utilizando definición y manipulación de datos (DDL y DML)

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
