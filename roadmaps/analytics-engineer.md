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
  - ejercicio: datalemur-sql-histogram-tweets
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: datalemur-sql-page-with-no-likes

- CTEs y funciones de ventana `clave` `#bases-de-datos`
  deduplica registros y construye rankings, acumulados y cohortes sin perder la granularidad
  - ref: https://www.postgresql.org/docs/current/queries-with.html
  - ref: https://www.thoughtspot.com/sql-tutorial/sql-window-functions
  - ejercicio: datalemur-rolling-average-tweets
  - ejercicio: leetcode-rank-scores
  - ejercicio: datalemur-sql-third-transaction
  - ejercicio: datalemur-yoy-growth-rate

- Reconciliación de resultados `clave` `#bases-de-datos`
  Verificar cardinalidad, nulos y duplicados para conciliar filas y totales después de las uniones.
  - ref: https://github.com/dbt-labs/jaffle_shop_duckdb
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/02-facts-dimensions-and-grain.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md
  - ejercicio: datalemur-duplicate-job-listings
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: datalemur-sql-page-with-no-likes

## Modelado

- Modelo dimensional `clave` `#ingeniería-de-datos`
  Diseñar tablas de hechos y dimensiones para construir esquemas estrella.
  - ref: https://learn.microsoft.com/es-es/training/modules/design-dimensional-models-fabric/
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/02-facts-dimensions-and-grain.md
  - ejercicio: dtc-dbt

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
  - ref: https://docs.getdbt.com/docs/build/snapshots
  - ref: https://learn.microsoft.com/es-es/fabric/data-warehouse/dimensional-modeling-dimension-tables
  - ref: https://github.com/dbt-labs/jaffle_shop_duckdb

## Almacenamiento

- Almacén analítico `clave` `#ingeniería-de-datos`
  Distinguir cargas transaccionales y analíticas para elegir almacenamiento, cómputo y permisos.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/README.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/01-data-warehouse-and-bigquery.md

- Snowflake `alternativa`
  Configurar roles y stages, y estimar costos de almacenamiento y cómputo.
  - ref: https://docs.snowflake.com/en/user-guide/tutorials/snowflake-in-20minutes
  - ref: https://docs.snowflake.com/en/user-guide/data-load-local-file-system

- BigQuery `alternativa` `#ingeniería-de-datos`
  Consultar un almacén analítico y controlar su rendimiento y costo mediante particiones.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/01-data-warehouse-and-bigquery.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/02-partitioning-vs-clustering.md

## Rendimiento SQL

- Rendimiento `clave` `#bases-de-datos`
  interpreta planes de ejecución y mide el impacto de filtros, uniones y materializaciones
  - ref: https://www.postgresql.org/docs/current/using-explain.html
  - ref: https://docs.cloud.google.com/bigquery/docs/query-plan-explanation

- Costos de consulta `clave` `#ingeniería-de-datos`
  Medir datos escaneados y latencia para comparar costos de consultas equivalentes.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/03-bigquery-best-practices.md
  - ref: https://docs.cloud.google.com/bigquery/docs/best-practices-costs

- Patrones de optimización `clave` `#bases-de-datos`
  reduce recomputación y aplica particiones o índices según el motor y el patrón de acceso
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/02-partitioning-vs-clustering.md
  - ref: https://use-the-index-luke.com/es

## Transformación

- Modelos `clave` `#ingeniería-de-datos`
  Versionar y encadenar transformaciones SQL para construir modelos reproducibles.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/README.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/03-sources-staging-and-data-marts.md
  - ref: https://learn.getdbt.com/courses/dbt-fundamentals
  - ejercicio: dtc-dbt

- Incrementales y snapshots `clave` `#ingeniería-de-datos`
  distingue cargas incrementales e historial de cambios, y prueba reejecuciones
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md
  - ref: https://docs.getdbt.com/docs/build/snapshots

- Dependencias y materializaciones `clave` `#ingeniería-de-datos`
  Declarar dependencias, elegir materializaciones y comprobar la ejecución selectiva en dbt.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/03-sources-staging-and-data-marts.md
  - ref: https://docs.getdbt.com/docs/build/materializations
  - ref: https://docs.getdbt.com/reference/node-selection/syntax

## Calidad de datos

- Tests y docs `clave` `#ingeniería-de-datos`
  Probar tablas y documentar sus columnas, reglas y supuestos para facilitar su uso.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md
  - ref: https://docs.getdbt.com/docs/build/documentation
  - ejercicio: datalemur-duplicate-job-listings

- Pruebas de frescura y contratos `clave` `#ingeniería-de-datos`
  comprueba puntualidad, esquema, unicidad y reglas críticas desde la fuente al mart
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md
  - ejercicio: datalemur-duplicate-job-listings

- Git y CI `clave` `#entrega-de-software`
  Automatizar las pruebas de dbt para revisar cambios antes de integrarlos.
  - ref: https://docs.getdbt.com/guides/set-up-ci
  - ref: https://docs.github.com/es/actions/tutorials/build-and-test-code/python

- Incidentes de datos `clave` `#limpieza-de-datos`
  Priorizar incidentes, reconciliar resultados y comprobar que la corrección recupera la calidad.
  - ref: https://github.com/dbt-labs/jaffle_shop_duckdb
  - ref: https://docs.getdbt.com/guides/debug-errors
  - ref: https://docs.getdbt.com/reference/resource-configs/store_failures

## Gobernanza

- Linaje y propiedad `clave` `#ingeniería-de-datos`
  Documentar fuentes, dependencias y responsables para identificar a los consumidores afectados por cambios.
  - ref: https://docs.getdbt.com/docs/build/documentation
  - ref: https://docs.getdbt.com/docs/build/exposures

- Privacidad y permisos `clave` `#autenticación-y-seguridad`
  limita el acceso a datos sensibles y registra qué campos se pueden exponer
  - ref: https://www.postgresql.org/docs/current/ddl-rowsecurity.html
  - ref: https://docs.cloud.google.com/bigquery/docs/managing-row-level-security
  - ref: https://docs.cloud.google.com/bigquery/docs/column-level-security-intro

- Definiciones de métricas `clave` `#inteligencia-de-negocios`
  Acordar fórmulas, dimensiones y responsables para publicar indicadores consistentes con el mart.
  - ref: https://docs.getdbt.com/docs/build/build-metrics-intro
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/sample-sales-returns

## Visualización

- Power BI `clave` `#inteligencia-de-negocios`
  Construir modelos semánticos y medidas DAX para exponer indicadores coherentes.
  - ref: https://learn.microsoft.com/es-es/training/paths/model-data-power-bi/
  - ref: https://learn.microsoft.com/es-es/training/paths/dax-power-bi/
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/05-modify-dax-filter-context.html
  - ejercicio: power-bi-modelo
  - ejercicio: power-bi-dax-calculate

- Hablar con el negocio
  Traducir preguntas de negocio en tablas y métricas con definiciones compartidas.
  - ref: https://www.thoughtspot.com/sql-tutorial/a-drop-in-user-engagement
  - ref: https://observatoriodedatos.uai.cl/wp-content/uploads/2023/12/storytelling-de-datos-guia-1.pdf

- Modelos semánticos `clave` `#inteligencia-de-negocios`
  expone medidas reutilizables y valida que los reportes concilien con el mart
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/04-create-dax-calculations.html
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/05-modify-dax-filter-context.html
  - ref: https://docs.getdbt.com/guides/sl-qs?step=1
  - ejercicio: power-bi-modelo
  - ejercicio: power-bi-dax-calculate

## Proyecto

- Mart de ventas comprobable `clave` `#ingeniería-de-datos`
  Construir un esquema estrella con SQL y publicar consultas, diccionario de datos y conciliación de indicadores.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/02-facts-dimensions-and-grain.md
  - ref: https://github.com/dbt-labs/jaffle-shop
  - ref: https://archive.ics.uci.edu/dataset/502/online+retail+ii

- Proyecto dbt público `clave`
  Publicar un proyecto dbt con incrementales, pruebas, linaje, CI y panel de métricas.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/README.md
  - ref: https://github.com/dbt-labs/jaffle-shop
  - ref: https://docs.getdbt.com/guides/set-up-ci

## A postularse

- Entrevistas `opcional`
  Presenta un modelo analítico y defiende su granularidad, sus contratos y la definición de sus métricas.
  - linkedin: Analytics Engineer dbt
  - ensayo: **Presentación.** En cinco minutos, presenta un modelo de dbt desde la fuente hasta el indicador. Explica la granularidad, tu aporte y una prueba que detectó un problema real o simulado.
  - ensayo: **Caso técnico.** Ventas registra una fila por artículo y devoluciones una por pedido. Diseña el modelo para calcular ingresos netos sin multiplicar filas y bosqueja la consulta de reconciliación.
  - ensayo: **Repregunta.** Una fuente cambia el tipo de la clave y llega tarde al cierre. Explica qué prueba fallaría, cómo avisarías a los consumidores y cómo reprocesarías el período.
  - ref: https://github.com/dbt-labs/jaffle_shop_duckdb
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md
  - ref: https://datalemur.com/questions
