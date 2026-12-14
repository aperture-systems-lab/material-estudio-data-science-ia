# Más material de sistemas de recomendación

- [Evidently — NDCG y métricas de ranking](https://www.evidentlyai.com/ranking-metrics/ndcg-metric) `Sitio` - `Inglés`

  Explica DCG y NDCG con relevancia graduada, normalización y un ejemplo de cálculo.

- [TensorFlow Recommenders — tutoriales — Proyecto TensorFlow Recommenders](https://www.tensorflow.org/recommenders) `Sitio` - `Inglés` - `Español`

  Notebooks sobre recuperación, ranking y serving. Registra las versiones de TensorFlow, Keras y dependencias del ejemplo al crear el entorno.

  - [TensorFlow Recommenders — Inicio rápido](https://www.tensorflow.org/recommenders/examples/quickstart?hl=es-419) `Sitio` - `Español`

    Cuaderno público en español con código en Python para entrenar un recomendador de películas.

  - [Recuperación de candidatos con TensorFlow Recommenders](https://www.tensorflow.org/recommenders/examples/basic_retrieval) `Sitio` - `Inglés`

    Ejercicio práctico que aprende representaciones de usuarios e ítems y evalúa la recuperación.

  - [TensorFlow Recommenders: señales de contexto](https://www.tensorflow.org/recommenders/examples/context_features) `Sitio` - `Inglés`

    Añade contexto temporal y características de usuario o ítem, y compara el efecto en un recomendador.

  - [TensorFlow Recommenders: ranking de películas](https://www.tensorflow.org/recommenders/examples/basic_ranking) `Sitio` - `Inglés`

    Construye un predictor de afinidad para ordenar películas y evalúa el objetivo supervisado.

  - [TensorFlow Recommenders: ranking por listas](https://www.tensorflow.org/recommenders/examples/listwise_ranking) `Sitio` - `Inglés`

    Compara funciones de pérdida puntuales, por pares y por listas y mide calidad con NDCG.

  - [TensorFlow Recommenders: recuperación eficiente con ScaNN](https://www.tensorflow.org/recommenders/examples/efficient_serving) `Sitio` - `Inglés`

    Compara recuperación exhaustiva y aproximada y exporta un índice dentro de un modelo servible.

- [Recommenders — notebooks y evaluación — Recommenders Team](https://github.com/recommenders-team/recommenders) `Repo` - `Inglés`

  Repositorio de referencia con notebooks de recomendación y funciones de partición y métricas. La práctica ALS requiere un entorno Spark compatible.

  - [Recommenders: ALS en MovieLens](https://github.com/recommenders-team/recommenders/blob/main/examples/00_quick_start/als_movielens.ipynb) `Sitio` - `Inglés`

    Prepara interacciones, entrena ALS con Spark y evalúa el ranking sobre datos reservados.

  - [Recommenders: particiones de interacciones](https://recommenders-team.github.io/recommenders/datasets.html) `Sitio` - `Inglés`

    Describe estrategias aleatorias, estratificadas y cronológicas con sus parámetros.

  - [Métricas de recomendación — Recommenders](https://recommenders-team.github.io/recommenders/evaluation.html) `Sitio` - `Inglés`

    Referencia abierta de métricas de ranking y predicción, con funciones Python para medir precisión, cobertura y diversidad.

  - [Recommenders: vecinos de ítems con SAR](https://github.com/recommenders-team/recommenders/blob/main/examples/02_model_collaborative_filtering/sar_deep_dive.ipynb) `Sitio` - `Inglés`

    Notebook que construye similitudes entre ítems a partir de coocurrencias y compara Jaccard y lift. Descompone las puntuaciones con un ejemplo ejecutable de recomendación por vecinos.

- [KerasRS — ejemplos de recomendación — Proyecto Keras](https://keras.io/keras_rs/) `Sitio` - `Inglés`

  Colección de prácticas con Keras 3 para recuperación y ordenación. Permite comparar un modelo de dos torres y un objetivo conjunto de recuperación y ranking.

  - [KerasRS: recuperación de candidatos con dos torres](https://keras.io/keras_rs/examples/basic_retrieval/) `Sitio` - `Inglés`

    Construye representaciones de usuario e ítem, aprende por recuperación y verifica cómo se generan candidatos.

  - [KerasRS: recuperación y ranking multitarea](https://keras.io/keras_rs/examples/multi_task/) `Sitio` - `Inglés`

    Combina objetivos y salidas de recuperación y ranking, y compara señales de ambas etapas.

- [Patrones de personalización en recomendación y búsqueda — Eugene Yan](https://eugeneyan.com/writing/patterns-for-personalization/) `Sitio` - `Inglés`

  Reúne casos de candidatos, señales, ordenación y despliegue. Examina el paso de heurísticas a modelos y sus compromisos de producción.

- [Faiss — índices y benchmarks — Proyecto Faiss, Meta](https://github.com/facebookresearch/faiss/wiki) `Sitio` - `Inglés`

  Wiki técnica para elegir un índice vectorial y medir tiempo, memoria y pérdida de recall sobre un conjunto de referencia.

  - [Faiss: elegir un índice vectorial](https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index) `Sitio` - `Inglés`

    Contrasta índices exactos y aproximados según tamaño, memoria, costo y precisión.

  - [Faiss: benchmark de un millón de vectores](https://github.com/facebookresearch/faiss/wiki/Indexing-1M-vectors) `Sitio` - `Inglés`

    Compara tiempos y recall de índices aproximados frente a una búsqueda de referencia.

- [Bayesian Personalized Ranking con feedback implícito — Steffen Rendle y colaboradores](https://arxiv.org/abs/1205.2618) `Paper` - `Inglés`

  Deriva un objetivo por pares con tríos usuario, ítem observado e ítem no observado, y muestra su optimización.

- [Comparación de métricas de recomendación Top-N — Daniel Valcarce y colaboradores](https://www.dc.fi.udc.es/~parapar/files/pubs/valcarce_et_al_evaluating_metrics_recsys_irj_2020.pdf) `Paper` - `Inglés`

  Compara medidas como Precision, Recall, MAP y NDCG y explica cómo cambian las conclusiones según el corte y la métrica.

- [Recommendations as Treatments: sesgo de exposición — Tobias Schnabel y colaboradores](https://proceedings.mlr.press/v48/schnabel16.html) `Paper` - `Inglés`

  Formula el sesgo de selección de interacciones y desarrolla estimadores por propensión para evaluar con observaciones incompletas.

- [Deep Neural Networks for YouTube Recommendations](https://research.google/pubs/deep-neural-networks-for-youtube-recommendations/) `Paper` - `Inglés`

  Paper de generación de candidatos y ranking de YouTube. Presenta objetivos por etapa y evaluación online.

- [System Design for Recommendations and Search — Eugene Yan](https://eugeneyan.com/writing/system-design-for-discovery/) `Sitio` - `Inglés`

  Casos y diagramas de recuperación, ordenación y serving. Sirve para discutir latencia y calidad.

- [DCN V2](https://arxiv.org/abs/2008.13535) `Paper` - `Inglés`

  Formula capas cruzadas para capturar interacciones de rasgos y muestra su evaluación en ranking de gran escala.
