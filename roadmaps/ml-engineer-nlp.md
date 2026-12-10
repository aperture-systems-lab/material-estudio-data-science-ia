# ML Engineer (NLP)
<!-- color: #ff5a61 -->
<!-- robot: lapiz | -->
<!-- recursos: seleccionados -->

Entrena y despliega modelos que entienden texto

> basado en vacantes de Machine Learning Engineer (NLP) remotas para LATAM

## Programación

- Python `clave` `#programación`
  código limpio y con tests
  - ref: https://programming-25.mooc.fi/part-7/
  - ref: https://docs.python.org/es/3/tutorial/
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-3-troubleshooting-and-testing/

- PyTorch `clave` `#redes-neuronales`
  entrenar tus propias redes
  - ref: https://www.learnpytorch.io/01_pytorch_workflow/
  - ref: https://d2l.ai/chapter_multilayer-perceptrons/backprop.html
  - ref: https://github.com/eslopezag/estud-ia-labs
  - ref: https://www.youtube.com/watch?v=HJOEDy0c3vI

- Notebooks, Git y entornos `clave` `#control-de-versiones`
  registra versiones y ejecuta el mismo pipeline de texto con entradas reproducibles
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ref: https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1007007
  - ref: https://git-scm.com/book/es/v2
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo

## Procesamiento de texto

- Tokenización `clave` `#procesamiento-de-lenguaje-natural`
  compara tokens por palabra, subpalabra y carácter, y conserva la correspondencia con el texto original
  - ref: https://web.stanford.edu/~jurafsky/slp3/2.pdf
  - ref: https://huggingface.co/learn/llm-course/chapter6/5
  - ref: https://course.spacy.io/es/

- Normalización y segmentación `clave` `#procesamiento-de-lenguaje-natural`
  trata Unicode, idiomas y límites de frase según la tarea sin borrar señales útiles
  - ref: https://huggingface.co/learn/llm-course/chapter6/4
  - ref: https://www.nltk.org/book/ch03.html
  - ref: https://spacy.io/usage/linguistic-features

- ML clásico `clave` `#aprendizaje-automático`
  TF-IDF, la línea base que hay que superar
  Construye una referencia de bolsa de palabras y TF-IDF con un modelo lineal y evalúala con macro-F1.
  - ref: https://web.stanford.edu/~jurafsky/slp3/4.pdf
  - ref: https://scikit-learn.org/stable/auto_examples/text/plot_document_classification_20newsgroups.html

## Corpus y representación

- Embeddings `clave`
  buscar textos parecidos
  - ref: https://web.stanford.edu/~jurafsky/slp3/5.pdf
  - ref: https://d2l.ai/chapter_natural-language-processing-pretraining/word2vec.html
  - ref: https://web.stanford.edu/class/cs224n/assignments/a2.pdf

- Rasgos léxicos `clave` `#procesamiento-de-lenguaje-natural`
  compara n-gramas y TF-IDF con representaciones densas en una referencia lineal
  - ref: https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction
  - ref: https://scikit-learn.org/stable/auto_examples/text/plot_document_classification_20newsgroups.html

- Diseño y partición del corpus `clave` `#evaluación-y-despliegue-de-modelos`
  documenta anotación y licencia, y separa grupos, fechas o dominios para evitar fugas
  Deduplica ejemplos relacionados y documenta la separación antes de entrenar tokenizadores, vectorizadores o modelos.
  - ref: https://huggingface.co/learn/llm-course/chapter5/3
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cv_indices.html
  - ref: https://aclanthology.org/W02-2024/

## Modelos de lenguaje

- Atención y transformers `clave` `#procesamiento-de-lenguaje-natural`
  por qué funcionan tan bien
  Estudia primero la actualización recurrente y las puertas de una LSTM. Después compara esa recurrencia con la atención y las posiciones de un Transformer.
  - ref: https://web.stanford.edu/~jurafsky/slp3/14.pdf
  - ref: https://www.tensorflow.org/text/tutorials/text_classification_rnn?hl=es-419
  - ref: https://web.stanford.edu/~jurafsky/slp3/7.pdf
  - ref: https://nlp.seas.harvard.edu/annotated-transformer/

- Hugging Face `clave` `#procesamiento-de-lenguaje-natural`
  modelos listos para ajustar
  - ref: https://huggingface.co/learn/llm-course/chapter1/6
  - ref: https://huggingface.co/learn/llm-course/chapter3/3
  - ref: https://huggingface.co/learn/llm-course/es/chapter1/1

- Encoders y decoders `clave` `#modelos-de-lenguaje`
  elige arquitectura y objetivo de preentrenamiento según clasificación, extracción o generación
  - ref: https://huggingface.co/learn/llm-course/chapter1/6
  - ref: https://web.stanford.edu/~jurafsky/slp3/9.pdf
  - ref: https://d2l.ai/chapter_attention-mechanisms-and-transformers/transformer.html

- LLMs y RAG `opcional` `#aplicaciones-de-ia`
  cada vez más pedido
  - ref: https://github.com/eslopezag/demo-rag-agentico

## Ajuste de modelos

- Ajuste supervisado `clave` `#modelos-de-lenguaje`
  ajusta un modelo preentrenado y controla pérdida, validación y parada temprana
  - ref: https://huggingface.co/learn/llm-course/chapter3/3
  - ref: https://huggingface.co/docs/transformers/es/trainer

- Adaptadores y LoRA `opcional` `#modelos-de-lenguaje`
  compara ajuste ligero y completo con el mismo protocolo de evaluación
  - ref: https://huggingface.co/docs/peft/en/quicktour

- Desbalance y secuencias largas `clave` `#procesamiento-de-lenguaje-natural`
  ajusta muestreo, truncamiento y lotes sin perder las señales de la tarea
  Prueba ponderación y muestreo por clase. Mide por longitud el efecto de truncar y agrupar secuencias.
  - ref: https://www.tensorflow.org/tutorials/structured_data/imbalanced_data?hl=es-419
  - ref: https://huggingface.co/learn/llm-course/chapter2/5
  - ref: https://scikit-learn.org/stable/auto_examples/calibration/plot_calibration_curve.html

## Clasificación y entidades

- Clasificación y NER `clave` `#procesamiento-de-lenguaje-natural`
  sentimiento, intención y entidades
  - ref: https://scikit-learn.org/stable/auto_examples/text/plot_document_classification_20newsgroups.html
  - ref: https://web.stanford.edu/~jurafsky/slp3/18.pdf
  - ref: https://huggingface.co/learn/llm-course/chapter7/2

- Etiquetado BIO y alineación `clave` `#procesamiento-de-lenguaje-natural`
  alinea etiquetas de entidad con subpalabras y reconstruye spans en el texto original
  Evalúa coincidencia exacta por entidad tras reconstruir los spans y revisa los errores de límites y tipos.
  - ref: https://huggingface.co/learn/llm-course/chapter7/2
  - ref: https://aclanthology.org/W02-2024/

- Decisión y umbrales `clave` `#evaluación-y-despliegue-de-modelos`
  ajusta decisiones para clasificación multietiqueta y revisa clases con pocos casos
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html
  - ref: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html

## Evaluación

- Métricas `clave` `#evaluación-y-despliegue-de-modelos`
  F1, ROUGE y BLEU
  Escoge F1 por clase o por entidad según la unidad de evaluación. Emplea BLEU para traducción y ROUGE para resumen y explica sus límites.
  - ref: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html
  - ref: https://huggingface.co/learn/llm-course/chapter7/2
  - ref: https://huggingface.co/learn/llm-course/chapter7/4
  - ref: https://huggingface.co/learn/llm-course/chapter7/5

- Análisis de errores `clave`
  mirar dónde falla
  - ref: https://aclanthology.org/2020.acl-main.442/
  - ref: https://huggingface.co/learn/llm-course/chapter7/2

- Robustez y evaluación por segmentos `clave` `#evaluación-y-despliegue-de-modelos`
  compara dominio, longitud y variante lingüística, con una prueba fuera de distribución
  - ref: https://aclanthology.org/2020.acl-main.442/
  - ref: https://fairlearn.org/main/user_guide/assessment/perform_fairness_assessment.html
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cv_indices.html

## Despliegue

- Cuantización `clave` `#evaluación-y-despliegue-de-modelos`
  más rápido y más liviano
  - ref: https://huggingface.co/docs/optimum-onnx/onnxruntime/usage_guides/quantization
  - ref: https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html

- FastAPI y Docker `clave` `#entrega-de-software`
  el modelo como servicio
  - ref: https://www.youtube.com/watch?v=_y9qQZXE24A
  - ref: https://fastapi.tiangolo.com/deployment/docker/

- Drift `clave` `#operaciones-de-aprendizaje-automático`
  avisar cuando cambia el texto
  - ref: https://docs.evidentlyai.com/metrics/explainer_drift
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-6-continual-learning/
  - ref: https://www.evidentlyai.com/ml-observability-course

## Proyecto

- Clasificador de texto con referencias comparables `clave` `#procesamiento-de-lenguaje-natural`
  Inicial. Compara TF-IDF y un encoder en un corpus público, con macro-F1 y análisis de los errores más frecuentes.
  - ref: https://scikit-learn.org/stable/auto_examples/text/plot_document_classification_20newsgroups.html
  - ref: https://huggingface.co/learn/llm-course/chapter3/3
  - ref: https://aclanthology.org/2020.acl-main.442/

- NER en español `clave`
  Integrador. Ajusta un encoder en un corpus en español, publica F1 por entidad y demuestra inferencia por lotes con una API.
  - ref: https://huggingface.co/datasets/BramVanroy/conll2002
  - ref: https://plantl.digital.gob.es/tecnologias-lenguaje/catalogo-TL/campanas-de-evaluacion/conll-2002
  - ref: https://aclanthology.org/W02-2024/
  - ref: https://huggingface.co/learn/llm-course/chapter7/2

## A postularse

- Entrevistas `opcional`
  diseño de sistemas de ML
  - [Machine Learning Interviews — Chip Huyen](https://huyenchip.com/ml-interviews-book/) `Libro` - `Inglés`
  - [Machine Learning Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqYX7O5cjHeWHzH2jzQqWg5) `Video` - `Inglés`
