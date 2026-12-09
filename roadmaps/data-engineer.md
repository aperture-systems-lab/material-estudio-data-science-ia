# Data Engineer
<!-- color: #f5b94d -->
<!-- robot: casco | tuberia -->

Construye las tuberías que mueven los datos a tiempo y sin romperse

> basado en vacantes de Senior Data Engineer de 2025 y 2026

## Fundamentos

- SQL `clave` `#sql`
  consultas rápidas y planes
- Python `clave` `#python`
  scripts robustos con tests
- Linux y Bash
  terminal, cron y SSH
  - [The Missing Semester (MIT)](https://missing.csail.mit.edu/) `Curso` - `Inglés`
- Git `#git-y-github`
  todo en un repositorio

## Almacenar

- Bases de datos `#nosql`
  relacional o documento
- Modelo dimensional `clave`
  hechos y dimensiones
  - [Kimball — Dimensional Modeling Techniques](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) `Sitio` - `Inglés`
- Warehouse y lakehouse `clave`
  Snowflake, BigQuery o Delta
  - [Fundamentals of Data Engineering — Reis & Housley](https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/) `Libro` - `Inglés`

## Procesar

- Spark `clave`
  datos que no caben en una máquina
  - [PySpark — Documentación](https://spark.apache.org/docs/latest/api/python/) `Sitio` - `Inglés`
- Databricks `clave`
  jobs y Delta Lake
  - [Databricks — Documentación](https://docs.databricks.com/) `Sitio` - `Inglés`
- dbt
  transformar dentro del warehouse
  - [dbt Learn](https://learn.getdbt.com/) `Curso` - `Inglés`
- Kafka `opcional`
  datos en tiempo real
  - [Apache Kafka — Introducción](https://kafka.apache.org/intro) `Sitio` - `Inglés`

## Orquestar

- Airflow `clave`
  DAGs que se recuperan solos
  - [Apache Airflow — Documentación](https://airflow.apache.org/docs/) `Sitio` - `Inglés`
- Prefect o Dagster `alternativa`
  otros orquestadores
  - [Prefect](https://www.prefect.io/docs/v3/get-started) `Sitio` - `Inglés`
  - [Dagster](https://dagster.io/docs) `Sitio` - `Inglés`
- Ingesta
  APIs, bases y archivos
  - [dlt (cargar datos desde APIs, bases y archivos)](https://dlthub.com/docs/intro) `Sitio` - `Inglés`
  - [Data Engineering Zoomcamp](https://github.com/DataTalksClub/data-engineering-zoomcamp) `Curso` - `Inglés`

## Calidad

- Tests de datos `clave`
  nulos, duplicados y frescura
  - [Great Expectations — Documentación](https://docs.greatexpectations.io/) `Sitio` - `Inglés`
- Linaje
  de dónde viene cada tabla
  - [OpenLineage](https://openlineage.io/) `Sitio` - `Inglés`
- Cargas incrementales
  repetir sin duplicar
  - [dlt — Incremental loading](https://dlthub.com/docs/general-usage/incremental-loading) `Sitio` - `Inglés`
  - [dbt — Incremental models](https://docs.getdbt.com/docs/build/incremental-models) `Sitio` - `Inglés`

## Nube

- Un proveedor `clave`
  AWS, GCP o Azure
  - [AWS Skill Builder](https://skillbuilder.aws/) `Curso` - `Inglés`
- Docker
  entornos reproducibles
  - [Docker — Get started](https://docs.docker.com/get-started/) `Sitio` - `Inglés`
- Terraform `opcional`
  infraestructura como código
  - [Terraform — Tutoriales](https://developer.hashicorp.com/terraform/tutorials) `Sitio` - `Inglés`
- CI/CD `clave`
  tests en cada PR
  - [GitHub Actions (español)](https://docs.github.com/es/actions) `Sitio` - `Español`

## Proyecto

- Pipeline completo `clave`
  ingesta, Spark o dbt, Airflow y dashboard
  - [Data Engineering Zoomcamp](https://github.com/DataTalksClub/data-engineering-zoomcamp) `Repo` - `Inglés`
  - [Datos Abiertos Colombia](https://www.datos.gov.co/browse?sortBy=newest&page=1&pageSize=20) `Sitio` - `Español`
