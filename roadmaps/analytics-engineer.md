# Analytics Engineer
<!-- color: #ffd166 -->
<!-- robot: gafas grafica corbatin | barras -->
<!-- recursos: seleccionados -->

Convierte el warehouse en tablas limpias, probadas y documentadas

> basado en vacantes de Senior Analytics Engineer (Snowflake) remotas para LATAM

## Consultas

- SQL `clave` `#bases-de-datos`
  resuelve agregaciones, uniones y subconsultas, y documenta la granularidad esperada del resultado
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ref: https://learn.microsoft.com/es-es/training/paths/get-started-querying-with-transact-sql/

- CTEs y funciones de ventana `clave` `#bases-de-datos`
  deduplica registros y construye rankings, acumulados y cohortes sin perder la granularidad
  - ref: https://www.postgresql.org/docs/current/queries-with.html
  - ref: https://www.thoughtspot.com/sql-tutorial/sql-window-functions

- Reconciliación de resultados `clave` `#bases-de-datos`
  verifica cardinalidad, nulos, duplicados y totales antes y después de cada unión
  En los datos de taxis, compara filas y totales por día antes y después de unir las dimensiones. Documenta relaciones no previstas y nulos.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/02-facts-dimensions-and-grain.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md
  - ref: https://cs50.harvard.edu/sql/weeks/1/

## Rendimiento SQL

- Rendimiento `clave` `#bases-de-datos`
  interpreta planes de ejecución y mide el impacto de filtros, uniones y materializaciones
  - ref: https://www.postgresql.org/docs/current/using-explain.html
  - ref: https://docs.cloud.google.com/bigquery/docs/query-plan-explanation

- Costos de consulta `clave` `#ingeniería-de-datos`
  mide datos escaneados y latencia con volúmenes representativos antes de optimizar
  Compara en BigQuery los bytes de un dry run y la latencia observada de dos consultas equivalentes. Registra la configuración y el tamaño de la tabla.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/03-bigquery-best-practices.md
  - ref: https://docs.cloud.google.com/bigquery/docs/best-practices-costs

- Patrones de optimización `clave` `#bases-de-datos`
  reduce recomputación y aplica particiones o índices según el motor y el patrón de acceso
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/02-partitioning-vs-clustering.md
  - ref: https://use-the-index-luke.com/es

## Modelado

- Modelo dimensional `clave` `#ingeniería-de-datos`
  hechos, dimensiones y estrella
  - ref: https://learn.microsoft.com/es-es/training/modules/design-dimensional-models-fabric/
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/02-facts-dimensions-and-grain.md

- Capas `clave`
  separa limpieza, transformaciones intermedias y marts con responsabilidades explícitas
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/03-sources-staging-and-data-marts.md
  - ref: https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview

- Grano y dimensiones conformadas `clave` `#ingeniería-de-datos`
  define el grano de hechos y reutiliza dimensiones para mantener comparables las métricas
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/02-facts-dimensions-and-grain.md
  - ref: https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/conformed-dimension/

- Historial de dimensiones `clave` `#ingeniería-de-datos`
  elige entre sobrescribir y conservar versiones históricas según la pregunta de negocio
  - ref: https://learn.microsoft.com/es-es/fabric/data-warehouse/dimensional-modeling-dimension-tables
  - ref: https://docs.getdbt.com/docs/build/snapshots

## Almacenamiento

- Almacén analítico `clave` `#ingeniería-de-datos`
  distingue carga transaccional y analítica, y elige almacenamiento, permisos y cómputo
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/01-data-warehouse-and-bigquery.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/README.md

- Snowflake `alternativa`
  roles, stages y costos
  - ref: https://docs.snowflake.com/en/user-guide/tutorials/snowflake-in-20minutes
  - ref: https://docs.snowflake.com/en/user-guide/data-load-local-file-system

- BigQuery `alternativa` `#ingeniería-de-datos`
  la opción de Google
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/01-data-warehouse-and-bigquery.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/02-partitioning-vs-clustering.md

## Transformación

- Modelos `clave` `#ingeniería-de-datos`
  SQL versionado y encadenado
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/03-sources-staging-and-data-marts.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/README.md
  - ref: https://learn.getdbt.com/courses/dbt-fundamentals

- Incrementales y snapshots `clave` `#ingeniería-de-datos`
  distingue cargas incrementales e historial de cambios, y prueba reejecuciones
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md
  - ref: https://docs.getdbt.com/docs/build/snapshots

- Dependencias y materializaciones `clave` `#ingeniería-de-datos`
  declara dependencias, elige tablas o vistas y valida la ejecución selectiva de modelos dbt
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/03-sources-staging-and-data-marts.md
  - ref: https://docs.getdbt.com/docs/build/materializations
  - ref: https://docs.getdbt.com/reference/node-selection/syntax

- Git y CI `clave` `#entrega-de-software`
  dbt corre en cada PR
  Para practicar sin un servicio de pago, adapta el flujo de GitHub Actions a ejecutar `dbt build` con DuckDB y provoca una prueba fallida en una rama.
  - ref: https://docs.getdbt.com/guides/set-up-ci
  - ref: https://docs.github.com/es/actions/tutorials/build-and-test-code/python

## Calidad de datos

- Tests y docs `clave` `#ingeniería-de-datos`
  cada tabla probada y explicada
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md
  - ref: https://docs.getdbt.com/docs/build/documentation

- Pruebas de frescura y contratos `clave` `#ingeniería-de-datos`
  comprueba puntualidad, esquema, unicidad y reglas críticas desde la fuente al mart
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md

- Incidentes de datos `clave` `#limpieza-de-datos`
  prioriza fallos por impacto y deja evidencia de reconciliación y recuperación
  Provoca una carga tardía o una clave duplicada. Conserva las filas fallidas, concilia los totales tras la corrección y documenta el impacto.
  - ref: https://docs.getdbt.com/guides/debug-errors
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md
  - ref: https://github.com/Quartz/bad-data-guide
  - ref: https://docs.getdbt.com/reference/resource-configs/store_failures

## Gobernanza

- Linaje y propiedad `clave` `#ingeniería-de-datos`
  documenta fuentes, dependencias, responsables y consumidores de cada modelo
  Documenta `owner`, fuentes y dependencias de una exposición. Usa el DAG para comprobar qué informes quedarían afectados por un cambio del mart.
  - ref: https://docs.getdbt.com/docs/build/exposures
  - ref: https://docs.getdbt.com/docs/build/documentation

- Privacidad y permisos `clave` `#autenticación-y-seguridad`
  limita el acceso a datos sensibles y registra qué campos se pueden exponer
  - ref: https://docs.cloud.google.com/bigquery/docs/managing-row-level-security
  - ref: https://docs.cloud.google.com/bigquery/docs/column-level-security-intro

- Definiciones de métricas `clave` `#inteligencia-de-negocios`
  acuerda fórmulas, dimensiones válidas y responsables antes de publicar indicadores
  Especifica la unidad, el filtro, la ventana y el denominador de una métrica. Reconcilia sus valores por fecha y producto con el mart.
  - ref: https://docs.getdbt.com/docs/build/build-metrics-intro
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/sample-sales-returns

## Visualización

- Power BI `clave` `#inteligencia-de-negocios`
  modelo semántico y DAX
  - ref: https://learn.microsoft.com/es-es/training/paths/model-data-power-bi/
  - ref: https://learn.microsoft.com/es-es/training/paths/dax-power-bi/
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/05-modify-dax-filter-context.html

- Hablar con el negocio
  de la pregunta a la tabla
  - ref: https://www.thoughtspot.com/sql-tutorial/a-drop-in-user-engagement
  - ref: https://observatoriodedatos.uai.cl/wp-content/uploads/2023/12/storytelling-de-datos-guia-1.pdf

- Modelos semánticos `clave` `#inteligencia-de-negocios`
  expone medidas reutilizables y valida que los reportes concilien con el mart
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/04-create-dax-calculations.html
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/05-modify-dax-filter-context.html
  - ref: https://docs.getdbt.com/guides/sl-qs?step=1

## Proyecto

- Mart de ventas comprobable `clave` `#ingeniería-de-datos`
  Inicial. Construye un esquema estrella con SQL y publica sus consultas, diccionario y conciliación de indicadores.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/02-facts-dimensions-and-grain.md
  - ref: https://github.com/dbt-labs/jaffle-shop
  - ref: https://archive.ics.uci.edu/dataset/502/online+retail+ii

- Proyecto dbt público `clave`
  Integrador. Publica un repositorio dbt con cargas incrementales, pruebas, linaje, CI y un dashboard que consuma métricas acordadas.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/README.md
  - ref: https://github.com/dbt-labs/jaffle-shop
  - ref: https://docs.getdbt.com/guides/set-up-ci

## A postularse

- Entrevistas `opcional`
  SQL en vivo
  - ref: https://datalemur.com/questions
