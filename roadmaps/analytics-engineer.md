# Analytics Engineer
<!-- color: #ffd166 -->
<!-- robot: gafas grafica corbatin | barras -->
<!-- recursos: seleccionados -->

Convierte el warehouse en tablas limpias, probadas y documentadas

> basado en vacantes de Senior Analytics Engineer (Snowflake) remotas para LATAM

## Consultas

- SQL `clave` `#bases-de-datos`
  Resuelve agregaciones, uniones y subconsultas, y documenta la granularidad esperada del resultado.
  - ref: https://www.youtube.com/watch?v=OuJerKzV5T0
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ejercicio: datalemur-sql-histogram-tweets
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: datalemur-sql-page-with-no-likes
  - ejercicio: datalemur-sql-avg-review-ratings
  - ejercicio: datalemur-sql-well-paid-employees

- Funciones de ventana `clave` `id:ctes-y-funciones-de-ventana` `#bases-de-datos`
  Deduplica registros y construye rankings, acumulados y cohortes sin perder la granularidad.
  - ref: https://www.thoughtspot.com/sql-tutorial/sql-window-functions
  - ejercicio: datalemur-rolling-average-tweets
  - ejercicio: leetcode-rank-scores
  - ejercicio: datalemur-sql-third-transaction
  - ejercicio: datalemur-yoy-growth-rate

- Reconciliación de resultados `clave` `#bases-de-datos`
  Verificar cardinalidad, nulos y duplicados para conciliar filas y totales después de las uniones.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/02-facts-dimensions-and-grain.md
  - ejercicio: datalemur-duplicate-job-listings
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: datalemur-sql-page-with-no-likes

## Modelado

- Modelado dimensional `clave` `id:modelo-dimensional` `#ingeniería-de-datos`
  Diseñar tablas de hechos y dimensiones para construir esquemas estrella.
  - ref: https://learn.microsoft.com/es-es/training/modules/design-dimensional-models-fabric/
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/02-facts-dimensions-and-grain.md
  - ejercicio: dtc-dbt

- Capas `clave` `#ingeniería-de-datos`
  Separa limpieza, transformaciones intermedias y marts con responsabilidades explícitas.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/03-sources-staging-and-data-marts.md

- Grano y dimensiones conformadas `clave` `#ingeniería-de-datos`
  Define el grano de hechos y reutiliza dimensiones para mantener comparables las métricas.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/02-facts-dimensions-and-grain.md
  - ejercicio: datalemur-duplicate-job-listings

- Historial de dimensiones `clave` `#ingeniería-de-datos`
  Elige entre sobrescribir y conservar versiones históricas según la pregunta de negocio.
  - ref: https://learn.microsoft.com/es-es/fabric/data-warehouse/dimensional-modeling-dimension-tables
  - ref: https://docs.getdbt.com/docs/build/snapshots

## Almacenamiento

- Almacén analítico `clave` `#ingeniería-de-datos`
  Distinguir cargas transaccionales y analíticas para elegir almacenamiento, cómputo y permisos.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/01-data-warehouse-and-bigquery.md
  - ejercicio: dtc-de-warehouse

- Snowflake `alternativa` `#ingeniería-de-datos`
  Configurar roles y stages, y estimar costos de almacenamiento y cómputo.
  - ref: https://docs.snowflake.com/en/user-guide/data-load-local-file-system

- BigQuery `alternativa` `#ingeniería-de-datos`
  Consultar un almacén analítico y controlar su rendimiento y costo mediante particiones.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/01-data-warehouse-and-bigquery.md

## Transformación

- Modelos `clave` `#ingeniería-de-datos`
  Versionar y encadenar transformaciones SQL para construir modelos reproducibles.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/README.md
  - ejercicio: dtc-dbt

- Incrementales y snapshots `clave` `#ingeniería-de-datos`
  Distingue cargas incrementales e historial de cambios, y prueba reejecuciones.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md
  - ejercicio: dtc-dbt

- Dependencias y materializaciones `clave` `#ingeniería-de-datos`
  Declarar dependencias, elegir materializaciones y comprobar la ejecución selectiva en dbt.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/03-sources-staging-and-data-marts.md

## Calidad de datos

- Tests de datos `clave` `id:tests-y-docs` `#ingeniería-de-datos`
  Probar tablas y documentar sus columnas, reglas y supuestos para facilitar su uso.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md
  - ejercicio: datalemur-duplicate-job-listings

- Pruebas de frescura y contratos `clave` `#ingeniería-de-datos`
  Comprueba puntualidad, esquema, unicidad y reglas críticas desde la fuente al mart.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md
  - ejercicio: datalemur-duplicate-job-listings

- Git y CI `clave` `#entrega-de-software`
  Automatizar las pruebas de dbt para revisar cambios antes de integrarlos.
  - ref: https://docs.github.com/es/actions/tutorials/build-and-test-code/python
  - ref: https://docs.getdbt.com/guides/set-up-ci
  - ejercicio: github-skills-hello-github-actions

- Incidentes de datos `clave` `#limpieza-de-datos`
  Priorizar incidentes, reconciliar resultados y comprobar que la corrección recupera la calidad.
  - ref: https://github.com/dbt-labs/jaffle_shop_duckdb

## Optimización de consultas

- Rendimiento `clave` `#bases-de-datos`
  Interpreta planes de ejecución y mide el impacto de filtros, uniones y materializaciones.
  - ref: https://www.postgresql.org/docs/current/using-explain.html
  - ejercicio: leetcode-second-highest-salary
  - ejercicio: leetcode-department-top-three-salaries

- Costos de consulta `clave` `#ingeniería-de-datos`
  Medir datos escaneados y latencia para comparar costos de consultas equivalentes.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/03-bigquery-best-practices.md

- Patrones de optimización `clave` `#bases-de-datos`
  Reduce recomputación y aplica particiones o índices según el motor y el patrón de acceso.
  - ref: https://use-the-index-luke.com/es
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/02-partitioning-vs-clustering.md
  - ejercicio: leetcode-rising-temperature

## Gobernanza

- Linaje y propiedad `clave` `#ingeniería-de-datos`
  Documentar fuentes, dependencias y responsables para identificar a los consumidores afectados por cambios.
  - ref: https://docs.getdbt.com/docs/build/documentation

- Permisos y privacidad `clave` `id:privacidad-y-permisos` `#autenticación-y-seguridad`
  Limita el acceso a datos sensibles y registra qué campos se pueden exponer.
  - ref: https://www.postgresql.org/docs/current/ddl-rowsecurity.html

- Definiciones de métricas `clave` `#inteligencia-de-negocios`
  Acordar fórmulas, dimensiones y responsables para publicar indicadores consistentes con el mart.
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/sample-sales-returns
  - ref: https://docs.getdbt.com/docs/build/build-metrics-intro

## Visualización

- Power BI `clave` `#inteligencia-de-negocios`
  Construir modelos semánticos y medidas DAX para exponer indicadores coherentes.
  - ref: https://learn.microsoft.com/es-es/training/paths/model-data-power-bi/
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/05-modify-dax-filter-context.html
  - ejercicio: power-bi-modelo
  - ejercicio: power-bi-dax-calculate

- Comunicación con el negocio `clave` `id:hablar-con-el-negocio` `#visualización-de-datos`
  Traducir preguntas de negocio en tablas y métricas con definiciones compartidas.
  - ref: https://observatoriodedatos.uai.cl/wp-content/uploads/2023/12/storytelling-de-datos-guia-1.pdf
  - ref: https://www.thoughtspot.com/sql-tutorial/a-drop-in-user-engagement

- Modelos semánticos `clave` `#inteligencia-de-negocios`
  Expone medidas reutilizables y valida que los reportes concilien con el mart.
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/04-create-dax-calculations.html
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
  - ref: https://datalemur.com/questions
  - [Data Engineering Interview Handbook — DataDriven](https://github.com/datadriven-io/data-engineering-interview-handbook) `Repo` - `Inglés`
