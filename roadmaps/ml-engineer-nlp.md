# ML Engineer · NLP
<!-- color: #ff5a61 -->
<!-- robot: lapiz | -->

Entrena y despliega modelos que entienden texto

> basado en vacantes de Machine Learning Engineer (NLP) remotas para LATAM

## Fundamentos

- Python con OOP `clave` `#python`
  código limpio y con tests
- Probabilidad `#matemáticas-y-estadística`
  lo que usa un modelo de lenguaje
- ML clásico `#machine-learning`
  validación y métricas

## NLP clásico

- Tokenización `clave`
  limpiar y partir el texto
  - [Curso de spaCy (español)](https://course.spacy.io/es/) `Curso` - `Español`
  - [Natural Language Processing with Python (libro de NLTK)](https://www.nltk.org/book/) `Libro` - `Inglés`
- TF-IDF
  la línea base que hay que superar
- N-gramas
  modelos de lenguaje simples
  - [Speech and Language Processing — Jurafsky & Martin](https://web.stanford.edu/~jurafsky/slp3/) `Libro` - `Inglés`
- Topic modeling
  temas en muchos textos
  - [BERTopic](https://maartengr.github.io/BERTopic/) `Sitio` - `Inglés`

## Deep learning

- PyTorch `clave` `#deep-learning`
  entrenar tus propias redes
  - [PyTorch — Tutoriales](https://pytorch.org/tutorials/) `Sitio` - `Inglés`
- Embeddings
  palabras y frases como vectores
  - [Sentence Transformers](https://sbert.net/) `Sitio` - `Inglés`
- RNN y LSTM
  la idea antes del transformer
- Atención y transformers `clave`
  por qué funcionan tan bien
  - [The Illustrated Transformer — Jay Alammar](https://jalammar.github.io/illustrated-transformer/) `Sitio` - `Inglés`
  - [Stanford CS224N: NLP with Deep Learning (Winter 2021)](https://www.youtube.com/playlist?list=PLoROMvodv4rOSH4v6133s9LFPRHjEmbmJ) `Video` - `Inglés`

## Transformers

- Hugging Face `clave`
  modelos listos para ajustar
  - [Hugging Face — LLM Course](https://huggingface.co/learn/llm-course) `Curso` - `Inglés`
- Encoder o decoder `clave`
  BERT entiende, GPT genera
  - [BERT](https://arxiv.org/abs/1810.04805) `Paper` - `Inglés`
- Clasificación y NER `clave`
  sentimiento, intención y entidades
- Resumen y traducción
  secuencia a secuencia
- Zero-shot `opcional`
  clasificar sin etiquetas

## Evaluar

- Métricas `clave`
  F1, ROUGE y BLEU
  - [seqeval](https://github.com/chakki-works/seqeval) `Repo` - `Inglés`
- Análisis de errores
  mirar dónde falla
- Hiperparámetros
  búsqueda ordenada
  - [Optuna](https://optuna.org/) `Sitio` - `Inglés`

## Optimizar

- Cuantización `clave`
  más rápido y más liviano
  - [Hugging Face Optimum](https://huggingface.co/docs/optimum) `Sitio` - `Inglés`
- Destilación
  un modelo pequeño que imita al grande
  - [DistilBERT](https://arxiv.org/abs/1910.01108) `Paper` - `Inglés`
- ONNX `opcional`
  inferencia rápida en CPU

## Producción

- FastAPI `clave`
  el modelo como servicio
  - [FastAPI (documentación en español)](https://fastapi.tiangolo.com/es/) `Sitio` - `Español`
- Docker y nube
  desplegar en AWS, GCP o Azure
  - [Docker — Get started](https://docs.docker.com/get-started/) `Sitio` - `Inglés`
- Drift
  avisar cuando cambia el texto
- LLMs y RAG `opcional` `#llms`
  cada vez más pedido

## Proyecto

- NER en español `clave`
  ajustar, cuantizar y servir
