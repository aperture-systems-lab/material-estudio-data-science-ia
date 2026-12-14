# ML Engineer (NLP)
<!-- color: #ff5a61 -->
<!-- robot: lapiz | -->
<!-- recursos: seleccionados -->

Entrena y despliega modelos que entienden texto

> basado en vacantes de Machine Learning Engineer (NLP) remotas para LATAM

## Programación

- Python `clave` `#programación`
  Escribir y probar código Python reutilizable para procesar texto.
  - ref: https://programming-25.mooc.fi/
  - ejercicio: hackerrank-re-split
  - ejercicio: hackerrank-collections-counter
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: cs50p-back-to-the-bank
  - ejercicio: hackerrank-write-a-function

- Notebooks, Git y entornos `clave` `#control-de-versiones`
  registra versiones y ejecuta el mismo pipeline de texto con entradas reproducibles
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ref: https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1007007
  - ref: https://git-scm.com/book/es/v2
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo
  - ejercicio: github-skills-introduction-to-github

## Matemáticas y estadística

- Álgebra lineal y similitud `clave` `#matemáticas-y-estadística`
  Representar texto con vectores y comparar producto punto y coseno entre representaciones normalizadas.
  - ref: https://d2l.ai/chapter_preliminaries/linear-algebra.html
  - ref: https://web.stanford.edu/~jurafsky/slp3/5.pdf
  - ejercicio: deep-ml-1
  - ejercicio: deep-ml-9
  - ejercicio: deep-ml-2159

- Probabilidad y entropía `clave` `#matemáticas-y-estadística`
  Interpretar probabilidades condicionales y entropía cruzada para comparar predicciones de clases o tokens.
  - ref: https://d2l.ai/chapter_preliminaries/probability.html
  - ref: https://d2l.ai/chapter_linear-classification/softmax-regression.html
  - ejercicio: deep-ml-336
  - ejercicio: deep-ml-23

- Cálculo y optimización `clave` `#matemáticas-y-estadística`
  Aplicar derivadas y regla de la cadena para ajustar parámetros mediante descenso de gradiente.
  - ref: https://mml-book.github.io/
  - ref: https://phuijse.github.io/PythonBook/contents/calculus/optimization.html
  - ref: https://d2l.ai/chapter_multilayer-perceptrons/backprop.html
  - ejercicio: deep-ml-15
  - ejercicio: deep-ml-25

## Procesamiento de texto

- Diseño y partición del corpus `clave` `#evaluación-y-despliegue-de-modelos`
  Documentar anotaciones y licencias, y separar grupos, fechas o dominios para evitar fugas.
  - ref: https://huggingface.co/learn/llm-course/chapter5/3
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cv_indices.html
  - ref: https://aclanthology.org/W02-2024/
  - ejercicio: deep-ml-1058
  - ejercicio: deep-ml-775

- Normalización y segmentación `clave` `#procesamiento-de-lenguaje-natural`
  trata Unicode, idiomas y límites de frase según la tarea sin borrar señales útiles
  - ref: https://huggingface.co/learn/llm-course/chapter6/4
  - ref: https://www.nltk.org/book/ch03.html
  - ref: https://spacy.io/usage/linguistic-features
  - ejercicio: hackerrank-re-split

- Tokenización `clave` `#procesamiento-de-lenguaje-natural`
  compara tokens por palabra, subpalabra y carácter, y conserva la correspondencia con el texto original
  - ref: https://web.stanford.edu/~jurafsky/slp3/2.pdf
  - ref: https://huggingface.co/learn/llm-course/chapter6/5
  - ref: https://course.spacy.io/es/
  - ejercicio: deep-ml-948
  - ejercicio: deep-ml-950

## Modelado de texto

- ML clásico `clave` `#aprendizaje-automático`
  Construir clasificadores de texto con bolsa de palabras y TF-IDF para establecer una referencia comparable.
  - ref: https://web.stanford.edu/~jurafsky/slp3/4.pdf
  - ref: https://scikit-learn.org/stable/auto_examples/text/plot_document_classification_20newsgroups.html
  - ejercicio: deep-ml-104
  - ejercicio: deep-ml-60

- Embeddings `clave`
  Representar palabras y textos como vectores para comparar su similitud semántica.
  - ref: https://web.stanford.edu/~jurafsky/slp3/5.pdf
  - ref: https://d2l.ai/chapter_natural-language-processing-pretraining/word2vec.html
  - ref: https://web.stanford.edu/class/cs224n/assignments/a2.pdf
  - ref: https://sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html
  - ejercicio: deep-ml-2159
  - ejercicio: deep-ml-775
  - ejercicio: deep-ml-1583

- Rasgos léxicos `clave` `#procesamiento-de-lenguaje-natural`
  compara n-gramas y TF-IDF con representaciones densas en una referencia lineal
  - ref: https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction
  - ref: https://scikit-learn.org/stable/auto_examples/text/plot_document_classification_20newsgroups.html
  - ejercicio: deep-ml-60

- PyTorch `clave` `#redes-neuronales`
  Entrenar redes para texto con tensores, minilotes y retropropagación en PyTorch.
  - ref: https://d2l.ai/chapter_multilayer-perceptrons/backprop.html
  - ref: https://www.learnpytorch.io/01_pytorch_workflow/
  - ref: https://github.com/eslopezag/estud-ia-labs
  - ref: https://www.youtube.com/watch?v=HJOEDy0c3vI
  - ejercicio: deep-ml-1220
  - ejercicio: deep-ml-25
  - ejercicio: deep-ml-26

## Modelos de lenguaje

- Atención y transformers `clave` `#procesamiento-de-lenguaje-natural`
  Comparar RNN y LSTM con mecanismos de atención para modelar dependencias en texto.
  - ref: https://web.stanford.edu/~jurafsky/slp3/7.pdf
  - ref: https://nlp.seas.harvard.edu/annotated-transformer/
  - ref: https://d2l.ai/chapter_attention-mechanisms-and-transformers/transformer.html
  - ejercicio: deep-ml-53
  - ejercicio: deep-ml-107
  - ejercicio: deep-ml-2275
  - ejercicio: deep-ml-54

- Hugging Face `clave` `#procesamiento-de-lenguaje-natural`
  Usar tokenizadores y modelos preentrenados de Hugging Face para entrenar y evaluar tareas de NLP.
  - ref: https://huggingface.co/learn/llm-course/es/chapter1/1
  - ref: https://huggingface.co/learn/llm-course/chapter1/6
  - ref: https://huggingface.co/learn/llm-course/chapter3/3

- Encoders y decoders `clave` `#modelos-de-lenguaje`
  elige arquitectura y objetivo de preentrenamiento según clasificación, extracción o generación
  - ref: https://huggingface.co/learn/llm-course/chapter1/6
  - ref: https://web.stanford.edu/~jurafsky/slp3/9.pdf
  - ref: https://d2l.ai/chapter_attention-mechanisms-and-transformers/transformer.html
  - ejercicio: deep-ml-107
  - ejercicio: deep-ml-2275
  - ejercicio: deep-ml-53

- LLMs y RAG `opcional` `#aplicaciones-de-ia`
  Combinar modelos de lenguaje con recuperación de documentos para responder con contexto pertinente.
  - ref: https://github.com/eslopezag/demo-rag-agentico

## Ajuste de modelos

- Ajuste supervisado `clave` `#modelos-de-lenguaje`
  ajusta un modelo preentrenado y controla pérdida, validación y parada temprana
  - ref: https://huggingface.co/learn/llm-course/chapter3/3
  - ejercicio: deep-ml-1343
  - ejercicio: deep-ml-2183

- Adaptadores y LoRA `opcional` `#modelos-de-lenguaje`
  compara ajuste ligero y completo con el mismo protocolo de evaluación
  - ref: https://huggingface.co/docs/peft/en/quicktour
  - ejercicio: deep-ml-2183

- Desbalance y secuencias largas `clave` `#procesamiento-de-lenguaje-natural`
  Ajustar muestreo, truncamiento y lotes para conservar señales en textos largos o clases minoritarias.
  - ref: https://www.tensorflow.org/tutorials/structured_data/imbalanced_data?hl=es-419
  - ref: https://huggingface.co/learn/llm-course/chapter2/5
  - ref: https://scikit-learn.org/stable/auto_examples/calibration/plot_calibration_curve.html

## Clasificación y entidades

- Clasificación y NER `clave` `#procesamiento-de-lenguaje-natural`
  Clasificar textos por intención o sentimiento e identificar entidades en secuencias.
  - ref: https://scikit-learn.org/stable/auto_examples/text/plot_document_classification_20newsgroups.html
  - ref: https://web.stanford.edu/~jurafsky/slp3/18.pdf
  - ref: https://huggingface.co/learn/llm-course/chapter7/2
  - ejercicio: deep-ml-104
  - ejercicio: deep-ml-75

- Etiquetado BIO y alineación `clave` `#procesamiento-de-lenguaje-natural`
  Alinear etiquetas BIO con subpalabras y reconstruir entidades para evaluar sus límites.
  - ref: https://huggingface.co/learn/llm-course/chapter7/2
  - ref: https://aclanthology.org/W02-2024/

## Evaluación

- Métricas `clave` `#evaluación-y-despliegue-de-modelos`
  Elegir F1, BLEU o ROUGE según se evalúen etiquetas, traducciones o resúmenes.
  - ref: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html
  - ref: https://huggingface.co/learn/llm-course/chapter7/2
  - ref: https://huggingface.co/learn/llm-course/chapter7/4
  - ref: https://huggingface.co/learn/llm-course/chapter7/5
  - ejercicio: deep-ml-75
  - ejercicio: deep-ml-77
  - ejercicio: deep-ml-277

- Decisión y umbrales `clave` `#evaluación-y-despliegue-de-modelos`
  ajusta decisiones para clasificación multietiqueta y revisa clases con pocos casos
  - ref: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html
  - ref: https://keras.io/examples/nlp/multi_label_classification/
  - ejercicio: deep-ml-77
  - ejercicio: deep-ml-277

- Análisis de errores `clave`
  Identificar patrones de fallo en textos y entidades mediante pruebas y revisión por segmentos.
  - ref: https://aclanthology.org/2020.acl-main.442/
  - ref: https://huggingface.co/learn/llm-course/chapter7/2

- Robustez y evaluación por segmentos `clave` `#evaluación-y-despliegue-de-modelos`
  compara dominio, longitud y variante lingüística, con una prueba fuera de distribución
  - ref: https://aclanthology.org/2020.acl-main.442/
  - ref: https://fairlearn.org/main/user_guide/assessment/perform_fairness_assessment.html
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cv_indices.html

## Despliegue

- Cuantización `clave` `#evaluación-y-despliegue-de-modelos`
  Reducir memoria y latencia de los modelos de texto y medir el efecto en su calidad.
  - ref: https://huggingface.co/docs/optimum-onnx/onnxruntime/usage_guides/quantization
  - ref: https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html

- FastAPI y Docker `clave` `#entrega-de-software`
  Servir modelos de texto por API y empaquetar su inferencia de forma reproducible.
  - ref: https://www.youtube.com/watch?v=_y9qQZXE24A
  - ref: https://fastapi.tiangolo.com/deployment/docker/
  - ejercicio: tutorials-center-fastapi-todo
  - ejercicio: docker-compose

- Drift `clave` `#operaciones-de-aprendizaje-automático`
  Detectar cambios en las entradas de texto que puedan degradar las predicciones.
  - ref: https://docs.evidentlyai.com/metrics/explainer_drift
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-6-continual-learning/

## Proyecto

- Clasificador de texto con referencias comparables `clave` `#procesamiento-de-lenguaje-natural`
  Comparar TF-IDF y un encoder en un corpus público con macro-F1 y análisis de errores.
  - ref: https://scikit-learn.org/stable/auto_examples/text/plot_document_classification_20newsgroups.html
  - ref: https://huggingface.co/learn/llm-course/chapter3/3
  - ref: https://aclanthology.org/2020.acl-main.442/

- NER en español `clave`
  Ajustar un encoder, medir F1 por entidad y desplegar una API por lotes.
  - ref: https://plantl.digital.gob.es/tecnologias-lenguaje/catalogo-TL/campanas-de-evaluacion/conll-2002
  - ref: https://aclanthology.org/W02-2024/
  - ref: https://huggingface.co/learn/llm-course/chapter7/2

## A postularse

- Entrevistas `opcional`
  Presenta un sistema de texto y justifica la representación, la evaluación por grupos y el costo.
  - linkedin: Machine Learning Engineer NLP
  - ensayo: **Presentación.** En cinco minutos, muestra tu clasificador o reconocedor de entidades. Contrasta la línea base con el modelo elegido y muestra un error real por clase, idioma o longitud de entrada.
  - ensayo: **Caso técnico.** Diseña un clasificador multietiqueta para solicitudes de soporte. Define una partición temporal, una referencia con TF-IDF y cómo evaluarías las etiquetas poco frecuentes.
  - ensayo: **Repregunta.** El F1 global sube, pero la etiqueta urgente empeora. Explica cómo revisarías los umbrales, qué errores son más costosos y qué harías antes de desplegar.
  - ref: https://scikit-learn.org/stable/auto_examples/text/plot_document_classification_20newsgroups.html
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html
  - [Machine Learning Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqYX7O5cjHeWHzH2jzQqWg5) `Video` - `Inglés`
