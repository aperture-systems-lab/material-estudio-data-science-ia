# ML Engineer (Recomendación)
<!-- color: #5fb0ff -->
<!-- robot: audifonos | estante -->

Construye los sistemas que deciden qué ve cada usuario

> basado en vacantes de Senior ML Engineer (Recommender Systems) remotas para LATAM

## Fundamentos

- Python `clave` `#python`
  código para producción
- Álgebra lineal `clave` `#matemáticas-y-estadística`
  producto punto y factorización
- SQL `#sql`
  tablas de interacciones
- ML clásico `#machine-learning`
  validación y métricas
  - [Stanford CS229: Machine Learning (Autumn 2018, Andrew Ng)](https://www.youtube.com/playlist?list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU) `Video` - `Inglés`

## Clásicos

- El problema `clave`
  feedback y arranque en frío
  - [Google — Recommendation Systems](https://developers.google.com/machine-learning/recommendation) `Curso` - `Inglés`
- Por contenido
  ítems parecidos
  - [Google — Content-based filtering](https://developers.google.com/machine-learning/recommendation/content-based/basics) `Curso` - `Inglés`
- Filtrado colaborativo `clave`
  usuarios parecidos y ALS
  - [Implicit](https://github.com/benfred/implicit) `Repo` - `Inglés`
  - [LightFM](https://github.com/lyst/lightfm) `Repo` - `Inglés`
  - [Surprise](https://surpriselib.com/) `Sitio` - `Inglés`
- Librerías
  muchos algoritmos para comparar
  - [Microsoft Recommenders](https://github.com/recommenders-team/recommenders) `Repo` - `Inglés`
  - [RecBole](https://recbole.io/) `Sitio` - `Inglés`

## Evaluar

- Métricas offline `clave`
  Recall@K y NDCG
  - [Evidently — NDCG y métricas de ranking](https://www.evidentlyai.com/ranking-metrics/ndcg-metric) `Sitio` - `Inglés`
  - [Microsoft Recommenders](https://github.com/recommenders-team/recommenders) `Repo` - `Inglés`
- Split temporal
  evaluar con el futuro
  - [Exploring Data Splitting Strategies for the Evaluation of Recommendation Models](https://arxiv.org/abs/2007.13237) `Paper` - `Inglés`
- A/B testing `clave`
  la prueba de verdad
  - [Trustworthy Online Controlled Experiments](https://experimentguide.com/) `Libro` - `Inglés`

## Deep learning

- PyTorch `clave` `#deep-learning`
  el estándar para redes
  - [PyTorch — Tutoriales](https://pytorch.org/tutorials/) `Sitio` - `Inglés`
- Two-Tower `clave`
  una torre por usuario y otra por ítem
  - [Deep Neural Networks for YouTube Recommendations](https://research.google/pubs/deep-neural-networks-for-youtube-recommendations/) `Paper` - `Inglés`
- Ranking
  DCN y gradient boosting
  - [DCN V2](https://arxiv.org/abs/2008.13535) `Paper` - `Inglés`
- Secuencial `opcional`
  transformers sobre el historial
  - [SASRec: Self-Attentive Sequential Recommendation](https://arxiv.org/abs/1808.09781) `Paper` - `Inglés`
  - [Transformers4Rec](https://github.com/NVIDIA-Merlin/Transformers4Rec) `Repo` - `Inglés`
- NVIDIA Merlin `opcional`
  todo acelerado en GPU
  - [NVIDIA Merlin](https://github.com/NVIDIA-Merlin/Merlin) `Repo` - `Inglés`

## Arquitectura

- Candidatos, ranking y re-ranking `clave`
  rápido primero, preciso después
  - [System Design for Recommendations and Search — Eugene Yan](https://eugeneyan.com/writing/system-design-for-discovery/) `Sitio` - `Inglés`
- Búsqueda vectorial `clave`
  vecinos aproximados con Faiss
  - [Faiss](https://github.com/facebookresearch/faiss) `Repo` - `Inglés`
- Milvus o Pinecone `alternativa`
  bases vectoriales administradas
  - [Milvus — Documentación](https://milvus.io/docs) `Sitio` - `Inglés`

## Escala

- Spark `clave`
  features de millones de usuarios
  - [PySpark — Documentación](https://spark.apache.org/docs/latest/api/python/) `Sitio` - `Inglés`
- Feature store
  mismas features al entrenar y servir
  - [Feast](https://feast.dev/) `Sitio` - `Inglés`

## Tiempo real

- Serving `clave`
  Triton o Ray Serve
  - [Ray Serve](https://docs.ray.io/en/latest/serve/index.html) `Sitio` - `Inglés`
  - [Triton Inference Server](https://github.com/triton-inference-server/server) `Repo` - `Inglés`
- Latencia
  caché y cuantización
  - [Eugene Yan — System Design for Recommendations and Search](https://eugeneyan.com/writing/system-design-for-discovery/) `Sitio` - `Inglés`
  - [FAISS (búsqueda rápida de vecinos)](https://github.com/facebookresearch/faiss) `Repo` - `Inglés`
- Monitoreo `#machine-learning`
  métricas de negocio en vivo

## Proyecto

- Recomendador de dos etapas `clave`
  MovieLens, Faiss y NDCG@10
  - [MovieLens](https://grouplens.org/datasets/movielens/) `Sitio` - `Inglés`
