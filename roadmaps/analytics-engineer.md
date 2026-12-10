# Analytics Engineer
<!-- color: #ffd166 -->
<!-- robot: gafas grafica corbatin | barras -->

Convierte el warehouse en tablas limpias, probadas y documentadas

> basado en vacantes de Senior Analytics Engineer (Snowflake) remotas para LATAM

## Consultas

- SQL `clave` `#bases-de-datos`
  resuelve agregaciones, uniones y subconsultas, y documenta la granularidad esperada del resultado
- CTEs y funciones de ventana `clave` `#bases-de-datos`
  deduplica registros y construye rankings, acumulados y cohortes sin perder la granularidad
- Reconciliación de resultados `clave` `#bases-de-datos`
  verifica cardinalidad, nulos, duplicados y totales antes y después de cada unión

## Rendimiento SQL

- Rendimiento `clave` `#bases-de-datos`
  interpreta planes de ejecución y mide el impacto de filtros, uniones y materializaciones
- Costos de consulta `clave` `#ingeniería-de-datos`
  mide datos escaneados y latencia con volúmenes representativos antes de optimizar
- Patrones de optimización `clave` `#bases-de-datos`
  reduce recomputación y aplica particiones o índices según el motor y el patrón de acceso

## Modelado

- Modelo dimensional `clave` `#ingeniería-de-datos`
  hechos, dimensiones y estrella
  - [Kimball — Dimensional Modeling Techniques](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) `Sitio` - `Inglés`
- Capas `clave`
  separa limpieza, transformaciones intermedias y marts con responsabilidades explícitas
  - ref: https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview
- Grano y dimensiones conformadas `clave` `#ingeniería-de-datos`
  define el grano de hechos y reutiliza dimensiones para mantener comparables las métricas
- Historial de dimensiones `clave` `#ingeniería-de-datos`
  elige entre sobrescribir y conservar versiones históricas según la pregunta de negocio

## Almacenamiento

- Almacén analítico `clave` `#ingeniería-de-datos`
  distingue carga transaccional y analítica, y elige almacenamiento, permisos y cómputo
- Snowflake `alternativa`
  roles, stages y costos
  - [Snowflake — Guías para desarrolladores (Quickstarts)](https://www.snowflake.com/en/developers/guides/) `Curso` - `Inglés`
- BigQuery `alternativa` `#ingeniería-de-datos`
  la opción de Google
  - [Kaggle Learn — Intro to SQL (con BigQuery)](https://www.kaggle.com/learn/intro-to-sql) `Curso` - `Inglés`

## Transformación

- Modelos `clave` `#ingeniería-de-datos`
  SQL versionado y encadenado
  - [dbt Fundamentals — dbt Learn](https://learn.getdbt.com/courses/dbt-fundamentals) `Curso` - `Inglés`
- Incrementales y snapshots `clave` `#ingeniería-de-datos`
  distingue cargas incrementales e historial de cambios, y prueba reejecuciones
- Dependencias y materializaciones `clave` `#ingeniería-de-datos`
  declara dependencias, elige tablas o vistas y valida la ejecución selectiva de modelos dbt
- Git y CI `clave` `#entrega-de-software`
  dbt corre en cada PR
  - [GitHub Actions Tutorial — TechWorld with Nana](https://www.youtube.com/watch?v=R8_veQiYBjI) `Video` - `Inglés`

## Calidad de datos

- Tests y docs `clave` `#ingeniería-de-datos`
  cada tabla probada y explicada
- Pruebas de frescura y contratos `clave` `#ingeniería-de-datos`
  comprueba puntualidad, esquema, unicidad y reglas críticas desde la fuente al mart
- Incidentes de datos `clave` `#limpieza-de-datos`
  prioriza fallos por impacto y deja evidencia de reconciliación y recuperación

## Gobernanza

- Linaje y propiedad `clave` `#ingeniería-de-datos`
  documenta fuentes, dependencias, responsables y consumidores de cada modelo
- Privacidad y permisos `clave` `#autenticación-y-seguridad`
  limita el acceso a datos sensibles y registra qué campos se pueden exponer
- Definiciones de métricas `clave` `#inteligencia-de-negocios`
  acuerda fórmulas, dimensiones válidas y responsables antes de publicar indicadores

## Visualización

- Power BI `clave` `#inteligencia-de-negocios`
  modelo semántico y DAX
  - [Power BI — Rutas de aprendizaje (español)](https://learn.microsoft.com/es-es/training/powerplatform/power-bi) `Curso` - `Español`
- Hablar con el negocio
  de la pregunta a la tabla
  - [Locally Optimistic (blog de analytics)](https://locallyoptimistic.com/) `Sitio` - `Inglés`
- Modelos semánticos `clave` `#inteligencia-de-negocios`
  expone medidas reutilizables y valida que los reportes concilien con el mart

## Proyecto

- Mart de ventas comprobable `clave` `#ingeniería-de-datos`
  Inicial. Construye un esquema estrella con SQL y publica sus consultas, diccionario y conciliación de indicadores.
- Proyecto dbt público `clave`
  Integrador. Publica un repositorio dbt con cargas incrementales, pruebas, linaje, CI y un dashboard que consuma métricas acordadas.
  - [Datos Abiertos Colombia](https://www.datos.gov.co/browse?sortBy=newest&page=1&pageSize=20) `Sitio` - `Español`

## A postularse

- Entrevistas `opcional`
  SQL en vivo
  - [DataLemur (preguntas de SQL y estadística)](https://datalemur.com/) `Sitio` - `Inglés`
