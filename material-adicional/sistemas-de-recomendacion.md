# Más material de sistemas de recomendación

- [TensorFlow Recommenders — tutoriales — Proyecto TensorFlow Recommenders](https://www.tensorflow.org/recommenders) `Sitio` - `Inglés` - `Español`

  Notebooks sobre recuperación, ranking y serving. Registra las versiones de TensorFlow, Keras y dependencias del ejemplo al crear el entorno.

  - [TensorFlow Recommenders: ranking de películas](https://www.tensorflow.org/recommenders/examples/basic_ranking) `Sitio` - `Inglés`

    Construye un predictor de afinidad para ordenar películas y evalúa el objetivo supervisado.

  - [TensorFlow Recommenders: recuperación eficiente con ScaNN](https://www.tensorflow.org/recommenders/examples/efficient_serving) `Sitio` - `Inglés`

    Compara recuperación exhaustiva y aproximada y exporta un índice dentro de un modelo servible.

- [Recommenders — notebooks y evaluación — Recommenders Team](https://github.com/recommenders-team/recommenders) `Repo` - `Inglés`

  Repositorio de referencia con notebooks de recomendación y funciones de partición y métricas. La práctica ALS requiere un entorno Spark compatible.

  - [Recommenders: ALS en MovieLens](https://github.com/recommenders-team/recommenders/blob/main/examples/00_quick_start/als_movielens.ipynb) `Sitio` - `Inglés`

    Prepara interacciones, entrena ALS con Spark y evalúa el ranking sobre datos reservados.

  - [Métricas de recomendación — Recommenders](https://recommenders-team.github.io/recommenders/evaluation.html) `Sitio` - `Inglés`

    Referencia abierta de métricas de ranking y predicción, con funciones Python para medir precisión, cobertura y diversidad.

- [KerasRS — ejemplos de recomendación — Proyecto Keras](https://keras.io/keras_rs/) `Sitio` - `Inglés`

  Colección de prácticas con Keras 3 para recuperación y ordenación. Permite comparar un modelo de dos torres y un objetivo conjunto de recuperación y ranking.

  - [KerasRS: recuperación de candidatos con dos torres](https://keras.io/keras_rs/examples/basic_retrieval/) `Sitio` - `Inglés`

    Construye representaciones de usuario e ítem, aprende por recuperación y verifica cómo se generan candidatos.

  - [KerasRS: recuperación y ranking multitarea](https://keras.io/keras_rs/examples/multi_task/) `Sitio` - `Inglés`

    Combina objetivos y salidas de recuperación y ranking, y compara señales de ambas etapas.

- [Faiss — índices y benchmarks — Proyecto Faiss, Meta](https://github.com/facebookresearch/faiss/wiki) `Sitio` - `Inglés`

  Wiki técnica para elegir un índice vectorial y medir tiempo, memoria y pérdida de recall sobre un conjunto de referencia.

  - [Faiss: benchmark de un millón de vectores](https://github.com/facebookresearch/faiss/wiki/Indexing-1M-vectors) `Sitio` - `Inglés`

    Compara tiempos y recall de índices aproximados frente a una búsqueda de referencia.

- [Comparación de métricas de recomendación Top-N — Daniel Valcarce y colaboradores](https://www.dc.fi.udc.es/~parapar/files/pubs/valcarce_et_al_evaluating_metrics_recsys_irj_2020.pdf) `Paper` - `Inglés`

  Compara medidas como Precision, Recall, MAP y NDCG y explica cómo cambian las conclusiones según el corte y la métrica.

- [Recommendations as Treatments: sesgo de exposición — Tobias Schnabel y colaboradores](https://proceedings.mlr.press/v48/schnabel16.html) `Paper` - `Inglés`

  Formula el sesgo de selección de interacciones y desarrolla estimadores por propensión para evaluar con observaciones incompletas.
