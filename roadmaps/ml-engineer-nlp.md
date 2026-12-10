# ML Engineer (NLP)
<!-- color: #ff5a61 -->
<!-- robot: lapiz | -->

Entrena y despliega modelos que entienden texto

> basado en vacantes de Machine Learning Engineer (NLP) remotas para LATAM

## Programación

- Python `clave` `#programación`
  código limpio y con tests
- PyTorch `clave` `#redes-neuronales`
  entrenar tus propias redes
  - [Learn PyTorch for Deep Learning — Daniel Bourke](https://www.learnpytorch.io/) `Curso` - `Inglés`
  - ref: https://github.com/eslopezag/estud-ia-labs
- Notebooks, Git y entornos `clave` `#control-de-versiones`
  registra versiones y ejecuta el mismo pipeline de texto con entradas reproducibles

## Procesamiento de texto

- Tokenización `clave` `#procesamiento-de-lenguaje-natural`
  compara tokens por palabra, subpalabra y carácter, y conserva la correspondencia con el texto original
  - [Curso de spaCy (español)](https://course.spacy.io/es/) `Curso` - `Español`
- Normalización y segmentación `clave` `#procesamiento-de-lenguaje-natural`
  trata Unicode, idiomas y límites de frase según la tarea sin borrar señales útiles
- ML clásico `clave` `#aprendizaje-automático`
  TF-IDF, la línea base que hay que superar

## Corpus y representación

- Embeddings `clave`
  buscar textos parecidos
  - [The Illustrated Word2vec — Jay Alammar](https://jalammar.github.io/illustrated-word2vec/) `Sitio` - `Inglés`
- Rasgos léxicos `clave` `#procesamiento-de-lenguaje-natural`
  compara n-gramas y TF-IDF con representaciones densas en una referencia lineal
- Diseño y partición del corpus `clave` `#evaluación-y-despliegue-de-modelos`
  documenta anotación y licencia, y separa grupos, fechas o dominios para evitar fugas

## Modelos de lenguaje

- Atención y transformers `clave` `#procesamiento-de-lenguaje-natural`
  por qué funcionan tan bien
  - [The Illustrated Transformer — Jay Alammar](https://jalammar.github.io/illustrated-transformer/) `Sitio` - `Inglés`
  - [Stanford CS224N: NLP with Deep Learning (2023)](https://www.youtube.com/playlist?list=PLoROMvodv4rMFqRtEuo6SGjY4XbRIVRd4) `Video` - `Inglés`
- Hugging Face `clave` `#procesamiento-de-lenguaje-natural`
  modelos listos para ajustar
  - [Hugging Face — LLM Course](https://huggingface.co/learn/llm-course) `Curso` - `Inglés`
- Encoders y decoders `clave` `#modelos-de-lenguaje`
  elige arquitectura y objetivo de preentrenamiento según clasificación, extracción o generación
- LLMs y RAG `opcional` `#aplicaciones-de-ia`
  cada vez más pedido
  - ref: https://github.com/eslopezag/demo-rag-agentico

## Ajuste de modelos

- Ajuste supervisado `clave` `#modelos-de-lenguaje`
  ajusta un modelo preentrenado y controla pérdida, validación y parada temprana
- Adaptadores y LoRA `opcional` `#modelos-de-lenguaje`
  compara ajuste ligero y completo con el mismo protocolo de evaluación
- Desbalance y secuencias largas `clave` `#procesamiento-de-lenguaje-natural`
  ajusta muestreo, truncamiento y lotes sin perder las señales de la tarea

## Clasificación y entidades

- Clasificación y NER `clave` `#procesamiento-de-lenguaje-natural`
  sentimiento, intención y entidades
  - [Hugging Face LLM Course — Token classification (NER)](https://huggingface.co/learn/llm-course/chapter7/2) `Curso` - `Inglés`
- Etiquetado BIO y alineación `clave` `#procesamiento-de-lenguaje-natural`
  alinea etiquetas de entidad con subpalabras y reconstruye spans en el texto original
- Decisión y umbrales `clave` `#evaluación-y-despliegue-de-modelos`
  ajusta decisiones para clasificación multietiqueta y revisa clases con pocos casos

## Evaluación

- Métricas `clave` `#evaluación-y-despliegue-de-modelos`
  F1, ROUGE y BLEU
- Análisis de errores `clave`
  mirar dónde falla
  - [Hamel Husain — A Field Guide to Rapidly Improving AI Products](https://hamel.dev/blog/posts/field-guide/) `Sitio` - `Inglés`
- Robustez y evaluación por segmentos `clave` `#evaluación-y-despliegue-de-modelos`
  compara dominio, longitud y variante lingüística, con una prueba fuera de distribución

## Despliegue

- Cuantización `clave` `#evaluación-y-despliegue-de-modelos`
  más rápido y más liviano
- FastAPI y Docker `clave` `#entrega-de-software`
  el modelo como servicio
  - [Curso de Python para backend con FastAPI — MoureDev](https://www.youtube.com/watch?v=_y9qQZXE24A) `Video` - `Español`
- Drift `clave` `#operaciones-de-aprendizaje-automático`
  avisar cuando cambia el texto
  - [ML Observability Course — Evidently](https://www.evidentlyai.com/ml-observability-course) `Curso` - `Inglés`

## Proyecto

- Clasificador de texto con referencias comparables `clave` `#procesamiento-de-lenguaje-natural`
  Inicial. Compara TF-IDF y un encoder en un corpus público, con macro-F1 y análisis de los errores más frecuentes.
- NER en español `clave`
  Integrador. Ajusta un encoder en un corpus en español, publica F1 por entidad y demuestra inferencia por lotes con una API.
  - [CoNLL-2002 (NER en español)](https://huggingface.co/datasets/eriktks/conll2002) `Sitio` - `Inglés`

## A postularse

- Entrevistas `opcional`
  diseño de sistemas de ML
  - [Machine Learning Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqYX7O5cjHeWHzH2jzQqWg5) `Video` - `Inglés`
  - [Machine Learning Interviews — Chip Huyen](https://huyenchip.com/ml-interviews-book/) `Libro` - `Inglés`
