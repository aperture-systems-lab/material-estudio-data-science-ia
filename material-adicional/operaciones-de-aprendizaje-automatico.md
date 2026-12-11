# Más material de operaciones de aprendizaje automático

- [ML Observability Course — Evidently](https://www.evidentlyai.com/ml-observability-course) `Curso` - `Inglés`

  Curso abierto con lecciones y notebooks para evaluar modelos, observar señales de producción y detectar cambios de distribución.

  - [Evidently: medir cambios en los datos](https://docs.evidentlyai.com/metrics/explainer_drift) `Curso` - `Inglés`

    Explica la comparación con datos de referencia, las pruebas por variable y sus límites para interpretar drift.

- [OpenTelemetry: convenciones de telemetría para IA generativa](https://opentelemetry.io/docs/specs/semconv/gen-ai/) `Sitio` - `Inglés`

  Referencia para instrumentar inferencia sin atarse al proveedor del modelo. Identifica atributos de solicitudes y operaciones y distingue qué contenido se registra. Algunas convenciones siguen en desarrollo.

  - [OpenTelemetry: duración y uso de tokens en inferencia](https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-metrics/) `Sitio` - `Inglés`

    Especifica métricas y unidades para latencia, tiempo hasta el primer fragmento y tokens de entrada y salida. Combina la medición con las tarifas aplicables para estimar costos.

- [Made With ML — Goku Mohandas](https://madewithml.com/) `Curso` - `Inglés`

  Proyecto abierto de aprendizaje automático con lecciones sobre diseño, pruebas, versionado y operaciones. Requiere Python y ejecución de ejemplos en un entorno de desarrollo.

  - [Made With ML: versionado de datos y código](https://madewithml.com/courses/mlops/versioning/) `Curso` - `Inglés`

    Muestra cómo registrar versiones mediante Git y conectar los datos con el código y los artefactos de un experimento.

  - [Made With ML: pruebas de código, datos y modelos](https://madewithml.com/courses/mlops/testing/) `Curso` - `Inglés`

    Integra pruebas unitarias, validación de datos y evaluación del modelo con casos ejecutables.

  - [Made With ML: automatizar integración y entrega](https://madewithml.com/courses/mlops/cicd/) `Curso` - `Inglés`

    Configura verificaciones entre empaquetado y promoción. Las integraciones remotas pueden requerir cuenta o clúster.

- [MLOps Zoomcamp — DataTalks.Club](https://github.com/DataTalksClub/mlops-zoomcamp) `Curso` - `Inglés`

  Curso abierto que integra seguimiento, orquestación, despliegue, monitoreo y proyecto final. Respeta el entorno de cada módulo. Algunas prácticas opcionales requieren nube.

  - [MLOps Zoomcamp: seguimiento, artefactos y registro con MLflow](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/02-experiment-tracking/README.md) `Curso` - `Inglés`

    Registra experimentos, métricas, artefactos y versiones con SQLite. El itinerario remoto puede tener costo. Consulta la API de alias vigente para evitar mezclar ejemplos de distintas versiones.

  - [MLOps Zoomcamp: entrenamiento parametrizado y orquestación](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/03-orchestration/README.md) `Curso` - `Inglés`

    Convierte un notebook en un script y organiza ejecución programada y registro de resultados. Algunos ejemplos fijan MLflow 2.12.1. Usa la misma versión en cliente y servidor.

  - [MLOps Zoomcamp: inferencia en línea y por lotes](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/04-deployment/README.md) `Curso` - `Inglés`

    Construye un servicio con Flask y Docker y compara su operación con inferencia batch. El laboratorio de streaming con Kinesis y Lambda requiere AWS y puede generar cargos.

  - [MLOps Zoomcamp: monitoreo y diagnóstico local](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/05-monitoring/README.md) `Curso` - `Inglés`

    Mide calidad y deriva con Evidently, guarda series en PostgreSQL y construye un tablero en Grafana. El entorno local usa Docker Compose y las versiones fijadas en el módulo.

  - [MLOps Zoomcamp: pruebas e integración continua](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/06-best-practices/README.md) `Curso` - `Inglés`

    Automatiza pruebas unitarias e integradas. Conserva las dependencias del módulo y distingue los ejemplos locales de las integraciones con AWS.

  - [MLOps Zoomcamp: proyecto reproducible del ciclo de vida](https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/07-project/README.md) `Curso` - `Inglés`

    Entrega entrenamiento, seguimiento, inferencia y monitoreo. En esta ruta, ensaya una reversión y comprueba la versión recuperada con la misma entrada y métrica de control.

- [Grafana: práctica de métricas, logs y tableros](https://grafana.com/tutorials/grafana-fundamentals/) `Sitio` - `Inglés`

  Laboratorio local con Docker Compose y fuentes como Prometheus. Permite explorar series y construir un tablero antes de instrumentar inferencia.

- [Documentación actual de Evidently](https://docs.evidentlyai.com/introduction) `Sitio` - `Inglés`

  Guías de informes para distribuciones y desempeño. Usa el entorno fijado por Zoomcamp al reproducir su laboratorio antiguo y consulta esta documentación para modernizarlo.

  - [Evidently: deriva de datos con DataDriftPreset](https://docs.evidentlyai.com/metrics/preset_data_drift) `Sitio` - `Inglés`

    Compara datos recientes con una referencia e identifica las variables que explican la alerta.

  - [Evidently: supervisar clasificación con etiquetas observadas](https://docs.evidentlyai.com/metrics/preset_classification) `Sitio` - `Inglés`

    Compara métricas con etiquetas reales y registra la ventana temporal. Complementa la detección de deriva para investigar degradaciones del modelo.

- [Introducción a DVC](https://doc.dvc.org/start) `Sitio` - `Inglés`

  Tutorial abierto de versionado y restauración de datos y modelos con Git y almacenamiento DVC. Incluye una práctica de pipelines declarativos.

  - [DVC: declarar y repetir un pipeline de entrenamiento](https://doc.dvc.org/start/data-pipelines) `Sitio` - `Inglés`

    Define etapas, dependencias, parámetros y salidas. Observa cuándo se ejecuta cada etapa tras actualizar datos o código.

- [Supervisión de modelos — Azure Machine Learning](https://learn.microsoft.com/es-es/azure/machine-learning/concept-model-monitoring) `Sitio` - `Español`

  Explica señales de calidad, rendimiento y deriva. Consultar la guía es gratuito.

- [Desplegar, versionar y revertir modelos — AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/deployment.html) `Sitio` - `Inglés`

  Explica la trazabilidad de artefactos, criterios de despliegue y reversión aplicables a un servicio con modelos e índices.

- [Full Stack Deep Learning (2022) — Full Stack Deep Learning](https://fullstackdeeplearning.com/course/2022/) `Curso` - `Inglés`

  Curso con clases, materiales y laboratorios públicos sobre pruebas, despliegue y aprendizaje continuo de modelos.

  - [FSDL: diagnóstico y pruebas de modelos](https://fullstackdeeplearning.com/course/2022/lecture-3-troubleshooting-and-testing/) `Curso` - `Inglés`

    Desarrolla estrategias para aislar fallos en datos, código y entrenamiento y convertirlos en pruebas.

  - [FSDL: despliegue de modelos de ML](https://fullstackdeeplearning.com/course/2022/lecture-5-deployment/) `Curso` - `Inglés`

    Compara opciones de inferencia, restricciones de servicio y estrategias de despliegue con ejemplos.

  - [FSDL: monitorización y aprendizaje continuo](https://fullstackdeeplearning.com/course/2022/lecture-6-continual-learning/) `Curso` - `Inglés`

    Define métricas en producción, distingue cambios de distribución y organiza decisiones de reentrenamiento.

- [Argo Rollouts: canary, promoción y reversión en Kubernetes](https://argo-rollouts.readthedocs.io/en/stable/getting-started/) `Sitio` - `Inglés`

  Ensayo en un clúster de prueba para cambiar pesos, pausar la promoción y volver a la versión estable. Requiere el controlador y su CLI.

- [Arquitectura de MLOps — Azure Architecture Center](https://learn.microsoft.com/es-es/azure/architecture/ai-ml/guide/machine-learning-operations-v2) `Sitio` - `Español`

  Arquitectura de referencia para separar desarrollo, entrenamiento, promoción y operación de modelos.

- [MLOps for Data Scientists](https://github.com/Future-Proof-DS/mlops-for-data-scientists) `Repo` - `Inglés`

  Minicurso gratuito para aplicar herramientas de MLOps a proyectos de ciencia de datos con demostraciones y notebooks.

- [Inferencia administrada con Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html) `Sitio` - `Inglés`

  Guía para elegir un endpoint en línea, asíncrono o sin servidor, o una transformación por lotes. Ejecutar los ejemplos requiere cuenta, permisos y presupuesto de AWS. MLflow y el módulo de despliegue de Zoomcamp ofrecen prácticas de servicio local.
