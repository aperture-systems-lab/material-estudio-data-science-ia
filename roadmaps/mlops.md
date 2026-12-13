# MLOps Engineer
<!-- color: #7dd87a -->
<!-- robot: casco llave | contenedores -->
<!-- recursos: seleccionados -->

Lleva los modelos de un notebook a producción y los mantiene vivos

> basado en vacantes de Senior MLOps Engineer remotas para LATAM

## Programación

- Python `clave` `#programación`
  Organizar código de entrenamiento en paquetes con pruebas y registros estructurados.
  - ref: https://programming-25.mooc.fi/
  - ref: https://madewithml.com/courses/mlops/testing/
  - ref: https://packaging.python.org/en/latest/tutorials/packaging-projects/
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: cs50p-back-to-the-bank
  - ejercicio: hackerrank-write-a-function
- Terminal y Git `clave` `#control-de-versiones`
  Automatizar tareas de desarrollo y revisar cambios de código antes de integrarlos.
  - ref: https://missing.csail.mit.edu/2026/version-control/
  - ref: https://docs.github.com/es/actions/tutorials/build-and-test-code/python
  - ejercicio: github-skills-introduction-to-github
- Entornos y empaquetado `clave` `#programación`
  fija dependencias y expone comandos repetibles para entrenar, evaluar y empaquetar
  - ref: https://packaging.python.org/en/latest/tutorials/packaging-projects/
  - ref: https://madewithml.com/courses/mlops/versioning/

## Experimentación

- Ciclo de un modelo `#aprendizaje-automático`
  Coordinar validación, despliegue y reentrenamiento a partir de métricas comparables.
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-6-continual-learning/
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp
- MLflow `clave` `#operaciones-de-aprendizaje-automático`
  Registrar parámetros, métricas y artefactos para comparar y recuperar experimentos.
  - ref: https://mlflow.org/docs/latest/ml/tracking/quickstart/
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/02-experiment-tracking/README.md
  - ejercicio: dtc-mlflow
- Protocolo de comparación `clave` `#evaluación-y-despliegue-de-modelos`
  compara experimentos con datos y métricas fijas y registra resultados y costos
  - ref: https://mlflow.org/docs/latest/ml/tracking/quickstart/
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/02-experiment-tracking/README.md
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-3-troubleshooting-and-testing/

## Versionado

- DVC `clave` `#operaciones-de-aprendizaje-automático`
  Versionar datos y dependencias de entrenamiento para reproducir modelos con el mismo contexto.
  - ref: https://doc.dvc.org/start
- Registro de modelos `clave` `#operaciones-de-aprendizaje-automático`
  asocia cada versión al experimento, esquema, dependencias y métricas aprobadas
  - ref: https://mlflow.org/docs/latest/ml/model-registry/workflow/
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/02-experiment-tracking/README.md
- Linaje y reproducibilidad `clave` `#operaciones-de-aprendizaje-automático`
  mantén trazabilidad de datos, código, parámetros e imágenes a través de cada promoción
  - ref: https://doc.dvc.org/start/data-pipelines
  - ref: https://mlflow.org/docs/latest/ml/model-registry/workflow/
  - ref: https://madewithml.com/courses/mlops/versioning/

## Infraestructura

- Docker `clave` `#entrega-de-software`
  Empaquetar servicios de inferencia con imágenes pequeñas y dependencias reproducibles.
  - ref: https://docs.docker.com/learn/paths/get-started-with-docker-containers/
  - ref: https://fastapi.tiangolo.com/deployment/docker/
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/04-deployment/README.md
  - ejercicio: docker-compose
- Kubernetes `#operaciones-de-aprendizaje-automático`
  Desplegar servicios de inferencia y ajustar réplicas según su carga.
  - ref: https://kubernetes.io/docs/tutorials/kubernetes-basics/deploy-app/deploy-intro/
  - ref: https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale-walkthrough/
  - ejercicio: kubernetes-scale
- AWS `alternativa` `#entrega-de-software`
  Configurar almacenamiento y puntos de inferencia en servicios administrados de AWS.
  - ref: https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html
  - ref: https://developer.hashicorp.com/terraform/tutorials/docker-get-started/docker-build
- Identidades y secretos `clave` `#autenticación-y-seguridad`
  usa identidades separadas, permisos mínimos y secretos fuera del código
  - ref: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/
  - ref: https://kubernetes.io/docs/concepts/security/secrets-good-practices/

## Automatización

- Código con tests `clave` `#servicios-web`
  prueba datos, contrato del modelo y regresiones antes de promover artefactos
  - ref: https://madewithml.com/courses/mlops/testing/
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/06-best-practices/README.md
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-3-troubleshooting-and-testing/
  - ejercicio: cs50p-back-to-the-bank
  - ejercicio: tutorials-center-fastapi-todo
  - ejercicio: deep-ml-1359
- GitHub Actions `clave` `#entrega-de-software`
  Automatizar pruebas y publicación de artefactos con flujos de integración continua.
  - ref: https://docs.github.com/es/actions/tutorials/build-and-test-code/python
  - ref: https://madewithml.com/courses/mlops/cicd/
- Pipelines de entrenamiento `clave` `#operaciones-de-aprendizaje-automático`
  automatiza validación, entrenamiento y registro con dependencias y reintentos trazables
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/03-orchestration/README.md
  - ref: https://doc.dvc.org/start/data-pipelines
  - ref: https://mlflow.org/docs/latest/ml/model-registry/workflow/

## Serving

- API del modelo `clave` `#servicios-web`
  Exponer predicciones mediante una API que valide entradas y mida latencia.
  - ref: https://fastapi.tiangolo.com/tutorial/testing/
  - ref: https://mlflow.org/docs/latest/ml/deployment/deploy-model-locally/
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/04-deployment/README.md
  - ejercicio: tutorials-center-fastapi-todo
- Lotes y servicio en línea `clave` `#evaluación-y-despliegue-de-modelos`
  elige el modo de inferencia según frescura, latencia y costo, y mide su desempeño
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/04-deployment/README.md
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-5-deployment/
- Contratos y compatibilidad `clave` `#servicios-web`
  valida el esquema de inferencia y planifica migraciones compatibles con los consumidores
  - ref: https://mlflow.org/docs/latest/ml/model/signatures/
  - ref: https://fastapi.tiangolo.com/tutorial/testing/
  - ejercicio: tutorials-center-fastapi-todo

- Pruebas de carga y escala `clave` `#evaluación-y-despliegue-de-modelos`
  mide percentiles de latencia y saturación con volúmenes representativos
  - ref: https://grafana.com/docs/k6/latest/testing-guides/api-load-testing/
  - ref: https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale-walkthrough/

## Despliegue

- Promoción entre entornos `clave` `#entrega-de-software`
  promueve el mismo artefacto entre pruebas y producción con controles reproducibles
  - ref: https://mlflow.org/docs/latest/ml/model-registry/workflow/
  - ref: https://kubernetes.io/docs/tutorials/kubernetes-basics/update/update-intro/
  - ref: https://madewithml.com/courses/mlops/cicd/
  - ref: https://developer.hashicorp.com/terraform/tutorials/docker-get-started/docker-build
- Canary y rollback `clave` `#operaciones-de-aprendizaje-automático`
  compara una versión nueva con la estable y ensaya la reversión con criterios definidos
  - ref: https://argo-rollouts.readthedocs.io/en/stable/getting-started/
  - ref: https://kubernetes.io/docs/tutorials/kubernetes-basics/update/update-intro/
  - ref: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/deployment.html
## Monitoreo

- Métricas y alertas `clave` `#operaciones-de-aprendizaje-automático`
  Instrumentar inferencia y configurar alertas de latencia, errores y saturación.
  - ref: https://grafana.com/tutorials/grafana-fundamentals/
  - ref: https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/05-monitoring/README.md
- Drift `clave` `#operaciones-de-aprendizaje-automático`
  Distinguir deriva de datos y de concepto para investigar degradación del modelo.
  - ref: https://docs.evidentlyai.com/metrics/preset_data_drift
  - ref: https://docs.evidentlyai.com/metrics/preset_classification
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-6-continual-learning/
- Respuesta y reentrenamiento `clave` `#operaciones-de-aprendizaje-automático`
  separa incidentes de servicio y deriva, y valida un reentrenamiento antes de promoverlo
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/05-monitoring/README.md
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-6-continual-learning/
  - ref: https://mlflow.org/docs/latest/ml/model-registry/workflow/

## Proyecto

- Del notebook a producción `clave`
  Publicar una API reproducible con datos versionados, registro experimental, pruebas y CI.
  - ref: https://madewithml.com/
  - ref: https://mlflow.org/docs/latest/ml/tracking/quickstart/
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/06-best-practices/README.md
- Plataforma completa `clave`
  Orquestar entrenamiento y serving, vigilar deriva y latencia y demostrar una reversión controlada.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/04-deployment/README.md
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/05-monitoring/README.md
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/07-project/README.md
  - ref: https://argo-rollouts.readthedocs.io/en/stable/getting-started/

## A postularse

- Entrevistas `opcional`
  Explica cómo promueves, observas y reviertes un modelo con objetivos medibles de servicio.
  - linkedin: MLOps Engineer
  - ensayo: **Presentación.** En cinco minutos, muestra el recorrido de un modelo desde el registro hasta producción. Señala tu contribución, una comprobación automatizada y una señal que determina si se promueve.
  - ensayo: **Caso técnico.** Diseña un despliegue gradual para un servicio de predicción con presupuesto de latencia. Define qué observas, quién recibe las alertas y cómo se vuelve a la versión estable.
  - ensayo: **Repregunta.** El p95 sube y llegan alertas de deriva. Explica cómo separarías una incidencia del servicio de una caída de calidad y qué condición haría necesario revertir.
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-5-deployment/
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/05-monitoring/README.md
  - ref: https://argo-rollouts.readthedocs.io/en/stable/getting-started/
