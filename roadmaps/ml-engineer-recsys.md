# ML Engineer (Recomendación)
<!-- color: #5fb0ff -->
<!-- robot: audifonos | estante -->
<!-- recursos: seleccionados -->

Construye los sistemas que deciden qué ve cada usuario

> basado en vacantes de Senior ML Engineer (Recommender Systems) remotas para LATAM

## Programación

- Python `clave` `#programación`
  Implementar código Python modular y probado para procesar interacciones y entrenar recomendadores.
  - ref: https://programming-25.mooc.fi/part-7/
  - ref: https://programming-25.mooc.fi/

- SQL `clave` `#bases-de-datos`
  Consultar y agregar interacciones entre usuarios e ítems para preparar datos de recomendación.
  - ref: https://cs50.harvard.edu/sql/weeks/0/
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ref: https://www.thoughtspot.com/sql-tutorial/sql-window-functions
  - ejercicio: datalemur-sql-histogram-tweets
  - ejercicio: datalemur-sql-page-with-no-likes

- Álgebra lineal `clave` `#matemáticas-y-estadística`
  Usar productos punto y factorización para modelar afinidades entre usuarios e ítems.
  - ref: https://d2l.ai/chapter_preliminaries/linear-algebra.html
  - ref: https://mml-book.github.io/
  - ref: https://developers.google.com/machine-learning/recommendation/collaborative/matrix
  - ejercicio: deep-ml-1
  - ejercicio: deep-ml-9
  - ejercicio: deep-ml-28

## Recomendación

- El problema `clave` `#sistemas-de-recomendación`
  Definir qué recomendar y qué señales utilizar ante interacciones escasas o inexistentes.
  - ref: https://developers.google.com/machine-learning/recommendation/overview/types
  - ref: https://developers.google.com/machine-learning/recommendation/collaborative/basics

- Por contenido `clave` `#sistemas-de-recomendación`
  Recomendar ítems similares mediante la comparación de sus atributos.
  - ref: https://developers.google.com/machine-learning/recommendation/content-based/basics
  - ejercicio: deep-ml-2159
  - ejercicio: deep-ml-60

- Datos de interacción y referencia `clave` `#sistemas-de-recomendación`
  Preparar señales explícitas e implícitas y calcular una referencia de popularidad por segmento.
  - ref: https://arxiv.org/abs/2005.13829
  - ref: https://developers.google.com/machine-learning/recommendation/overview/types
  - ref: https://grouplens.org/datasets/movielens/100k/

## Filtrado colaborativo

- Filtrado colaborativo `clave` `#sistemas-de-recomendación`
  Aprovechar interacciones entre usuarios e ítems para recomendar mediante vecinos o factorización.
  - ref: https://developers.google.com/machine-learning/recommendation/collaborative/basics
  - ref: https://d2l.ai/chapter_recommender-systems/mf.html
  - ref: https://github.com/recommenders-team/recommenders/blob/main/examples/00_quick_start/als_movielens.ipynb
  - ref: https://github.com/recommenders-team/recommenders/blob/main/examples/02_model_collaborative_filtering/sar_deep_dive.ipynb
  - ejercicio: deep-ml-1896

- Factorización y vecinos `clave` `#sistemas-de-recomendación`
  compara vecinos y factores latentes con la misma partición de interacciones
  - ref: https://developers.google.com/machine-learning/recommendation/collaborative/matrix
  - ref: https://d2l.ai/chapter_recommender-systems/mf.html
  - ref: https://github.com/recommenders-team/recommenders/blob/main/examples/00_quick_start/als_movielens.ipynb
  - ref: https://github.com/recommenders-team/recommenders/blob/main/examples/02_model_collaborative_filtering/sar_deep_dive.ipynb
  - ejercicio: deep-ml-1895
  - ejercicio: deep-ml-1896

- Arranque en frío `clave` `#sistemas-de-recomendación`
  usa perfiles, atributos o reglas de respaldo para usuarios e ítems con poca historia
  - ref: https://eugeneyan.com/writing/patterns-for-personalization/
  - ref: https://developers.google.com/machine-learning/recommendation/overview/types
  - ref: https://developers.google.com/machine-learning/recommendation/content-based/basics

## Redes neuronales

- PyTorch `clave` `#redes-neuronales`
  Entrenar recomendadores neuronales con tensores, gradientes y regularización en PyTorch.
  - ref: https://www.learnpytorch.io/01_pytorch_workflow/
  - ref: https://d2l.ai/chapter_multilayer-perceptrons/backprop.html
  - ref: https://d2l.ai/chapter_linear-regression/weight-decay.html
  - ref: https://github.com/eslopezag/estud-ia-labs
  - ejercicio: deep-ml-1220

- Two-Tower `clave` `#sistemas-de-recomendación`
  Aprender representaciones separadas de usuarios e ítems para recuperar candidatos por similitud.
  - ref: https://keras.io/keras_rs/examples/basic_retrieval/
  - ref: https://www.tensorflow.org/recommenders/examples/basic_retrieval
  - ref: https://research.google/pubs/deep-neural-networks-for-youtube-recommendations/

- Negativos y objetivos `clave` `#sistemas-de-recomendación`
  Muestrear ejemplos negativos y distinguir objetivos de recuperación y ordenación.
  - ref: https://arxiv.org/abs/1205.2618
  - ref: https://keras.io/keras_rs/examples/basic_retrieval/
  - ref: https://d2l.ai/chapter_recommender-systems/neumf.html

## Recuperación

- Candidatos y ranking `clave` `#sistemas-de-recomendación`
  Recuperar candidatos con baja latencia y priorizarlos con un modelo de ranking.
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/retrieval
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/scoring
  - ref: https://eugeneyan.com/writing/system-design-for-discovery/
  - ejercicio: deep-ml-2159
  - ejercicio: deep-ml-1408

- Búsqueda vectorial `clave`
  Usar Faiss para recuperar vecinos aproximados y controlar el costo de búsqueda.
  - ref: https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index
  - ref: https://github.com/facebookresearch/faiss/wiki/Indexing-1M-vectors
  - ejercicio: deep-ml-2159
  - ejercicio: deep-ml-1583

- Cobertura y latencia `clave` `#sistemas-de-recomendación`
  mide Recall@K y latencia de recuperación al variar el índice y el tamaño del conjunto candidato
  - ref: https://github.com/facebookresearch/faiss/wiki/Indexing-1M-vectors
  - ref: https://keras.io/keras_rs/examples/basic_retrieval/
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/retrieval

## Ordenación

- Ranking `clave`
  Ordenar candidatos por relevancia combinando señales de usuario, ítem y contexto.
  - ref: https://www.tensorflow.org/recommenders/examples/basic_ranking
  - ref: https://www.tensorflow.org/recommenders/examples/listwise_ranking
  - ref: https://arxiv.org/abs/2008.13535

- Rasgos y objetivos de ranking `clave` `#sistemas-de-recomendación`
  Construir rasgos de contexto y elegir objetivos de ranking puntuales, por pares o por listas.
  - ref: https://www.tensorflow.org/recommenders/examples/context_features
  - ref: https://www.tensorflow.org/recommenders/examples/listwise_ranking
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/scoring

- Reordenación y diversidad `clave` `#sistemas-de-recomendación`
  aplica restricciones de disponibilidad, diversidad y cobertura y mide su impacto
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/re-ranking
  - ref: https://eugeneyan.com/writing/patterns-for-personalization/

## Evaluación

- Métricas offline `clave` `#sistemas-de-recomendación`
  Evaluar rankings con Precision@K, Recall@K, MAP y NDCG sobre una partición temporal.
  - ref: https://recommenders-team.github.io/recommenders/evaluation.html
  - ref: https://www.dc.fi.udc.es/~parapar/files/pubs/valcarce_et_al_evaluating_metrics_recsys_irj_2020.pdf
  - ref: https://www.evidentlyai.com/ranking-metrics/ndcg-metric
  - ejercicio: deep-ml-2191
  - ejercicio: deep-ml-1408

- A/B testing `clave` `#matemáticas-y-estadística`
  Medir el impacto de distintos recomendadores con experimentos controlados.
  - ref: https://inferentialthinking.com/chapters/12/1/ab-testing/index.html
  - ref: https://experimentguide.com/
  - ref: https://www.exp-platform.com/Documents/GuideControlledExperiments.pdf

- Sesgo de exposición y partición `clave` `#evaluación-y-despliegue-de-modelos`
  Distinguir sesgo de exposición y separar interacciones en el tiempo.
  - ref: https://proceedings.mlr.press/v48/schnabel16.html
  - ref: https://arxiv.org/abs/2010.11060
  - ref: https://recommenders-team.github.io/recommenders/datasets.html

- Métricas de producto `clave` `#sistemas-de-recomendación`
  Medir clics, retención, diversidad y cobertura con métricas de protección por segmento.
  - ref: https://www.exp-platform.com/Documents/GuideControlledExperiments.pdf
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/re-ranking
  - ref: https://eugeneyan.com/writing/patterns-for-personalization/

## Despliegue

- Serving `clave` `#evaluación-y-despliegue-de-modelos`
  Servir recomendaciones con baja latencia sin perder la calidad del ranking.
  - ref: https://www.tensorflow.org/recommenders/examples/efficient_serving
  - ref: https://www.tensorflow.org/tfx/serving/architecture
  - ref: https://eugeneyan.com/writing/system-design-for-discovery/

- Actualización y respaldo `clave` `#evaluación-y-despliegue-de-modelos`
  Actualizar modelos e índices de forma coordinada y activar recomendaciones de respaldo ante fallos.
  - ref: https://eugeneyan.com/writing/patterns-for-personalization/
  - ref: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/deployment.html
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-5-deployment/

- Monitoreo del sistema `clave` `#operaciones-de-aprendizaje-automático`
  Vigilar latencia, frescura del índice, cobertura y uso del respaldo para detectar degradaciones.
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-6-continual-learning/
  - ref: https://prometheus.io/docs/introduction/first_steps/
  - ref: https://learn.microsoft.com/es-es/azure/architecture/ai-ml/guide/machine-learning-operations-v2

## Proyecto

- Recomendador base con MovieLens `clave` `#sistemas-de-recomendación`
  Comparar popularidad, contenido y filtrado colaborativo con cortes temporales y métricas top-K.
  - ref: https://grouplens.org/datasets/movielens/100k/
  - ref: https://arxiv.org/abs/2005.13829
  - ref: https://d2l.ai/chapter_recommender-systems/mf.html
  - ref: https://github.com/recommenders-team/recommenders/blob/main/examples/00_quick_start/als_movielens.ipynb

- Recomendador de dos etapas `clave`
  Publicar una API de recuperación y ranking, medir calidad y latencia y diseñar un experimento.
  - ref: https://keras.io/keras_rs/examples/multi_task/
  - ref: https://www.tensorflow.org/recommenders/examples/basic_ranking
  - ref: https://www.tensorflow.org/recommenders/examples/efficient_serving
  - ref: https://grouplens.org/datasets/movielens/100k/

## A postularse

- Entrevistas `opcional`
  Diseñar recomendadores y explicar compromisos entre cobertura, calidad y latencia.
  - [Machine Learning Interviews — Chip Huyen](https://huyenchip.com/ml-interviews-book/) `Libro` - `Inglés`
  - [Machine Learning Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqYX7O5cjHeWHzH2jzQqWg5) `Video` - `Inglés`
