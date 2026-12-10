# Data Engineer
<!-- color: #f5b94d -->
<!-- robot: casco | tuberia -->

Construye las tuberías que mueven los datos a tiempo y sin romperse

> basado en vacantes de Senior Data Engineer de 2025 y 2026

## Programación

- SQL `clave` `#bases-de-datos`
  consultas rápidas y planes
- Python `clave` `#programación`
  scripts robustos con tests
- Terminal y Git `#control-de-versiones`
  Bash, cron y repositorios
  - [The Missing Semester (MIT)](https://missing.csail.mit.edu/) `Curso` - `Inglés`

## Ingesta

- Ingesta `clave`
  extrae datos de archivos, bases y APIs con control de errores, límites de consumo y puntos de reanudación
  - ref: https://dlthub.com/docs/dlt-ecosystem/verified-sources/rest_api/basic
- Carga completa e incremental `clave` `#ingeniería-de-datos`
  elige entre recargar y procesar cambios, con marcas de agua y control de duplicados
- Contratos de entrada `clave` `#limpieza-de-datos`
  documenta esquema, tipos, frecuencia y comportamiento ante cambios en la fuente

## Almacenamiento

- Modelo dimensional `clave` `#ingeniería-de-datos`
  hechos y dimensiones
  - [Kimball — Dimensional Modeling Techniques](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) `Sitio` - `Inglés`
- Warehouse y lakehouse `clave` `#ingeniería-de-datos`
  Snowflake, BigQuery o Delta
  - [Data Engineering Specialization — DeepLearning.AI](https://www.deeplearning.ai/specializations/data-engineering) `Curso` - `Inglés`
- Formatos y particionado `clave` `#ingeniería-de-datos`
  usa formatos columnares y elige particiones según volumen y patrones de consulta

## Transformación

- ETL y ELT `clave` `#ingeniería-de-datos`
  decide dónde transformar, separa datos crudos y preparados y documenta las reglas
- dbt `clave` `#ingeniería-de-datos`
  transformar dentro del warehouse
  - [dbt Learn](https://learn.getdbt.com/) `Curso` - `Inglés`
- Idempotencia y reprocesos `clave` `#ingeniería-de-datos`
  permite repetir una carga sin duplicar registros y reprocesar intervalos con seguridad

## Procesamiento

- Spark `clave` `#ingeniería-de-datos`
  datos que no caben en una máquina
  - [PySpark Tutorial — freeCodeCamp](https://www.youtube.com/watch?v=_C8kWso4ne4) `Video` - `Inglés`
- Particiones y shuffle `clave` `#ingeniería-de-datos`
  inspecciona planes distribuidos y mide el costo de uniones, sesgo de claves y movimiento de datos
- Optimización de lotes `clave` `#ingeniería-de-datos`
  ajusta tamaños, persistencia y distribución a partir de métricas de ejecución

## Streaming

- Eventos y particiones `clave` `#ingeniería-de-datos`
  diseña claves, retención y orden por partición para un flujo de eventos
- Ventanas y eventos tardíos `clave` `#ingeniería-de-datos`
  distingue tiempo del evento y de procesamiento y decide cómo tratar demoras
- Entrega y deduplicación `clave` `#ingeniería-de-datos`
  define puntos de control y hace idempotente la escritura ante reintentos

## Orquestación

- Airflow `clave` `#ingeniería-de-datos`
  DAGs que se recuperan solos
  - [Astronomer Academy (cursos gratis de Airflow)](https://academy.astronomer.io/) `Curso` - `Inglés`
- Dependencias y backfills `clave` `#ingeniería-de-datos`
  programa DAGs con dependencias, reintentos y reprocesos por fecha
- Observabilidad de flujos `clave` `#operaciones-de-aprendizaje-automático`
  mide duración, retrasos y frescura, y asigna alertas a responsables

## Calidad y operación

- Tests de datos `clave` `#ingeniería-de-datos`
  nulos, duplicados y frescura
- Linaje y evolución de esquemas `clave` `#ingeniería-de-datos`
  documenta dependencias y valida la compatibilidad antes de publicar cambios de datos
- Acceso y retención `clave` `#autenticación-y-seguridad`
  aplica privilegios mínimos y define ciclos de retención para las tablas y sus respaldos

## Despliegue

- Un proveedor `clave` `#entrega-de-software`
  AWS, GCP o Azure
  - [AWS Skill Builder](https://skillbuilder.aws/) `Curso` - `Inglés`
- Docker y CI/CD `clave` `#entrega-de-software`
  entornos iguales y tests en cada PR
  - [Docker de novato a pro — Pelado Nerd](https://www.youtube.com/watch?v=CV_Uf3Dq-EU) `Video` - `Español`
- Recuperación y costos `clave` `#ingeniería-de-datos`
  ensaya restauraciones y mide el costo de almacenamiento y procesamiento por flujo

## Proyecto

- Pipeline por lotes verificable `clave` `#ingeniería-de-datos`
  Inicial. Ingiere datos públicos, crea un mart y entrega contenedores, pruebas y un informe de frescura.
- Pipeline completo `clave`
  Integrador. Combina lotes y eventos, orquesta reprocesos y entrega código, métricas de retraso y un procedimiento de recuperación.
  - [Data Engineering Zoomcamp](https://github.com/DataTalksClub/data-engineering-zoomcamp) `Repo` - `Inglés`

## A postularse

- Entrevistas `opcional`
  SQL y diseño de pipelines
  - [DataLemur (preguntas de SQL y estadística)](https://datalemur.com/) `Sitio` - `Inglés`
