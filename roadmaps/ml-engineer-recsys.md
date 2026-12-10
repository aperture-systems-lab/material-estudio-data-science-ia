# ML Engineer (Recomendación)
<!-- color: #5fb0ff -->
<!-- robot: audifonos | estante -->
<!-- recursos: seleccionados -->

Construye los sistemas que deciden qué ve cada usuario

> basado en vacantes de Senior ML Engineer (Recommender Systems) remotas para LATAM

## Programación

- Python `clave` `#programación`
  código para producción
  - ref: https://programming-25.mooc.fi/part-7/
  - ref: https://docs.python.org/es/3/tutorial/
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-3-troubleshooting-and-testing/

- SQL `clave` `#bases-de-datos`
  tablas de interacciones
  - ref: https://cs50.harvard.edu/sql/weeks/0/
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ref: https://www.thoughtspot.com/sql-tutorial/sql-window-functions

- Álgebra lineal `clave` `#matemáticas-y-estadística`
  producto punto y factorización
  - ref: https://d2l.ai/chapter_preliminaries/linear-algebra.html
  - ref: https://mml-book.github.io/
  - ref: https://developers.google.com/machine-learning/recommendation/collaborative/matrix

## Recomendación

- El problema `clave` `#sistemas-de-recomendación`
  feedback y arranque en frío
  - ref: https://developers.google.com/machine-learning/recommendation/overview/types
  - ref: https://developers.google.com/machine-learning/recommendation/collaborative/basics
  - ref: https://developers.google.com/machine-learning/recommendation

- Por contenido `clave` `#sistemas-de-recomendación`
  ítems parecidos
  - ref: https://developers.google.com/machine-learning/recommendation/content-based/basics
  - ref: https://developers.google.com/machine-learning/recommendation/overview/types

- Datos de interacción y referencia `clave` `#sistemas-de-recomendación`
  define señales implícitas, horizonte temporal y una referencia de popularidad por segmento
  Distingue calificaciones explícitas de clics o compras. Cuenta popularidad solo con información disponible hasta el corte y evalúa por segmentos.
  - ref: https://arxiv.org/abs/2005.13829
  - ref: https://developers.google.com/machine-learning/recommendation/overview/types
  - ref: https://grouplens.org/datasets/movielens/100k/

## Filtrado colaborativo

- Filtrado colaborativo `clave` `#sistemas-de-recomendación`
  usuarios parecidos y ALS
  Compara vecinos y factores latentes. En ALS distingue el peso de confianza de la preferencia implícita.
  - ref: https://developers.google.com/machine-learning/recommendation/collaborative/basics
  - ref: https://d2l.ai/chapter_recommender-systems/mf.html
  - ref: https://github.com/recommenders-team/recommenders/blob/main/examples/00_quick_start/als_movielens.ipynb

- Factorización y vecinos `clave` `#sistemas-de-recomendación`
  compara vecinos y factores latentes con la misma partición de interacciones
  - ref: https://developers.google.com/machine-learning/recommendation/collaborative/matrix
  - ref: https://d2l.ai/chapter_recommender-systems/mf.html
  - ref: https://github.com/recommenders-team/recommenders/blob/main/examples/00_quick_start/als_movielens.ipynb

- Arranque en frío `clave` `#sistemas-de-recomendación`
  usa perfiles, atributos o reglas de respaldo para usuarios e ítems con poca historia
  - ref: https://eugeneyan.com/writing/patterns-for-personalization/
  - ref: https://developers.google.com/machine-learning/recommendation/overview/types
  - ref: https://developers.google.com/machine-learning/recommendation/content-based/basics

## Redes neuronales

- PyTorch `clave` `#redes-neuronales`
  el estándar para redes
  - ref: https://www.learnpytorch.io/01_pytorch_workflow/
  - ref: https://d2l.ai/chapter_multilayer-perceptrons/backprop.html
  - ref: https://d2l.ai/chapter_linear-regression/weight-decay.html
  - ref: https://www.tensorflow.org/tutorials/customization/custom_training_walkthrough?hl=es-419
  - ref: https://github.com/eslopezag/estud-ia-labs

- Two-Tower `clave` `#sistemas-de-recomendación`
  una torre por usuario y otra por ítem
  - ref: https://keras.io/keras_rs/examples/basic_retrieval/
  - ref: https://www.tensorflow.org/recommenders/examples/basic_retrieval
  - ref: https://research.google/pubs/deep-neural-networks-for-youtube-recommendations/

- Negativos y objetivos `clave` `#sistemas-de-recomendación`
  muestrea negativos y distingue objetivos de recuperación de los objetivos de ranking
  Contrasta muestreo dentro del lote y pares de BPR. En feedback implícito, trata un ítem sin señal como no observado.
  - ref: https://arxiv.org/abs/1205.2618
  - ref: https://keras.io/keras_rs/examples/basic_retrieval/
  - ref: https://d2l.ai/chapter_recommender-systems/neumf.html

## Recuperación

- Candidatos y ranking `clave` `#sistemas-de-recomendación`
  rápido primero, preciso después
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/retrieval
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/scoring
  - ref: https://eugeneyan.com/writing/system-design-for-discovery/

- Búsqueda vectorial `clave`
  vecinos aproximados con Faiss
  - ref: https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index
  - ref: https://github.com/facebookresearch/faiss/wiki/Indexing-1M-vectors

- Cobertura y latencia `clave` `#sistemas-de-recomendación`
  mide Recall@K y latencia de recuperación al variar el índice y el tamaño del conjunto candidato
  - ref: https://github.com/facebookresearch/faiss/wiki/Indexing-1M-vectors
  - ref: https://keras.io/keras_rs/examples/basic_retrieval/
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/retrieval

## Ordenación

- Ranking `clave`
  ordenar con más señales
  - ref: https://www.tensorflow.org/recommenders/examples/basic_ranking
  - ref: https://www.tensorflow.org/recommenders/examples/listwise_ranking
  - ref: https://arxiv.org/abs/2008.13535

- Rasgos y objetivos de ranking `clave` `#sistemas-de-recomendación`
  construye señales de usuario, ítem y contexto, y distingue enfoques puntuales, por pares y por listas
  - ref: https://www.tensorflow.org/recommenders/examples/context_features
  - ref: https://www.tensorflow.org/recommenders/examples/listwise_ranking
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/scoring

- Reordenación y diversidad `clave` `#sistemas-de-recomendación`
  aplica restricciones de disponibilidad, diversidad y cobertura y mide su impacto
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/re-ranking
  - ref: https://eugeneyan.com/writing/patterns-for-personalization/

## Evaluación

- Métricas offline `clave` `#sistemas-de-recomendación`
  Recall@K y NDCG con split temporal
  Calcula Precision@K, Recall@K, MAP y NDCG sobre la misma lista y documenta el tratamiento de usuarios sin relevantes y de relevancias graduadas.
  - ref: https://recommenders-team.github.io/recommenders/evaluation.html
  - ref: https://www.dc.fi.udc.es/~parapar/files/pubs/valcarce_et_al_evaluating_metrics_recsys_irj_2020.pdf
  - ref: https://www.evidentlyai.com/ranking-metrics/ndcg-metric

- A/B testing `clave` `#matemáticas-y-estadística`
  la prueba de verdad
  - ref: https://www.exp-platform.com/Documents/GuideControlledExperiments.pdf
  - ref: https://inferentialthinking.com/chapters/12/1/ab-testing/index.html
  - ref: https://experimentguide.com/

- Sesgo de exposición y partición `clave` `#evaluación-y-despliegue-de-modelos`
  valida con cortes temporales y distingue ausencia de interacción de evidencia negativa
  Establece una cronología global, verifica qué ítems estaban disponibles y registra qué usuarios tuvieron oportunidad de verlos.
  - ref: https://proceedings.mlr.press/v48/schnabel16.html
  - ref: https://arxiv.org/abs/2010.11060
  - ref: https://recommenders-team.github.io/recommenders/datasets.html

- Métricas de producto `clave` `#sistemas-de-recomendación`
  mide retención, diversidad y cobertura además de clics, con métricas de protección predefinidas
  Distingue la métrica de éxito del negocio de las métricas de protección, como diversidad, cobertura y latencia por segmento.
  - ref: https://www.exp-platform.com/Documents/GuideControlledExperiments.pdf
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/re-ranking
  - ref: https://eugeneyan.com/writing/patterns-for-personalization/

## Despliegue

- Serving `clave` `#evaluación-y-despliegue-de-modelos`
  responder en milisegundos
  - ref: https://www.tensorflow.org/recommenders/examples/efficient_serving
  - ref: https://www.tensorflow.org/tfx/serving/architecture
  - ref: https://eugeneyan.com/writing/system-design-for-discovery/

- Actualización y respaldo `clave` `#evaluación-y-despliegue-de-modelos`
  actualiza modelos e índices con versiones coherentes y activa una lista de respaldo ante fallos
  Prueba un cambio de versión de modelo e índice, la reversión y un respaldo por popularidad calculado con los datos disponibles.
  - ref: https://eugeneyan.com/writing/patterns-for-personalization/
  - ref: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/deployment.html
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-5-deployment/

- Monitoreo del sistema `clave` `#operaciones-de-aprendizaje-automático`
  vigila latencia, frescura y cobertura por segmento para detectar degradaciones
  Registra aciertos del respaldo, frescura del índice y latencia p95, junto con cobertura por segmento y alertas.
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-6-continual-learning/
  - ref: https://prometheus.io/docs/introduction/first_steps/
  - ref: https://learn.microsoft.com/es-es/azure/architecture/ai-ml/guide/machine-learning-operations-v2

## Proyecto

- Recomendador base con MovieLens `clave` `#sistemas-de-recomendación`
  Inicial. Compara popularidad, contenido y filtrado colaborativo con partición temporal y métricas top-K.
  - ref: https://grouplens.org/datasets/movielens/100k/
  - ref: https://arxiv.org/abs/2005.13829
  - ref: https://d2l.ai/chapter_recommender-systems/mf.html
  - ref: https://github.com/recommenders-team/recommenders/blob/main/examples/00_quick_start/als_movielens.ipynb

- Recomendador de dos etapas `clave`
  Integrador. Implementa recuperación y ranking, mide calidad y latencia por separado y entrega una API y un plan de experimento.
  - ref: https://keras.io/keras_rs/examples/multi_task/
  - ref: https://www.tensorflow.org/recommenders/examples/basic_ranking
  - ref: https://www.tensorflow.org/recommenders/examples/efficient_serving
  - ref: https://grouplens.org/datasets/movielens/100k/

## A postularse

- Entrevistas `opcional`
  diseño de sistemas de ML
  - [Machine Learning Interviews — Chip Huyen](https://huyenchip.com/ml-interviews-book/) `Libro` - `Inglés`
  - [Machine Learning Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqYX7O5cjHeWHzH2jzQqWg5) `Video` - `Inglés`
