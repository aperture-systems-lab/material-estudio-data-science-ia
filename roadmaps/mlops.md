# MLOps Engineer
<!-- color: #7dd87a -->
<!-- robot: casco llave | contenedores -->

Lleva los modelos de un notebook a producción y los mantiene vivos

> basado en vacantes de Senior MLOps Engineer remotas para LATAM

## Fundamentos

- Python `clave` `#python`
  paquetes, tests y logs
- Bash y Linux `clave`
  automatizar en la terminal
  - [The Missing Semester (MIT)](https://missing.csail.mit.edu/) `Curso` - `Inglés`
- Git `clave` `#git-y-github`
  todo pasa por un PR
- Redes `opcional`
  HTTP, DNS y puertos

## ML suficiente

- Ciclo de un modelo `#machine-learning`
  entrenar, validar y reentrenar
- Pipelines de scikit-learn
  todo en una pieza
  - [Scikit-learn — Pipelines](https://scikit-learn.org/stable/modules/compose.html) `Sitio` - `Inglés`
- Sistemas de ML
  cómo se diseñan
  - [Designing Machine Learning Systems — Chip Huyen](https://www.oreilly.com/library/view/designing-machine-learning-systems/9781098107956/) `Libro` - `Inglés`

## A producción

- Código con tests `clave`
  del notebook al paquete
  - [pytest](https://docs.pytest.org/) `Sitio` - `Inglés`
  - [Made With ML](https://madewithml.com/) `Curso` - `Inglés`
- API del modelo `clave`
  FastAPI con baja latencia
  - [FastAPI (documentación en español)](https://fastapi.tiangolo.com/es/) `Sitio` - `Español`
- Batch u online
  de noche o al instante

## Contenedores

- Docker `clave`
  imágenes pequeñas
  - [Docker — Get started](https://docs.docker.com/get-started/) `Sitio` - `Inglés`
- Kubernetes `clave`
  desplegar y autoescalar
  - [Kubernetes — Conceptos básicos](https://kubernetes.io/docs/tutorials/kubernetes-basics/) `Sitio` - `Inglés`
- Helm `opcional`
  empaquetar despliegues
  - [Helm — Documentación](https://helm.sh/docs/) `Sitio` - `Inglés`

## Nube

- AWS `clave`
  S3, ECR, EKS y SageMaker
  - [AWS Skill Builder](https://skillbuilder.aws/) `Curso` - `Inglés`
- Terraform `clave`
  la infraestructura en código
  - [Terraform — Tutoriales](https://developer.hashicorp.com/terraform/tutorials) `Sitio` - `Inglés`

## CI/CD

- GitHub Actions `clave`
  probar y desplegar en cada PR
  - [GitHub Actions (español)](https://docs.github.com/es/actions) `Sitio` - `Español`
- GitLab CI o Jenkins `alternativa`
  lo mismo en otra herramienta
- Tests de modelos
  métricas mínimas antes de subir

## Ciclo de vida

- MLflow `clave`
  experimentos y registro de modelos
  - [MLflow — Documentación](https://mlflow.org/docs/latest/) `Sitio` - `Inglés`
- DVC
  versionar datos
  - [DVC — Get started](https://dvc.org/doc/start) `Sitio` - `Inglés`
- Pipelines
  reentrenar solo
  - [Kubeflow — Documentación](https://www.kubeflow.org/docs/) `Sitio` - `Inglés`
- Feature store `opcional`
  mismas features al entrenar y servir
  - [Feast](https://feast.dev/) `Sitio` - `Inglés`

## Monitoreo

- Prometheus y Grafana `clave`
  métricas, tableros y alertas
  - [Prometheus — Overview](https://prometheus.io/docs/introduction/overview/) `Sitio` - `Inglés`
  - [Grafana — Getting started](https://grafana.com/docs/grafana/latest/getting-started/) `Sitio` - `Inglés`
- Drift `clave`
  cuando los datos cambian
  - [Evidently](https://github.com/evidentlyai/evidently) `Repo` - `Inglés`
- Arize `alternativa`
  observabilidad administrada
- Logs
  en JSON y con alertas

## Proyecto

- Plataforma completa `clave`
  MLflow, Docker, Kubernetes y Grafana
  - [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) `Repo` - `Inglés`
