# ML Engineer (Recomendación)
<!-- color: #5fb0ff -->
<!-- robot: audifonos | estante -->

Construye los sistemas que deciden qué ve cada usuario

> basado en vacantes de Senior ML Engineer (Recommender Systems) remotas para LATAM

## Programación

- Python `clave` `#programación`
  código para producción
- SQL `clave` `#bases-de-datos`
  tablas de interacciones
- Álgebra lineal `clave` `#matemáticas-y-estadística`
  producto punto y factorización

## Recomendación

- El problema `clave` `#sistemas-de-recomendación`
  feedback y arranque en frío
  - [Google — Recommendation Systems](https://developers.google.com/machine-learning/recommendation) `Curso` - `Inglés`
- Por contenido `clave` `#sistemas-de-recomendación`
  ítems parecidos
  - [Google — Content-based filtering](https://developers.google.com/machine-learning/recommendation/content-based/basics) `Curso` - `Inglés`
- Datos de interacción y referencia `clave` `#sistemas-de-recomendación`
  define señales implícitas, horizonte temporal y una referencia de popularidad por segmento

## Filtrado colaborativo

- Filtrado colaborativo `clave` `#sistemas-de-recomendación`
  usuarios parecidos y ALS
- Factorización y vecinos `clave` `#sistemas-de-recomendación`
  compara vecinos y factores latentes con la misma partición de interacciones
- Arranque en frío `clave` `#sistemas-de-recomendación`
  usa perfiles, atributos o reglas de respaldo para usuarios e ítems con poca historia

## Redes neuronales

- PyTorch `clave` `#redes-neuronales`
  el estándar para redes
  - [Learn PyTorch for Deep Learning — Daniel Bourke](https://www.learnpytorch.io/) `Curso` - `Inglés`
- Two-Tower `clave` `#sistemas-de-recomendación`
  una torre por usuario y otra por ítem
  - [Deep Neural Networks for YouTube Recommendations](https://research.google/pubs/deep-neural-networks-for-youtube-recommendations/) `Paper` - `Inglés`
- Negativos y objetivos `clave` `#sistemas-de-recomendación`
  muestrea negativos y distingue objetivos de recuperación de los objetivos de ranking

## Recuperación

- Candidatos y ranking `clave` `#sistemas-de-recomendación`
  rápido primero, preciso después
  - [System Design for Recommendations and Search — Eugene Yan](https://eugeneyan.com/writing/system-design-for-discovery/) `Sitio` - `Inglés`
- Búsqueda vectorial `clave`
  vecinos aproximados con Faiss
  - [Faiss: The Missing Manual — Pinecone](https://www.pinecone.io/learn/series/faiss/) `Sitio` - `Inglés`
- Cobertura y latencia `clave` `#sistemas-de-recomendación`
  mide Recall@K y latencia de recuperación al variar el índice y el tamaño del conjunto candidato

## Ordenación

- Ranking `clave`
  ordenar con más señales
  - [DCN V2](https://arxiv.org/abs/2008.13535) `Paper` - `Inglés`
- Rasgos y objetivos de ranking `clave` `#sistemas-de-recomendación`
  construye señales de usuario, ítem y contexto, y distingue enfoques puntuales, por pares y por listas
- Reordenación y diversidad `clave` `#sistemas-de-recomendación`
  aplica restricciones de disponibilidad, diversidad y cobertura y mide su impacto

## Evaluación

- Métricas offline `clave` `#sistemas-de-recomendación`
  Recall@K y NDCG con split temporal
  - [Evidently — NDCG y métricas de ranking](https://www.evidentlyai.com/ranking-metrics/ndcg-metric) `Sitio` - `Inglés`
- A/B testing `clave` `#matemáticas-y-estadística`
  la prueba de verdad
  - [Trustworthy Online Controlled Experiments](https://experimentguide.com/) `Libro` - `Inglés`
- Sesgo de exposición y partición `clave` `#evaluación-y-despliegue-de-modelos`
  valida con cortes temporales y distingue ausencia de interacción de evidencia negativa
- Métricas de producto `clave` `#sistemas-de-recomendación`
  mide retención, diversidad y cobertura además de clics, con métricas de protección predefinidas

## Despliegue

- Serving `clave` `#evaluación-y-despliegue-de-modelos`
  responder en milisegundos
- Actualización y respaldo `clave` `#evaluación-y-despliegue-de-modelos`
  actualiza modelos e índices con versiones coherentes y activa una lista de respaldo ante fallos
- Monitoreo del sistema `clave` `#operaciones-de-aprendizaje-automático`
  vigila latencia, frescura y cobertura por segmento para detectar degradaciones

## Proyecto

- Recomendador base con MovieLens `clave` `#sistemas-de-recomendación`
  Inicial. Compara popularidad, contenido y filtrado colaborativo con partición temporal y métricas top-K.
- Recomendador de dos etapas `clave`
  Integrador. Implementa recuperación y ranking, mide calidad y latencia por separado y entrega una API y un plan de experimento.
  - [MovieLens](https://grouplens.org/datasets/movielens/) `Sitio` - `Inglés`

## A postularse

- Entrevistas `opcional`
  diseño de sistemas de ML
  - [Machine Learning Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqYX7O5cjHeWHzH2jzQqWg5) `Video` - `Inglés`
  - [Machine Learning Interviews — Chip Huyen](https://huyenchip.com/ml-interviews-book/) `Libro` - `Inglés`
