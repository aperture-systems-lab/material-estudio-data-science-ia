# Más material de ingeniería de datos

- [Tutoriales de Apache Airflow](https://airflow.apache.org/docs/apache-airflow/stable/tutorial/index.html) `Sitio` - `Inglés`

  Guías oficiales y gratuitas para definir dependencias y ejecutar flujos de trabajo con DAGs.

- [Diseñar modelos dimensionales para análisis — Microsoft Learn](https://learn.microsoft.com/es-es/training/modules/design-dimensional-models-fabric/) `Curso` - `Español`

  Módulo de modelado dimensional con tablas de hechos, tablas de dimensiones, granularidad y ejercicio en Fabric. Para ejecutar el laboratorio se requiere un entorno habilitado.

- [Modelar dimensiones y su historial — Microsoft Learn](https://learn.microsoft.com/es-es/fabric/data-warehouse/dimensional-modeling-dimension-tables) `Sitio` - `Español`

  Guía con ejemplos de claves sustitutas, miembros desconocidos y dimensiones de variación lenta de tipo 1 y 2.

- [Jaffle Shop, proyecto local de dbt — dbt Labs](https://github.com/dbt-labs/jaffle-shop) `Repo` - `Inglés`

  Proyecto abierto de comercio ficticio con datos y modelos que se puede ejecutar localmente. Sirve de referencia para construir y probar marts de ventas.

- [dbt Fundamentals — dbt Learn](https://learn.getdbt.com/courses/dbt-fundamentals) `Curso` - `Inglés`

  Curso oficial gratuito a ritmo propio sobre fuentes, modelos, pruebas, documentación y despliegue. La plataforma requiere registro y la práctica guiada se apoya en un entorno de dbt. El programa público y el alcance de la evaluación se pudieron consultar.

- [Data Engineering Zoomcamp — DataTalks.Club](https://github.com/DataTalksClub/data-engineering-zoomcamp) `Curso` - `Inglés`

  Curso abierto con módulos, código y proyectos de ingeniería de datos. El módulo de almacenes emplea BigQuery. El de Analytics Engineering, a cargo de Juan Manuel Perafan, usa dbt Core y DuckDB en local.

  - [Zoomcamp: módulo de Data Warehousing — DataTalks.Club](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/README.md) `Curso` - `Inglés`

    Módulo de Zoomcamp sobre almacenes analíticos, BigQuery, particiones, clustering y prácticas de optimización. Algunas prácticas requieren un proyecto de Google Cloud.

  - [Zoomcamp: almacenes analíticos y BigQuery — DataTalks.Club](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/01-data-warehouse-and-bigquery.md) `Curso` - `Inglés`

    Lección de Zoomcamp que compara OLTP con OLAP y muestra almacenamiento, cómputo, tablas externas y precios de BigQuery.

  - [Zoomcamp: particiones y clustering en BigQuery — DataTalks.Club](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/02-partitioning-vs-clustering.md) `Curso` - `Inglés`

    Lección de Zoomcamp que contrasta particiones y clustering en BigQuery, explica poda y vincula granularidad, cardinalidad y costo.

  - [Zoomcamp: medir y optimizar consultas en BigQuery — DataTalks.Club](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/03-bigquery-best-practices.md) `Curso` - `Inglés`

    Lección de Zoomcamp que usa BigQuery para comparar escaneo, filtros, selección de columnas y otras decisiones de rendimiento.

  - [Zoomcamp: proyecto de Analytics Engineering con dbt Core — Juan Manuel Perafan, DataTalks.Club](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/README.md) `Curso` - `Inglés`

    Proyecto guiado que transforma datos de taxis de NYC en marts con dbt Core y DuckDB, modelos incrementales, pruebas, contratos y documentación.

  - [Zoomcamp: hechos, dimensiones y grano — Juan Manuel Perafan, DataTalks.Club](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/02-facts-dimensions-and-grain.md) `Curso` - `Inglés`

    Lección con viajes de NYC para declarar el grano, distinguir hechos y dimensiones y reconocer multiplicación de filas tras un JOIN.

  - [Zoomcamp: fuentes, staging y marts en dbt — Juan Manuel Perafan, DataTalks.Club](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/03-sources-staging-and-data-marts.md) `Curso` - `Inglés`

    Construye fuentes, staging, intermedios y marts con dbt Core. Incluye modelos SQL, convenciones y ejecución local del proyecto de taxis.

  - [Zoomcamp: modelos incrementales y frescura en dbt — Juan Manuel Perafan, DataTalks.Club](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md) `Curso` - `Inglés`

    Lección con un incremento de datos de taxi, clave única, reejecución y comprobación de frescura de la fuente con dbt Core.

  - [Zoomcamp: pruebas y contratos de modelos en dbt — Juan Manuel Perafan, DataTalks.Club](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md) `Curso` - `Inglés`

    Laboratorio sobre pruebas genéricas, singulares y unitarias y contratos de esquema en el proyecto público de taxis con dbt Core y DuckDB.

- [dbt Developer Hub — documentación y guías de dbt](https://docs.getdbt.com/docs/introduction) `Sitio` - `Inglés`

  Centro de documentación de dbt Labs. Incluye guías de configuración, organización de proyectos e integración continua y referencias sobre materializaciones, snapshots, documentación, linaje y métricas.

  - [dbt y BigQuery — dbt Labs](https://docs.getdbt.com/guides/bigquery) `Sitio` - `Inglés`

    Práctica guiada de modelos y pruebas SQL. Requiere cuentas y la práctica en la nube está sujeta a sus cuotas.

  - [How we structure our dbt projects — dbt Labs](https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview) `Sitio` - `Inglés`

    Guía oficial y gratuita sobre cómo repartir responsabilidades entre staging, modelos intermedios y marts, con ejemplos de carpetas y modelos.

  - [Materializaciones en dbt — dbt Labs](https://docs.getdbt.com/docs/build/materializations) `Sitio` - `Inglés`

    Referencia con ejemplos de configuración de tablas, vistas, incremental y modelos efímeros y sus implicaciones al ejecutar.

  - [Selección de nodos y dependencias en dbt — dbt Labs](https://docs.getdbt.com/reference/node-selection/syntax) `Sitio` - `Inglés`

    Referencia de selectores con ejemplos de modelos, ancestros, descendientes y operadores de conjuntos para ejecuciones parciales.

  - [Configurar snapshots en dbt — dbt Labs](https://docs.getdbt.com/docs/build/snapshots) `Sitio` - `Inglés`

    Guía técnica para capturar cambios como dimensiones de tipo 2. Explica las estrategias timestamp y check, claves únicas y gestión de bajas con YAML.

  - [Documentar modelos y fuentes en dbt — dbt Labs](https://docs.getdbt.com/docs/build/documentation) `Sitio` - `Inglés`

    Guía con ejemplos YAML para documentar modelos, columnas, fuentes y metadatos, generar documentación y consultar linaje.

  - [Registrar dependencias y responsables con exposures — dbt Labs](https://docs.getdbt.com/docs/build/exposures) `Sitio` - `Inglés`

    Tutorial de exposiciones con ejemplos de responsables, consumidores y dependencias que dejan el dashboard registrado en el DAG.

  - [Definir métricas como código para dbt — dbt Labs](https://docs.getdbt.com/docs/build/build-metrics-intro) `Sitio` - `Inglés`

    Guía de métricas como código. Identifica tipos de medidas, agrega dimensiones admisibles y muestra cómo modelar las definiciones con YAML.

  - [Laboratorio de capa semántica de dbt — dbt Labs](https://docs.getdbt.com/guides/sl-qs?step=1) `Curso` - `Inglés`

    Laboratorio de capa semántica. Define modelos y métricas con datos de Jaffle Shop, consulta las métricas y prueba dimensiones. La ejecución remota usa una cuenta de prueba o un plan compatible.

  - [Configurar integración continua para dbt — dbt Labs](https://docs.getdbt.com/guides/set-up-ci) `Curso` - `Inglés`

    Configura pruebas de integración de dbt disparadas por un pull request sobre un esquema aislado. El recorrido mostrado requiere una cuenta y un proyecto de dbt con CI habilitada.

  - [Diagnosticar errores de dbt — dbt Labs](https://docs.getdbt.com/guides/debug-errors) `Sitio` - `Inglés`

    Recorre un fallo reproducible. Inspecciona logs, consultas compiladas, dependencias y permisos para delimitar el incidente y comprobar la corrección.

  - [Conservar las filas de una prueba fallida en dbt — dbt Labs](https://docs.getdbt.com/reference/resource-configs/store_failures) `Sitio` - `Inglés`

    Referencia con configuración YAML y SQL para persistir filas que incumplen una prueba. Úsala para investigar diferencias y documentar la recuperación.

- [Diseño de arquitecturas de base de datos — Azure](https://learn.microsoft.com/es-es/azure/architecture/databases/database-get-started) `Sitio` - `Español`

  Fundamentos para elegir modelos de almacenamiento según transacciones y analítica.

- [BigQuery — documentación y ejemplos](https://docs.cloud.google.com/bigquery/docs/introduction?hl=es-419) `Sitio` - `Español`

  Documentación sobre almacenamiento y ejecución de consultas, con ejemplos para leer planes, estimar costos y controlar el acceso a filas y columnas.

  - [Interpretar planes y tiempos de consulta de BigQuery — Google Cloud](https://docs.cloud.google.com/bigquery/docs/query-plan-explanation) `Sitio` - `Inglés`

    Guía técnica con ejemplos de etapas, pasos, volúmenes y tiempos de ejecución en planes distribuidos de BigQuery.

  - [Estimar y controlar costos de BigQuery — Google Cloud](https://docs.cloud.google.com/bigquery/docs/best-practices-costs) `Sitio` - `Inglés`

    Referencia de costos con dry runs, estimación de bytes, límites máximos de bytes facturados y ejemplos por interfaz o línea de comandos.

  - [Implementar seguridad por filas en BigQuery — Google Cloud](https://docs.cloud.google.com/bigquery/docs/managing-row-level-security) `Sitio` - `Inglés`

    Ejemplos para crear políticas de lectura por fila, probar usuarios y revisar restricciones. El ensayo requiere permisos sobre un proyecto BigQuery.

  - [Controlar el acceso por columnas en BigQuery — Google Cloud](https://docs.cloud.google.com/bigquery/docs/column-level-security-intro) `Sitio` - `Inglés`

    Modelo de permisos por columna mediante etiquetas de política, con ejemplos de clasificación de campos y controles de acceso en BigQuery.

- [Trabajos de Lakeflow — Azure Databricks](https://learn.microsoft.com/es-es/azure/databricks/jobs/) `Sitio` - `Español`

  Documentación sobre tareas, dependencias y supervisión de flujos de datos. Los trabajos en un servicio administrado pueden generar cargos.

- [REST API source — dlt](https://dlthub.com/docs/dlt-ecosystem/verified-sources/rest_api/basic) `Sitio` - `Inglés`

  Documentación abierta con ejemplos en Python de ingesta desde APIs, paginación, reintentos y cursores para retomar cargas incrementales.

- [Cargar archivos y usar stages en Snowflake — Snowflake](https://docs.snowflake.com/en/user-guide/data-load-local-file-system) `Sitio` - `Inglés`

  Procedimiento de carga desde archivos locales. Desarrolla preparación, stages, carga, validación inicial y consulta de archivos cargados.

- [Técnicas de modelado dimensional — Kimball Group](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) `Sitio` - `Inglés`

  Referencia abierta para diseñar hechos, dimensiones y esquemas estrella.

  - [Dimensiones conformadas — Kimball Group](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/conformed-dimension/) `Sitio` - `Inglés`

    Referencia focalizada sobre la reutilización de atributos compatibles en dimensiones y el análisis que combina hechos de distintos procesos.
