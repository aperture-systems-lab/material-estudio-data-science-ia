# Data Engineer
<!-- color: #f5b94d -->
<!-- robot: casco | tuberia -->
<!-- recursos: seleccionados -->

Construye las tuberías que mueven los datos a tiempo y sin romperse

> basado en vacantes de Senior Data Engineer de 2025 y 2026

## Programación

- SQL `clave` `#bases-de-datos`
  Consultar datos relacionales y analizar planes para optimizar transformaciones y uniones.
  - ref: https://www.youtube.com/watch?v=OuJerKzV5T0
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: datalemur-sql-histogram-tweets
  - ejercicio: datalemur-sql-page-with-no-likes
- Python `clave` `#programación`
  Construir scripts reutilizables de ingesta y transformación con pruebas automatizadas.
  - ref: https://www.youtube.com/watch?v=Kp4Mvapo5kc
  - ref: https://cs50.harvard.edu/python/
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: cs50p-back-to-the-bank
  - ejercicio: hackerrank-write-a-function
  - ejercicio: cs50p-fuel-gauge
  - ejercicio: cs50p-pizza-py
- Git `clave` `id:terminal-y-git` `#control-de-versiones`
  Operar pipelines desde la terminal y registrar cambios mediante ramas y commits.
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo
  - ref: https://missing.csail.mit.edu/2026/course-shell/
  - ejercicio: github-skills-introduction-to-github
  - ejercicio: github-skills-review-pull-requests

## Ingesta

- Ingesta `clave` `#ingeniería-de-datos`
  Extraer archivos, registros y respuestas de APIs con reintentos y puntos de reanudación.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/01-docker-terraform/README.md
  - ejercicio: dtc-de-docker-sql
  - ejercicio: cs50p-pizza-py
- Carga completa e incremental `clave` `#ingeniería-de-datos`
  Elige entre recargar y procesar cambios, con marcas de agua y control de duplicados.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md
  - ejercicio: datalemur-duplicate-job-listings
  - ejercicio: leetcode-rising-temperature
- Contratos de entrada `opcional` `#limpieza-de-datos`
  Documenta esquema, tipos, frecuencia y comportamiento ante cambios en la fuente.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md

## Almacenamiento

- Warehouse y lakehouse `clave` `#ingeniería-de-datos`
  Elegir un almacén analítico o lakehouse según consultas, costos y evolución de tablas.
  - ref: https://iceberg.apache.org/spark-quickstart/
  - ejercicio: dtc-de-warehouse

- Modelado dimensional `clave` `id:modelo-dimensional` `#ingeniería-de-datos`
  Definir granos, hechos y dimensiones para construir consultas analíticas consistentes.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/02-facts-dimensions-and-grain.md
  - ejercicio: dtc-dbt
- Formatos y particionado `clave` `#ingeniería-de-datos`
  Usa formatos columnares y elige particiones según volumen y patrones de consulta.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/06-batch/README.md

## Transformación

- ETL y ELT `clave` `#ingeniería-de-datos`
  Decide dónde transformar, separa datos crudos y preparados y documenta las reglas.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/01-docker-terraform/README.md
  - ejercicio: leetcode-reshape-data-melt
  - ejercicio: kaggle-renaming-and-combining
- dbt `clave` `#ingeniería-de-datos`
  Transformar datos en el almacén con modelos SQL, dependencias y pruebas.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/README.md
  - ejercicio: dtc-dbt
- Idempotencia y reprocesos `clave` `#ingeniería-de-datos`
  Permite repetir una carga sin duplicar registros y reprocesar intervalos con seguridad.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md

## Procesamiento

- Spark `clave` `#ingeniería-de-datos`
  Ejecutar transformaciones distribuidas y analizar cómo Spark reparte datos y tareas.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/06-batch/README.md
  - ejercicio: dtc-spark
- Particiones y shuffle `clave` `#ingeniería-de-datos`
  Inspecciona planes distribuidos y mide el costo de uniones, sesgo de claves y movimiento de datos.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/06-batch/10-joins-in-spark.md
  - ejercicio: dtc-spark
- Optimización de lotes `opcional` `#ingeniería-de-datos`
  Ajusta tamaños, persistencia y distribución a partir de métricas de ejecución.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/06-batch/10-joins-in-spark.md

## Streaming

- Eventos y particiones `clave` `#ingeniería-de-datos`
  Diseña claves, retención y orden por partición para un flujo de eventos.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/README.md
- Ventanas y eventos tardíos `opcional` `#ingeniería-de-datos`
  Distingue tiempo del evento y de procesamiento y decide cómo tratar demoras.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/11-late-events-and-upserts.md
  - ejercicio: dtc-streaming
- Entrega y deduplicación `clave` `#ingeniería-de-datos`
  Define puntos de control y hace idempotente la escritura ante reintentos.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/09-offsets-earliest-vs-latest.md

## Orquestación

- Airflow `clave` `#ingeniería-de-datos`
  Construir DAGs con dependencias y reintentos para ejecutar flujos reproducibles.
  - ref: https://airflow.apache.org/docs/apache-airflow/stable/start.html
  - ejercicio: workgym-airflow-dag
  - ejercicio: workgym-airflow-dependencias
- Dependencias y backfills `clave` `#ingeniería-de-datos`
  Programa DAGs con dependencias, reintentos y reprocesos por fecha.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/02-workflow-orchestration/README.md
  - ref: https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html
  - ejercicio: workgym-airflow-dag
  - ejercicio: workgym-airflow-dependencias
- Observabilidad de flujos `clave` `#operaciones-de-aprendizaje-automático`
  Mide duración, retrasos y frescura, y asigna alertas a responsables.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/02-workflow-orchestration/README.md

## Calidad y operación

- Tests de datos `clave` `#ingeniería-de-datos`
  Detectar nulos, duplicados y retrasos antes de que afecten los datos publicados.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md
  - ejercicio: datalemur-duplicate-job-listings
- Linaje y evolución de esquemas `opcional` `#ingeniería-de-datos`
  Documenta dependencias y valida la compatibilidad antes de publicar cambios de datos.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md
- Acceso y retención `clave` `#autenticación-y-seguridad`
  Aplica privilegios mínimos y define ciclos de retención para las tablas y sus respaldos.
  - ref: https://www.postgresql.org/docs/current/backup-dump.html

## Despliegue

- Nube `clave` `id:un-proveedor` `#entrega-de-software`
  Configurar almacenamiento, cómputo y permisos en nube con componentes portables.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/01-docker-terraform/12-terraform-overview.md
- Docker y CI/CD `clave` `#entrega-de-software`
  Empaquetar pipelines y ejecutar pruebas automáticas antes de publicar cambios.
  - ref: https://www.youtube.com/watch?v=CV_Uf3Dq-EU
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/01-docker-terraform/09-docker-compose.md
  - ejercicio: docker-compose
  - ejercicio: github-skills-hello-github-actions
- Recuperación y costos `opcional` `#ingeniería-de-datos`
  Ensaya restauraciones y mide el costo de almacenamiento y procesamiento por flujo.
  - ref: https://www.postgresql.org/docs/current/backup-dump.html

## Proyecto

- Pipeline por lotes verificable `clave` `#ingeniería-de-datos`
  Ingerir datos públicos y entregar un mart en contenedores con pruebas e informe de frescura.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/README.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md
  - ref: https://dlthub.com/docs/dlt-ecosystem/destinations/duckdb
- Pipeline completo `clave`
  Integrar lotes y eventos, orquestar reprocesos y publicar código, métricas y un plan de recuperación.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/README.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/02-workflow-orchestration/README.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/projects/README.md

## A postularse

- Entrevistas `opcional`
  Defiende el diseño de un pipeline, sus garantías de calidad y su recuperación ante fallos.
  - linkedin: Data Engineer
  - ensayo: **Presentación.** En cinco minutos, muestra el recorrido de una fuente hasta el almacén. Explica tu aporte y presenta una medida de frescura, costo o tiempo de recuperación.
  - ensayo: **Caso técnico.** Un proveedor reenvía archivos y publica correcciones fuera de orden. Diseña claves, un criterio para detectar cambios y una carga que se pueda repetir sin duplicar datos.
  - ensayo: **Repregunta.** Se perdió el procesamiento de tres días. Explica cómo harías el backfill, cómo reconciliarías los totales y cómo mantendrías el servicio mientras lo recuperas.
  - ref: https://datalemur.com/questions
  - [Data Engineering Interview Handbook — DataDriven](https://github.com/datadriven-io/data-engineering-interview-handbook) `Repo` - `Inglés`
