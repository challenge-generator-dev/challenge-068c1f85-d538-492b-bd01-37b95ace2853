# Implementación de Operaciones CRUD en Bases de Datos SQL y NoSQL

El sistema debe permitir la creación, lectura, actualización y eliminación de registros en bases de datos SQL y NoSQL. Los registros representan productos con atributos como nombre, precio, stock y categoría. El sistema debe validar que los precios no sean negativos y que los nombres no se dupliquen.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construye operaciones CRUD en Bases de Datos SQL y NoSQL |
| **Nivel** | trainee-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración del Entorno

**Objetivo:** Configurar el entorno de desarrollo para trabajar con bases de datos SQL y NoSQL.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Documenta los requisitos, las variables de configuración y los pasos para utilizar el entorno local provisto, sin incluir credenciales ni secretos.
- Implementa y ejecuta ProductStorageProvisioner para crear o verificar la tabla de DynamoDB y la colección e índices de MongoDB, registrando las estructuras resultantes.
- Adjunta los resultados de los casos de aceptación, incluyendo una segunda ejecución idempotente y el comportamiento ante un endpoint no disponible.

**Entregable:** Guía reproducible de configuración local, acompañada de un aprovisionador ejecutable de las estructuras de productos y evidencia de sus pruebas.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza IntelliJ IDEA Debugger para verificar la correcta configuración del entorno.

</details>

### Fase 2: Implementación de Operaciones CRUD

**Objetivo:** Implementar las operaciones CRUD para productos en bases de datos SQL y NoSQL.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementar las funciones para crear, leer, actualizar y eliminar productos en DynamoDB y MongoDB.
- Asegurar que los precios no sean negativos y que los nombres no se dupliquen.

**Entregable:** Funciones que implementan las operaciones CRUD para productos en bases de datos SQL y NoSQL.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza IntelliJ IDEA Debugger para depurar y verificar el correcto funcionamiento de las operaciones CRUD.

</details>

### Fase 3: Pruebas y Optimización

**Objetivo:** Realizar pruebas y optimizar las operaciones CRUD implementadas.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Ejecuta y documenta los casos de aceptación de las fases anteriores y los del optimizador, incluyendo validaciones, recursos inexistentes y fallos de colaboradores.
- Integra el cálculo de parches en la actualización para persistir únicamente los campos modificados y omitir escrituras cuando no existan cambios.
- Utiliza IntelliJ IDEA Debugger para inspeccionar una actualización sin cambios y registra en el reporte la comparación antes y después de atributos escritos y escrituras evitadas.

**Entregable:** Reporte de pruebas y optimización de escrituras, respaldado por ProductWriteOptimizer y por la evidencia ejecutable de sus casos de aceptación.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza IntelliJ IDEA Debugger para depurar y verificar el correcto funcionamiento de las pruebas y optimizaciones.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y por qué son importantes en el manejo de datos?
- **paraQueSirve**: ¿Para qué sirven las operaciones CRUD en el contexto de bases de datos SQL y NoSQL?
- **comoSeUsa**: ¿Cómo se implementan las operaciones CRUD en bases de datos SQL y NoSQL?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar operaciones CRUD y cómo se pueden evitar?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de operaciones CRUD en bases de datos SQL y NoSQL?

## Criterios de Evaluacion

- Configuración correcta del entorno de desarrollo para trabajar con bases de datos SQL y NoSQL.
- Implementación correcta de las operaciones CRUD para productos en bases de datos SQL y NoSQL.
- Validación correcta de precios y nombres de productos.
- Realización de pruebas unitarias y de integración para verificar el correcto funcionamiento de las operaciones CRUD.
- Optimización de las operaciones CRUD para mejorar el rendimiento y la eficiencia.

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

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
