# Más material de ingeniería de datos

- [Tutoriales de Apache Airflow](https://airflow.apache.org/docs/apache-airflow/stable/tutorial/index.html) `Sitio` - `Inglés`

  Documentación oficial con tutoriales ejecutables de DAG, ETL, instalación local, reproceso por intervalos y métricas.

  - [Apache Airflow: preparar un entorno local de desarrollo](https://airflow.apache.org/docs/apache-airflow/stable/start.html) `Sitio` - `Inglés`

    Arranca el scheduler y los componentes de desarrollo con una base local. Consulta la matriz de Python y las opciones de Linux o WSL2 para Windows.

  - [Apache Airflow: reprocesar intervalos con backfill](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html) `Sitio` - `Inglés`

    Selecciona fechas, reglas de reproceso y límites de concurrencia. Usa la sintaxis de la versión instalada.

- [Diseñar modelos dimensionales para análisis — Microsoft Learn](https://learn.microsoft.com/es-es/training/modules/design-dimensional-models-fabric/) `Curso` - `Español`

  Módulo de modelado dimensional con tablas de hechos, tablas de dimensiones, granularidad y ejercicio en Fabric. Para ejecutar el laboratorio se requiere un entorno habilitado.

- [Modelar dimensiones y su historial — Microsoft Learn](https://learn.microsoft.com/es-es/fabric/data-warehouse/dimensional-modeling-dimension-tables) `Sitio` - `Español`

  Guía con ejemplos de claves sustitutas, miembros desconocidos y dimensiones de variación lenta de tipo 1 y 2.

- [Jaffle Shop, proyecto de dbt en la nube — dbt Labs](https://github.com/dbt-labs/jaffle-shop) `Repo` - `Inglés`

  Proyecto abierto de comercio ficticio para dbt en la nube. Incluye datos de ejemplo, modelos y pruebas para construir marts de ventas. La variante con DuckDB permite ejecutar el proyecto en local.

  - [Jaffle Shop con DuckDB: simular y recuperar un incidente](https://github.com/dbt-labs/jaffle_shop_duckdb) `Repo` - `Inglés`

    Ejecuta `dbt build` con el proyecto local y registra el número de pedidos y el importe total de `orders`. Duplica una fila de `seeds/raw_orders.csv` conservando el formato del archivo y ejecuta `dbt build --store-failures`. Identifica la clave duplicada en el resultado de la prueba de unicidad de `stg_orders` y comprueba que se detuvo la actualización de `orders`. Corrige el CSV, vuelve a ejecutar `dbt build` y reconcilia ambos totales. Verifica que una segunda ejecución conserve los resultados y documenta la causa y la recuperación.

- [Data Engineering Zoomcamp — DataTalks.Club](https://github.com/DataTalksClub/data-engineering-zoomcamp) `Curso` - `Inglés`

  Curso abierto con módulos, código y proyectos de ingeniería de datos. El módulo de almacenes emplea BigQuery. El de Analytics Engineering, a cargo de Juan Manuel Perafan, usa dbt Core y DuckDB en local.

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

  - [Data Engineering Zoomcamp: Docker y PostgreSQL para ingesta](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/01-docker-terraform/README.md) `Curso` - `Inglés`

    Construye una ingesta de archivos con Python y PostgreSQL. Distingue el laboratorio local con Docker del uso opcional de servicios de nube.

  - [Data Engineering Zoomcamp: ingesta local con Docker Compose](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/01-docker-terraform/09-docker-compose.md) `Curso` - `Inglés`

    Arranca PostgreSQL y ejecuta el contenedor de ingesta en la misma red. Requiere Docker y espacio para las imágenes.

  - [Data Engineering Zoomcamp: flujo de infraestructura como código](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/01-docker-terraform/12-terraform-overview.md) `Curso` - `Inglés`

    Introduce configuración declarativa, estado y revisión de planes. Las lecciones siguientes aplican el flujo a servicios de Google Cloud que pueden generar cargos.

  - [Data Engineering Zoomcamp: orquestar cargas por fecha](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/02-workflow-orchestration/README.md) `Curso` - `Inglés`

    Parametriza la ingesta de taxis por fecha y programa las ejecuciones con el orquestador elegido. Los ejemplos archivados de Kestra están disponibles por edición.

  - [Data Engineering Zoomcamp: procesamiento por lotes con Spark](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/06-batch/README.md) `Curso` - `Inglés`

    Trabaja con esquemas, particiones, agregaciones y Spark SQL. Compara ejecución local y distribuida. Usa el entorno Java y Python compatible con la versión de Spark del módulo.

  - [Data Engineering Zoomcamp: joins y shuffle en Spark](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/06-batch/10-joins-in-spark.md) `Curso` - `Inglés`

    Contrasta uniones de mezcla ordenada y por difusión. Inspecciona redistribución, planes y alternativas para tablas pequeñas.

  - [Data Engineering Zoomcamp: streaming con Kafka y PyFlink](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/README.md) `Curso` - `Inglés`

    Produce y consume eventos con un broker compatible con Kafka. Procesa ventanas con PyFlink y escribe agregados en PostgreSQL. El taller local usa varios contenedores.

  - [Data Engineering Zoomcamp: offsets y duplicados](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/09-offsets-earliest-vs-latest.md) `Curso` - `Inglés`

    Compara el inicio desde offsets diferentes y observa duplicados ante reejecuciones. Distingue reanudación de escrituras idempotentes.

  - [Data Engineering Zoomcamp: eventos tardíos y upserts](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/11-late-events-and-upserts.md) `Curso` - `Inglés`

    Ajusta marcas de agua y actualiza agregados publicados mediante claves de PostgreSQL. Reutiliza el taller de streaming en local.

  - [Data Engineering Zoomcamp: proyecto integral de datos](https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/projects/README.md) `Curso` - `Inglés`

    Entrega ingesta, transformaciones, consultas y documentación reproducible. En esta ruta se puede ejecutar en local. La rúbrica de certificación de la cohorte puntúa por separado nube e infraestructura como código.

- [dbt Developer Hub — documentación y guías de dbt](https://docs.getdbt.com/docs/introduction) `Sitio` - `Inglés`

  Centro de documentación de dbt Labs. Incluye guías de configuración, organización de proyectos e integración continua y referencias sobre materializaciones, snapshots, documentación, linaje y métricas.

  - [Configurar snapshots en dbt — dbt Labs](https://docs.getdbt.com/docs/build/snapshots) `Sitio` - `Inglés`

    Reproduce un cambio de fecha o estado con un snapshot de dbt. Ejecuta dos veces y comprueba las versiones, la clave única y las fechas de vigencia.

  - [Documentar modelos y fuentes en dbt — dbt Labs](https://docs.getdbt.com/docs/build/documentation) `Sitio` - `Inglés`

    Documenta un modelo y su fuente con los ejemplos YAML. Genera la documentación en dbt Core y verifica la dependencia en el gráfico.

  - [Definir métricas como código para dbt — dbt Labs](https://docs.getdbt.com/docs/build/build-metrics-intro) `Sitio` - `Inglés`

    Guía de métricas como código. Identifica tipos de medidas, agrega dimensiones admisibles y muestra cómo modelar las definiciones con YAML.

  - [Configurar integración continua para dbt — dbt Labs](https://docs.getdbt.com/guides/set-up-ci) `Curso` - `Inglés`

    Configura pruebas de integración de dbt disparadas por un pull request sobre un esquema aislado. El recorrido mostrado requiere una cuenta y un proyecto de dbt con CI habilitada.

- [dlt: documentación y prácticas de ingesta en Python](https://dlthub.com/docs/intro) `Sitio` - `Inglés`

  Documentación de fuentes, destinos, cargas incrementales y contratos de esquema para construir pipelines en Python.

  - [dlt: ingesta y consulta con DuckDB local](https://dlthub.com/docs/dlt-ecosystem/destinations/duckdb) `Sitio` - `Inglés`

    Configura una base persistente, carga datos y consulta su resultado con SQL. Como extensión, valida claves, agrega un mart y exporta el resultado en Parquet.

- [Cargar archivos y usar stages en Snowflake — Snowflake](https://docs.snowflake.com/en/user-guide/data-load-local-file-system) `Sitio` - `Inglés`

  Procedimiento de carga desde archivos locales. Desarrolla preparación, stages, carga, validación inicial y consulta de archivos cargados.

- [Apache Iceberg: lakehouse local con Spark](https://iceberg.apache.org/spark-quickstart/) `Sitio` - `Inglés`

  Laboratorio oficial de un catálogo Iceberg. Crea y consulta tablas y explora la evolución de sus metadatos. Requiere Docker Compose, memoria para Spark y descarga de imágenes.
