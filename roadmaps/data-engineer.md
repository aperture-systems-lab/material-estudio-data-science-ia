# Data Engineer
<!-- color: #f5b94d -->
<!-- robot: casco | tuberia -->
<!-- recursos: seleccionados -->

Construye las tuberías que mueven los datos a tiempo y sin romperse

> basado en vacantes de Senior Data Engineer de 2025 y 2026

## Programación

- SQL `clave` `#bases-de-datos`
  Consultar datos relacionales y analizar planes para optimizar transformaciones y uniones.
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ref: https://www.postgresql.org/docs/current/using-explain.html
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/01-docker-terraform/README.md
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: datalemur-sql-histogram-tweets
  - ejercicio: datalemur-sql-page-with-no-likes
- Python `clave` `#programación`
  Construir scripts reutilizables de ingesta y transformación con pruebas automatizadas.
  - ref: https://programming-25.mooc.fi/
  - ref: https://dlthub.com/docs/dlt-ecosystem/verified-sources/rest_api/basic
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: cs50p-back-to-the-bank
  - ejercicio: hackerrank-write-a-function
- Terminal y Git `#control-de-versiones`
  Operar pipelines desde la terminal y registrar cambios mediante ramas y commits.
  - ref: https://missing.csail.mit.edu/2026/course-shell/
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo
  - ejercicio: github-skills-introduction-to-github

## Ingesta

- Ingesta `clave`
  Extraer archivos, registros y respuestas de APIs con reintentos y puntos de reanudación.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/01-docker-terraform/README.md
  - ref: https://dlthub.com/docs/dlt-ecosystem/verified-sources/rest_api/basic
  - ref: https://dlthub.com/docs/dlt-ecosystem/verified-sources/mongodb
- Carga completa e incremental `clave` `#ingeniería-de-datos`
  elige entre recargar y procesar cambios, con marcas de agua y control de duplicados
  - ref: https://dlthub.com/docs/general-usage/incremental-loading
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md
- Contratos de entrada `clave` `#limpieza-de-datos`
  documenta esquema, tipos, frecuencia y comportamiento ante cambios en la fuente
  - ref: https://dlthub.com/docs/general-usage/schema-contracts
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md

## Almacenamiento

- Warehouse y lakehouse `clave` `#ingeniería-de-datos`
  Elegir un almacén analítico o lakehouse según consultas, costos y evolución de tablas.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/README.md
  - ref: https://iceberg.apache.org/spark-quickstart/

- Modelo dimensional `clave` `#ingeniería-de-datos`
  Definir granos, hechos y dimensiones para construir consultas analíticas consistentes.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/02-facts-dimensions-and-grain.md
  - ref: https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/
  - ejercicio: dtc-dbt
- Formatos y particionado `clave` `#ingeniería-de-datos`
  usa formatos columnares y elige particiones según volumen y patrones de consulta
  - ref: https://duckdb.org/docs/stable/data/parquet/overview.html
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/06-batch/README.md

## Transformación

- ETL y ELT `clave` `#ingeniería-de-datos`
  decide dónde transformar, separa datos crudos y preparados y documenta las reglas
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/01-docker-terraform/README.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/README.md
  - ref: https://dlthub.com/docs/dlt-ecosystem/destinations/duckdb
- dbt `clave` `#ingeniería-de-datos`
  Transformar datos en el almacén con modelos SQL, dependencias y pruebas.
  - ref: https://learn.getdbt.com/courses/dbt-fundamentals
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/README.md
  - ejercicio: dtc-dbt
- Idempotencia y reprocesos `clave` `#ingeniería-de-datos`
  permite repetir una carga sin duplicar registros y reprocesar intervalos con seguridad
  - ref: https://dlthub.com/docs/general-usage/incremental-loading
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md
  - ref: https://github.com/dbt-labs/jaffle_shop_duckdb

## Procesamiento

- Spark `clave` `#ingeniería-de-datos`
  Ejecutar transformaciones distribuidas y analizar cómo Spark reparte datos y tareas.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/06-batch/README.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/06-batch/14-creating-a-local-spark-cluster.md
  - ref: https://spark.apache.org/docs/latest/api/python/getting_started/index.html
  - ejercicio: dtc-spark
- Particiones y shuffle `clave` `#ingeniería-de-datos`
  inspecciona planes distribuidos y mide el costo de uniones, sesgo de claves y movimiento de datos
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/06-batch/10-joins-in-spark.md
  - ref: https://spark.apache.org/docs/latest/rdd-programming-guide.html
  - ref: https://spark.apache.org/docs/latest/sql-performance-tuning.html
- Optimización de lotes `clave` `#ingeniería-de-datos`
  ajusta tamaños, persistencia y distribución a partir de métricas de ejecución
  - ref: https://spark.apache.org/docs/latest/sql-performance-tuning.html
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/06-batch/10-joins-in-spark.md

## Streaming

- Eventos y particiones `clave` `#ingeniería-de-datos`
  diseña claves, retención y orden por partición para un flujo de eventos
  - ref: https://developer.confluent.io/courses/apache-kafka/partitions/
  - ref: https://kafka.apache.org/quickstart
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/README.md
- Ventanas y eventos tardíos `clave` `#ingeniería-de-datos`
  distingue tiempo del evento y de procesamiento y decide cómo tratar demoras
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/11-late-events-and-upserts.md
  - ref: https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html
  - ejercicio: dtc-streaming
- Entrega y deduplicación `clave` `#ingeniería-de-datos`
  define puntos de control y hace idempotente la escritura ante reintentos
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/09-offsets-earliest-vs-latest.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/11-late-events-and-upserts.md
  - ref: https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html

## Orquestación

- Airflow `clave` `#ingeniería-de-datos`
  Construir DAGs con dependencias y reintentos para ejecutar flujos reproducibles.
  - ref: https://airflow.apache.org/docs/apache-airflow/stable/start.html
  - ref: https://airflow.apache.org/docs/apache-airflow/stable/tutorial/fundamentals.html
  - ref: https://airflow.apache.org/docs/apache-airflow/stable/tutorial/taskflow.html
  - ejercicio: workgym-airflow-dag
  - ejercicio: workgym-airflow-dependencias
- Dependencias y backfills `clave` `#ingeniería-de-datos`
  programa DAGs con dependencias, reintentos y reprocesos por fecha
  - ref: https://airflow.apache.org/docs/apache-airflow/stable/tutorial/taskflow.html
  - ref: https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/02-workflow-orchestration/README.md
  - ejercicio: workgym-airflow-dag
  - ejercicio: workgym-airflow-dependencias
- Observabilidad de flujos `clave` `#operaciones-de-aprendizaje-automático`
  mide duración, retrasos y frescura, y asigna alertas a responsables
  - ref: https://airflow.apache.org/docs/apache-airflow/stable/administration-and-deployment/logging-monitoring/metrics.html
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/02-workflow-orchestration/README.md
  - ref: https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/

## Calidad y operación

- Tests de datos `clave` `#ingeniería-de-datos`
  Detectar nulos, duplicados y retrasos antes de que afecten los datos publicados.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md
  - ref: https://github.com/dbt-labs/jaffle_shop_duckdb
  - ejercicio: datalemur-duplicate-job-listings
- Linaje y evolución de esquemas `clave` `#ingeniería-de-datos`
  documenta dependencias y valida la compatibilidad antes de publicar cambios de datos
  - ref: https://docs.getdbt.com/docs/build/documentation
  - ref: https://dlthub.com/docs/general-usage/schema-contracts
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md
- Acceso y retención `clave` `#autenticación-y-seguridad`
  aplica privilegios mínimos y define ciclos de retención para las tablas y sus respaldos
  - ref: https://www.postgresql.org/docs/current/user-manag.html
  - ref: https://www.postgresql.org/docs/current/backup-dump.html

## Despliegue

- Un proveedor `clave` `#entrega-de-software`
  Configurar almacenamiento, cómputo y permisos en nube con componentes portables.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/01-docker-terraform/12-terraform-overview.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/03-data-warehouse/README.md
  - ref: https://developer.hashicorp.com/terraform/tutorials/docker-get-started/docker-build
- Docker y CI/CD `clave` `#entrega-de-software`
  Empaquetar pipelines y ejecutar pruebas automáticas antes de publicar cambios.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/01-docker-terraform/09-docker-compose.md
  - ref: https://docs.github.com/es/actions/tutorials/build-and-test-code/python
  - ref: https://www.youtube.com/watch?v=CV_Uf3Dq-EU
  - ejercicio: docker-compose
- Recuperación y costos `clave` `#ingeniería-de-datos`
  ensaya restauraciones y mide el costo de almacenamiento y procesamiento por flujo
  - ref: https://www.postgresql.org/docs/current/backup-dump.html
  - ref: https://github.com/dbt-labs/jaffle_shop_duckdb
  - ref: https://docs.cloud.google.com/bigquery/docs/best-practices-costs

## Proyecto

- Pipeline por lotes verificable `clave` `#ingeniería-de-datos`
  Ingerir datos públicos y entregar un mart en contenedores con pruebas e informe de frescura.
  - ref: https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page
  - ref: https://dlthub.com/docs/dlt-ecosystem/destinations/duckdb
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/README.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md
- Pipeline completo `clave`
  Integrar lotes y eventos, orquestar reprocesos y publicar código, métricas y un plan de recuperación.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/02-workflow-orchestration/README.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/README.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/projects/README.md

## A postularse

- Entrevistas `opcional`
  Defiende el diseño de un pipeline, sus garantías de calidad y su recuperación ante fallos.
  - linkedin: Data Engineer
  - ensayo: **Presentación.** En cinco minutos, muestra el recorrido de una fuente hasta el almacén. Explica tu aporte y presenta una medida de frescura, costo o tiempo de recuperación.
  - ensayo: **Caso técnico.** Un proveedor reenvía archivos y publica correcciones fuera de orden. Diseña claves, un criterio para detectar cambios y una carga que se pueda repetir sin duplicar datos.
  - ensayo: **Repregunta.** Se perdió el procesamiento de tres días. Explica cómo harías el backfill, cómo reconciliarías los totales y cómo mantendrías el servicio mientras lo recuperas.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md
  - ref: https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html
  - ref: https://datalemur.com/questions
