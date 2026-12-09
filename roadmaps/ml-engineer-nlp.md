# ML Engineer (NLP)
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
  - [scikit-learn — Extracción de características de texto](https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction) `Sitio` - `Inglés`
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
  - [Understanding LSTM Networks (colah)](https://colah.github.io/posts/2015-08-Understanding-LSTMs/) `Sitio` - `Inglés`
  - [The Unreasonable Effectiveness of RNNs (Karpathy)](https://karpathy.github.io/2015/05/21/rnn-effectiveness/) `Sitio` - `Inglés`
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
  - [Hugging Face — Clasificación de texto](https://huggingface.co/docs/transformers/tasks/sequence_classification) `Sitio` - `Inglés`
  - [Hugging Face LLM Course — Token classification (NER)](https://huggingface.co/learn/llm-course/chapter7/2) `Curso` - `Inglés`
- Resumen y traducción
  secuencia a secuencia
  - [Hugging Face LLM Course — Traducción](https://huggingface.co/learn/llm-course/chapter7/4) `Curso` - `Inglés`
  - [Hugging Face LLM Course — Resumen](https://huggingface.co/learn/llm-course/chapter7/5) `Curso` - `Inglés`
- Zero-shot `opcional`
  clasificar sin etiquetas
  - [Hugging Face — Zero-shot classification](https://huggingface.co/tasks/zero-shot-classification) `Sitio` - `Inglés`

## Evaluar

- Métricas `clave`
  F1, ROUGE y BLEU
  - [seqeval](https://github.com/chakki-works/seqeval) `Repo` - `Inglés`
- Análisis de errores
  mirar dónde falla
  - [Hamel Husain — A Field Guide to Rapidly Improving AI Products](https://hamel.dev/blog/posts/field-guide/) `Sitio` - `Inglés`
  - [CheckList (probar modelos de NLP)](https://github.com/marcotcr/checklist) `Repo` - `Inglés`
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
  - [ONNX Runtime](https://onnxruntime.ai/docs/) `Sitio` - `Inglés`
  - [Hugging Face Optimum — ONNX](https://huggingface.co/docs/optimum-onnx/index) `Sitio` - `Inglés`

## Producción

- FastAPI `clave`
  el modelo como servicio
  - [FastAPI (documentación en español)](https://fastapi.tiangolo.com/es/) `Sitio` - `Español`
- Docker y nube
  desplegar en AWS, GCP o Azure
  - [Docker — Get started](https://docs.docker.com/get-started/) `Sitio` - `Inglés`
- Drift
  avisar cuando cambia el texto
  - [Evidently (monitoreo y drift)](https://docs.evidentlyai.com/) `Sitio` - `Inglés`
- LLMs y RAG `opcional` `#llms`
  cada vez más pedido

## Proyecto

- NER en español `clave`
  ajustar, cuantizar y servir
  - [spaCy — modelos en español](https://spacy.io/models/es) `Sitio` - `Inglés`
  - [CoNLL-2002 (NER en español)](https://huggingface.co/datasets/eriktks/conll2002) `Sitio` - `Inglés`
