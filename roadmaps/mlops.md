# MLOps Engineer
<!-- color: #7dd87a -->
<!-- robot: casco llave | contenedores -->

Lleva los modelos de un notebook a producción y los mantiene vivos

> basado en vacantes de Senior MLOps Engineer remotas para LATAM

## Programación

- Python `clave` `#programación`
  paquetes, tests y logs
- Terminal y Git `clave` `#control-de-versiones`
  automatizar y pasar todo por un PR
  - [The Missing Semester (MIT)](https://missing.csail.mit.edu/) `Curso` - `Inglés`
- Entornos y empaquetado `clave` `#programación`
  fija dependencias y expone comandos repetibles para entrenar, evaluar y empaquetar

## Experimentación

- Ciclo de un modelo `#aprendizaje-automático`
  entrenar, validar y reentrenar
- MLflow `clave` `#operaciones-de-aprendizaje-automático`
  experimentos y registro de modelos
- Protocolo de comparación `clave` `#evaluación-y-despliegue-de-modelos`
  compara experimentos con datos y métricas fijas y registra resultados y costos

## Versionado

- DVC `clave` `#operaciones-de-aprendizaje-automático`
  versionar datos
- Registro de modelos `clave` `#operaciones-de-aprendizaje-automático`
  asocia cada versión al experimento, esquema, dependencias y métricas aprobadas
- Linaje y reproducibilidad `clave` `#operaciones-de-aprendizaje-automático`
  mantén trazabilidad de datos, código, parámetros e imágenes a través de cada promoción

## Infraestructura

- Docker `clave` `#entrega-de-software`
  imágenes pequeñas
  - [Docker de novato a pro — Pelado Nerd](https://www.youtube.com/watch?v=CV_Uf3Dq-EU) `Video` - `Español`
- Kubernetes `#operaciones-de-aprendizaje-automático`
  desplegar y autoescalar
  - [Kubernetes Tutorial for Beginners — TechWorld with Nana](https://www.youtube.com/watch?v=X48VuDVv0do) `Video` - `Inglés`
- AWS `alternativa` `#entrega-de-software`
  S3, ECR y SageMaker
  - [AWS Skill Builder](https://skillbuilder.aws/) `Curso` - `Inglés`
- Identidades y secretos `clave` `#autenticación-y-seguridad`
  usa identidades separadas, permisos mínimos y secretos fuera del código

## Automatización

- Código con tests `clave` `#servicios-web`
  prueba datos, contrato del modelo y regresiones antes de promover artefactos
  - [Made With ML](https://madewithml.com/) `Curso` - `Inglés`
- GitHub Actions `clave` `#entrega-de-software`
  probar y desplegar en cada PR
  - [GitHub Actions Tutorial — TechWorld with Nana](https://www.youtube.com/watch?v=R8_veQiYBjI) `Video` - `Inglés`
- Pipelines de entrenamiento `clave` `#operaciones-de-aprendizaje-automático`
  automatiza validación, entrenamiento y registro con dependencias y reintentos trazables

## Serving

- API del modelo `clave` `#servicios-web`
  FastAPI con baja latencia
  - [Curso de Python para backend con FastAPI — MoureDev](https://www.youtube.com/watch?v=_y9qQZXE24A) `Video` - `Español`
- Lotes y servicio en línea `clave` `#evaluación-y-despliegue-de-modelos`
  elige el modo de inferencia según frescura, latencia y costo, y mide su desempeño
- Pruebas de carga y escala `clave` `#evaluación-y-despliegue-de-modelos`
  mide percentiles de latencia y saturación con volúmenes representativos

## Despliegue

- Promoción entre entornos `clave` `#entrega-de-software`
  promueve el mismo artefacto entre pruebas y producción con controles reproducibles
- Canary y rollback `clave` `#operaciones-de-aprendizaje-automático`
  compara una versión nueva con la estable y ensaya la reversión con criterios definidos
- Contratos y compatibilidad `clave` `#servicios-web`
  valida el esquema de inferencia y planifica migraciones compatibles con los consumidores

## Monitoreo

- Métricas y alertas `clave` `#operaciones-de-aprendizaje-automático`
  Prometheus y Grafana
- Drift `clave` `#operaciones-de-aprendizaje-automático`
  cuando los datos cambian
  - [ML Observability Course — Evidently](https://www.evidentlyai.com/ml-observability-course) `Curso` - `Inglés`
- Respuesta y reentrenamiento `clave` `#operaciones-de-aprendizaje-automático`
  separa incidentes de servicio y deriva, y valida un reentrenamiento antes de promoverlo

## Proyecto

- Del notebook a producción `clave`
  Inicial. Publica una API reproducible con MLflow, datos versionados, pruebas y un pipeline de CI.
  - [MLOps for Data Scientists](https://github.com/Future-Proof-DS/mlops-for-data-scientists) `Repo` - `Inglés`
- Plataforma completa `clave`
  Integrador. Orquesta entrenamientos, publica inferencia por lotes o API, mide deriva y latencia y demuestra una reversión controlada.
  - [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) `Repo` - `Inglés`

## A postularse

- Entrevistas `opcional`
  sistemas de ML en producción
  - [Machine Learning Interviews — Chip Huyen](https://huyenchip.com/ml-interviews-book/) `Libro` - `Inglés`
