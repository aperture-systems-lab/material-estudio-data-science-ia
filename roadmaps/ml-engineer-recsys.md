# ML Engineer (Recomendación)
<!-- color: #5fb0ff -->
<!-- robot: audifonos | estante -->
<!-- recursos: seleccionados -->

Construye los sistemas que deciden qué ve cada usuario

> basado en vacantes de Senior ML Engineer (Recommender Systems) remotas para LATAM

## Recomendación

- El problema `clave` `#sistemas-de-recomendación`
  Definir qué recomendar y qué señales utilizar ante interacciones escasas o inexistentes.
  - ref: https://developers.google.com/machine-learning/recommendation/overview/types

- Datos de interacción y referencia `clave` `#sistemas-de-recomendación`
  Preparar señales explícitas e implícitas y calcular una referencia de popularidad por segmento.
  - ref: https://developers.google.com/machine-learning/recommendation/overview/types
  - ejercicio: datalemur-sql-histogram-tweets

- Por contenido `clave` `#sistemas-de-recomendación`
  Recomendar ítems similares mediante la comparación de sus atributos.
  - ref: https://developers.google.com/machine-learning/recommendation/content-based/basics
  - ejercicio: deep-ml-2159
  - ejercicio: deep-ml-60

## Filtrado colaborativo

- Filtrado colaborativo `clave` `#sistemas-de-recomendación`
  Aprovechar interacciones entre usuarios e ítems para recomendar mediante vecinos o factorización.
  - ref: https://d2l.ai/chapter_recommender-systems/mf.html
  - ejercicio: deep-ml-1896
  - ejercicio: deep-ml-1895

- Factorización y vecinos `opcional` `#sistemas-de-recomendación`
  Compara vecinos y factores latentes con la misma partición de interacciones.
  - ref: https://d2l.ai/chapter_recommender-systems/mf.html
  - ejercicio: deep-ml-1895
  - ejercicio: deep-ml-1896

- Arranque en frío `clave` `#sistemas-de-recomendación`
  Usa perfiles, atributos o reglas de respaldo para usuarios e ítems con poca historia.
  - ref: https://developers.google.com/machine-learning/recommendation/overview/types

## Modelos neuronales de recomendación

- Negativos y objetivos `clave` `#sistemas-de-recomendación`
  Muestrear ejemplos negativos y distinguir objetivos de recuperación y ordenación.
  - ref: https://d2l.ai/chapter_recommender-systems/neumf.html

- Two-Tower `opcional` `#sistemas-de-recomendación`
  Aprender representaciones separadas de usuarios e ítems para recuperar candidatos por similitud.
  - ref: https://keras.io/keras_rs/examples/basic_retrieval/

## Recuperación

- Candidatos y ranking `clave` `#sistemas-de-recomendación`
  Recuperar candidatos con baja latencia y priorizarlos con un modelo de ranking.
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/retrieval
  - ejercicio: deep-ml-2159
  - ejercicio: deep-ml-2191
  - ejercicio: deep-ml-1408

- Búsqueda vectorial `opcional` `#sistemas-de-recomendación`
  Usar Faiss para recuperar vecinos aproximados y controlar el costo de búsqueda.
  - ref: https://github.com/facebookresearch/faiss/wiki/Indexing-1M-vectors
  - ejercicio: deep-ml-2159

- Cobertura y latencia `clave` `#sistemas-de-recomendación`
  Mide Recall@K y latencia de recuperación al variar el índice y el tamaño del conjunto candidato.
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/retrieval
  - ejercicio: deep-ml-2191

## Ordenación

- Ranking `clave` `#sistemas-de-recomendación`
  Ordenar candidatos por relevancia combinando señales de usuario, ítem y contexto.
  - ref: https://www.tensorflow.org/recommenders/examples/basic_ranking
  - ejercicio: deep-ml-1408
  - ejercicio: deep-ml-2191

- Rasgos y objetivos de ranking `clave` `#sistemas-de-recomendación`
  Construir rasgos de contexto y elegir objetivos de ranking puntuales, por pares o por listas.
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/scoring

- Reordenación y diversidad `opcional` `#sistemas-de-recomendación`
  Aplica restricciones de disponibilidad, diversidad y cobertura y mide su impacto.
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/re-ranking

## Evaluación

- Métricas offline `clave` `#sistemas-de-recomendación`
  Evaluar rankings con Precision@K, Recall@K, MAP y NDCG sobre una partición temporal.
  - ref: https://www.dc.fi.udc.es/~parapar/files/pubs/valcarce_et_al_evaluating_metrics_recsys_irj_2020.pdf
  - ref: https://proceedings.mlr.press/v48/schnabel16.html
  - ref: https://recommenders-team.github.io/recommenders/evaluation.html
  - ejercicio: deep-ml-2191
  - ejercicio: deep-ml-1408

- Métricas de producto `clave` `#sistemas-de-recomendación`
  Medir clics, retención, diversidad y cobertura con métricas de protección por segmento.
  - ref: https://developers.google.com/machine-learning/recommendation/dnn/re-ranking

- A/B testing `clave` `#matemáticas-y-estadística`
  Medir el impacto de distintos recomendadores con experimentos controlados.
  - ref: https://inferentialthinking.com/chapters/12/1/ab-testing/index.html
  - ejercicio: mit-1805-intervalos-confianza

## Despliegue

- Serving `clave` `#evaluación-y-despliegue-de-modelos`
  Servir recomendaciones con baja latencia sin perder la calidad del ranking.
  - ref: https://www.tensorflow.org/recommenders/examples/efficient_serving
  - ejercicio: tutorials-center-fastapi-todo
  - ejercicio: docker-compose

- Actualización y respaldo `opcional` `#evaluación-y-despliegue-de-modelos`
  Actualizar modelos e índices de forma coordinada y activar recomendaciones de respaldo ante fallos.
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-5-deployment/

- Monitoreo `opcional` `id:monitoreo-del-sistema` `#operaciones-de-aprendizaje-automático`
  Vigilar latencia, frescura del índice, cobertura y uso del respaldo para detectar degradaciones.
  - ref: https://learn.microsoft.com/es-es/azure/architecture/ai-ml/guide/machine-learning-operations-v2
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-6-continual-learning/

## Proyecto

- Recomendador base con MovieLens `clave` `#sistemas-de-recomendación`
  Comparar popularidad, contenido y filtrado colaborativo con cortes temporales y métricas top-K.
  - ref: https://d2l.ai/chapter_recommender-systems/mf.html
  - ref: https://arxiv.org/abs/2005.13829
  - ref: https://github.com/recommenders-team/recommenders/blob/main/examples/00_quick_start/als_movielens.ipynb

- Recomendador de dos etapas `clave`
  Publicar una API de recuperación y ranking, medir calidad y latencia y diseñar un experimento.
  - ref: https://keras.io/keras_rs/examples/multi_task/
  - ref: https://www.tensorflow.org/recommenders/examples/basic_ranking
  - ref: https://www.tensorflow.org/recommenders/examples/efficient_serving

## A postularse

- Entrevistas `opcional`
  Presenta un recomendador y defiende sus decisiones de recuperación, ranking y evaluación temporal.
  - linkedin: Machine Learning Engineer Recommender Systems
  - ensayo: **Presentación.** En cinco minutos, contrasta tu recomendador con una referencia de popularidad. Muestra el corte temporal, tu aporte y una métrica de relevancia junto con otra de cobertura o latencia.
  - ensayo: **Caso técnico.** Diseña recomendaciones para un catálogo que cambia a diario. Separa generación de candidatos y ranking, explica el arranque en frío y elige una métrica para cada etapa.
  - ensayo: **Repregunta.** Sube NDCG, pero baja la diversidad y crece la latencia. Define qué vigilarías en una prueba A/B y qué resultado justificaría revertir el cambio.
  - ref: https://huyenchip.com/ml-interviews-book/
  - [AI & ML Interviews Guide — Alireza Dirafzoon](https://github.com/alirezadir/AIMLInterviews) `Repo` - `Inglés`
