# MLOps Engineer
<!-- color: #7dd87a -->
<!-- robot: casco llave | contenedores -->
<!-- recursos: seleccionados -->

Lleva los modelos de un notebook a producción y los mantiene vivos

> basado en vacantes de Senior MLOps Engineer remotas para LATAM

## Programación

- Python `clave` `#programación`
  Organizar código de entrenamiento en paquetes con pruebas y registros estructurados.
  - ref: https://www.youtube.com/watch?v=Kp4Mvapo5kc
  - ref: https://madewithml.com/courses/mlops/testing/
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: cs50p-back-to-the-bank
  - ejercicio: hackerrank-write-a-function
  - ejercicio: cs50p-cookie-jar
- Git `clave` `id:terminal-y-git` `#control-de-versiones`
  Automatizar tareas de desarrollo y revisar cambios de código antes de integrarlos.
  - ref: https://docs.github.com/es/actions/tutorials/build-and-test-code/python
  - ref: https://missing.csail.mit.edu/2026/version-control/
  - ejercicio: github-skills-introduction-to-github
  - ejercicio: github-skills-review-pull-requests
  - ejercicio: github-skills-hello-github-actions
- Entornos y empaquetado `clave` `#programación`
  Fija dependencias y expone comandos repetibles para entrenar, evaluar y empaquetar.
  - ref: https://packaging.python.org/en/latest/tutorials/packaging-projects/
  - ejercicio: cs50p-pizza-py

## Experimentación

- Ciclo de un modelo `clave` `#aprendizaje-automático`
  Coordinar validación, despliegue y reentrenamiento a partir de métricas comparables.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp
- MLflow `clave` `#operaciones-de-aprendizaje-automático`
  Registrar parámetros, métricas y artefactos para comparar y recuperar experimentos.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/02-experiment-tracking/README.md
  - ejercicio: dtc-mlflow
- Protocolo de comparación `clave` `#evaluación-y-despliegue-de-modelos`
  Compara experimentos con datos y métricas fijas y registra resultados y costos.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/02-experiment-tracking/README.md
  - ejercicio: deep-ml-18
  - ejercicio: deep-ml-1359

## Versionado

- DVC `clave` `#operaciones-de-aprendizaje-automático`
  Versionar datos y dependencias de entrenamiento para reproducir modelos con el mismo contexto.
  - ref: https://doc.dvc.org/start
- Registro de modelos `clave` `#operaciones-de-aprendizaje-automático`
  Asocia cada versión al experimento, esquema, dependencias y métricas aprobadas.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/02-experiment-tracking/README.md
  - ejercicio: dtc-mlflow
- Linaje y reproducibilidad `clave` `#operaciones-de-aprendizaje-automático`
  Mantén trazabilidad de datos, código, parámetros e imágenes a través de cada promoción.
  - ref: https://doc.dvc.org/start/data-pipelines

## Infraestructura

- Docker `clave` `#entrega-de-software`
  Empaquetar servicios de inferencia con imágenes pequeñas y dependencias reproducibles.
  - ref: https://www.youtube.com/watch?v=CV_Uf3Dq-EU
  - ref: https://docs.docker.com/learn/paths/get-started-with-docker-containers/
  - ejercicio: docker-compose
- Kubernetes `clave` `#operaciones-de-aprendizaje-automático`
  Desplegar servicios de inferencia y ajustar réplicas según su carga.
  - ref: https://kubernetes.io/docs/tutorials/kubernetes-basics/deploy-app/deploy-intro/
  - ejercicio: kubernetes-scale
- Nube `alternativa` `id:aws` `#entrega-de-software`
  Configurar almacenamiento y puntos de inferencia en servicios administrados de AWS.
  - ref: https://developer.hashicorp.com/terraform/tutorials/docker-get-started/docker-build
- Identidades y secretos `clave` `#autenticación-y-seguridad`
  Usa identidades separadas, permisos mínimos y secretos fuera del código.
  - ref: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/

## Automatización

- Código con tests `clave` `#servicios-web`
  Prueba datos, contrato del modelo y regresiones antes de promover artefactos.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/06-best-practices/README.md
  - ejercicio: cs50p-back-to-the-bank
  - ejercicio: tutorials-center-fastapi-todo
  - ejercicio: deep-ml-1359
- GitHub Actions `clave` `#entrega-de-software`
  Automatizar pruebas y publicación de artefactos con flujos de integración continua.
  - ref: https://docs.github.com/es/actions/tutorials/build-and-test-code/python
  - ref: https://madewithml.com/courses/mlops/cicd/
  - ejercicio: github-skills-hello-github-actions
- Pipelines de entrenamiento `clave` `#operaciones-de-aprendizaje-automático`
  Automatiza validación, entrenamiento y registro con dependencias y reintentos trazables.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/03-orchestration/README.md

## Serving

- API del modelo `clave` `#servicios-web`
  Exponer predicciones mediante una API que valide entradas y mida latencia.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/04-deployment/README.md
  - ejercicio: tutorials-center-fastapi-todo
- Lotes y servicio en línea `clave` `#evaluación-y-despliegue-de-modelos`
  Elige el modo de inferencia según frescura, latencia y costo, y mide su desempeño.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/04-deployment/README.md
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-5-deployment/
  - ejercicio: dtc-mlops-deployment
- Contratos y compatibilidad `clave` `#servicios-web`
  Valida el esquema de inferencia y planifica migraciones compatibles con los consumidores.
  - ref: https://fastapi.tiangolo.com/tutorial/testing/
  - ejercicio: tutorials-center-fastapi-todo

- Pruebas de carga y escala `clave` `#evaluación-y-despliegue-de-modelos`
  Mide percentiles de latencia y saturación con volúmenes representativos.
  - ref: https://grafana.com/docs/k6/latest/testing-guides/api-load-testing/

## Despliegue

- Promoción entre entornos `clave` `#entrega-de-software`
  Promueve el mismo artefacto entre pruebas y producción con controles reproducibles.
  - ref: https://mlflow.org/docs/latest/ml/model-registry/workflow/
- Canary y rollback `clave` `#operaciones-de-aprendizaje-automático`
  Compara una versión nueva con la estable y ensaya la reversión con criterios definidos.
  - ref: https://argo-rollouts.readthedocs.io/en/stable/getting-started/
## Monitoreo

- Métricas y alertas `clave` `#operaciones-de-aprendizaje-automático`
  Instrumentar inferencia y configurar alertas de latencia, errores y saturación.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/05-monitoring/README.md
- Drift `clave` `#operaciones-de-aprendizaje-automático`
  Distinguir deriva de datos y de concepto para investigar degradación del modelo.
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-6-continual-learning/
  - ejercicio: dtc-mlops-monitoring
  - ejercicio: deep-ml-75
  - ejercicio: deep-ml-277
- Respuesta y reentrenamiento `clave` `#operaciones-de-aprendizaje-automático`
  Separa incidentes de servicio y deriva, y valida un reentrenamiento antes de promoverlo.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/05-monitoring/README.md

## Proyecto

- Del notebook a producción `clave`
  Publicar una API reproducible con datos versionados, registro experimental, pruebas y CI.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/06-best-practices/README.md
  - ref: https://madewithml.com/
  - ref: https://mlflow.org/docs/latest/ml/tracking/quickstart/
- Plataforma completa `clave`
  Orquestar entrenamiento y serving, vigilar deriva y latencia y demostrar una reversión controlada.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/04-deployment/README.md
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/05-monitoring/README.md
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/07-project/README.md

## A postularse

- Entrevistas `opcional`
  Explica cómo promueves, observas y reviertes un modelo con objetivos medibles de servicio.
  - linkedin: MLOps Engineer
  - ensayo: **Presentación.** En cinco minutos, muestra el recorrido de un modelo desde el registro hasta producción. Señala tu contribución, una comprobación automatizada y una señal que determina si se promueve.
  - ensayo: **Caso técnico.** Diseña un despliegue gradual para un servicio de predicción con presupuesto de latencia. Define qué observas, quién recibe las alertas y cómo se vuelve a la versión estable.
  - ensayo: **Repregunta.** El p95 sube y llegan alertas de deriva. Explica cómo separarías una incidencia del servicio de una caída de calidad y qué condición haría necesario revertir.
  - ref: https://huyenchip.com/ml-interviews-book/
  - [System Design Primer — Donne Martin](https://github.com/donnemartin/system-design-primer) `Repo` - `Inglés`
