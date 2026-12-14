# Más material de procesamiento de lenguaje natural

- [CoNLL-2002: tarea y evaluación de entidades — Erik F. Tjong Kim Sang](https://aclanthology.org/W02-2024/) `Paper` - `Inglés`

  Documenta los conjuntos español y neerlandés, etiquetas de entidad y evaluación por coincidencia exacta de segmentos.

- [CheckList: pruebas conductuales de modelos NLP — Marco Tulio Ribeiro y colaboradores](https://aclanthology.org/2020.acl-main.442/) `Paper` - `Inglés`

  Introduce pruebas mínimas, de invariancia y de expectativas direccionales. Incluye matrices de capacidades y ejemplos para diseñar análisis de errores.

- [The Illustrated Transformer — Jay Alammar](https://jalammar.github.io/illustrated-transformer/) `Sitio` - `Inglés`

  Visualiza la atención y el flujo de tensores en un Transformer. Complementa una implementación comentada.

- [Speech and Language Processing, tercera edición — Daniel Jurafsky y James H. Martin](https://web.stanford.edu/~jurafsky/slp3/) `Libro` - `Inglés`

  Manuscrito abierto de NLP con modelos clásicos, redes secuenciales y Transformer. Los capítulos incluyen derivaciones, ejemplos y ejercicios.

  - [Palabras y tokens](https://web.stanford.edu/~jurafsky/slp3/2.pdf) `Libro` - `Inglés`

    Explica normalización, segmentación y tokenización en diferentes lenguas, con ejercicios.

  - [Regresión logística y clasificación de textos](https://web.stanford.edu/~jurafsky/slp3/4.pdf) `Libro` - `Inglés`

    Formula clasificación supervisada, rasgos y pérdida. Incluye ejemplos y ejercicios.

  - [Embeddings de palabras](https://web.stanford.edu/~jurafsky/slp3/5.pdf) `Libro` - `Inglés`

    Presenta representaciones distribuidas, similitud y objetivos de aprendizaje de embeddings.

  - [Transformers y preentrenamiento](https://web.stanford.edu/~jurafsky/slp3/7.pdf) `Libro` - `Inglés`

    Explica atención, posiciones y arquitectura con ecuaciones, figuras y problemas en el manuscrito abierto.

  - [Modelos de lenguaje enmascarados](https://web.stanford.edu/~jurafsky/slp3/9.pdf) `Libro` - `Inglés`

    Explica encoders de contexto bidireccional y el objetivo de preentrenamiento enmascarado.

  - [Redes recurrentes y LSTM](https://web.stanford.edu/~jurafsky/slp3/14.pdf) `Libro` - `Inglés`

    Deriva recurrencia y puertas LSTM y examina dependencias largas y propagación temporal.

  - [Etiquetado secuencial y entidades nombradas](https://web.stanford.edu/~jurafsky/slp3/18.pdf) `Libro` - `Inglés`

    Desarrolla etiquetas de secuencia, NER y fórmulas para interpretar la extracción de entidades.

- [Curso de NLP y LLM — Hugging Face — Hugging Face y colaboradores](https://huggingface.co/learn/llm-course) `Curso` - `Inglés` - `Español`

  Curso abierto con itinerarios de tokenización, arquitecturas, ajuste supervisado y tareas NLP. Incluye una entrada en español. Las lecciones seleccionadas documentan las bibliotecas y métricas prácticas.

  - [Curso de LLM — Hugging Face](https://huggingface.co/learn/llm-course/es/chapter1/1) `Curso` - `Español`

    Lecciones y cuadernos gratuitos sobre tokenización, transformers y ajuste para tareas. La cobertura de la traducción varía por capítulo.

  - [Hugging Face: arquitecturas Transformer](https://huggingface.co/learn/llm-course/chapter1/6) `Curso` - `Inglés`

    Distingue encoders, decoders y modelos de secuencia a secuencia y explica qué tareas admite cada arquitectura.

  - [Hugging Face: manejar secuencias de distinta longitud](https://huggingface.co/learn/llm-course/chapter2/5) `Curso` - `Inglés`

    Muestra padding, máscaras y truncamiento para inferencia y entrenamiento por lotes.

  - [Hugging Face: ajuste supervisado con Trainer](https://huggingface.co/learn/llm-course/chapter3/3) `Curso` - `Inglés`

    Prepara un dataset y ajusta un encoder con evaluación, batch dinámico y registro de resultados.

  - [Hugging Face: transformar y dividir conjuntos de datos](https://huggingface.co/learn/llm-course/chapter5/3) `Curso` - `Inglés`

    Aplica transformaciones, filtrado y particiones a un corpus para construir un flujo reproducible.

  - [Hugging Face: normalización y pretokenización](https://huggingface.co/learn/llm-course/chapter6/4) `Curso` - `Inglés`

    Explica efectos de Unicode, normalización y pretokenizadores sobre la correspondencia con el texto.

  - [Hugging Face: tokenización Byte-Pair Encoding](https://huggingface.co/learn/llm-course/chapter6/5) `Curso` - `Inglés`

    Explica las fusiones BPE e implementa la lógica de entrenamiento del tokenizador.

  - [Hugging Face LLM Course — Token classification (NER)](https://huggingface.co/learn/llm-course/chapter7/2) `Curso` - `Inglés`

    Laboratorio de alineación BIO, inferencia y medición de entidades con seqeval.

  - [Hugging Face: traducción y BLEU](https://huggingface.co/learn/llm-course/chapter7/4) `Curso` - `Inglés`

    Prepara ejemplos de traducción, ajusta un modelo secuencial y usa BLEU para comparar predicciones.

  - [Hugging Face: resumen y ROUGE](https://huggingface.co/learn/llm-course/chapter7/5) `Curso` - `Inglés`

    Recorre tokenización, entrenamiento y evaluación de resúmenes con ROUGE.

  - [Hugging Face: tokenización Byte-Pair Encoding en español](https://huggingface.co/learn/llm-course/es/chapter6/5) `Curso` - `Español`

    Construye el vocabulario mediante fusiones frecuentes y muestra cómo el tokenizador segmenta el texto antes de que lo procese el modelo.

- [Similitud semántica con Sentence Transformers](https://sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html) `Sitio` - `Inglés`

  Ejemplo en Python que codifica oraciones, calcula similitud entre pares y compara funciones de distancia. Permite observar cómo cambia la cercanía de los vectores según el significado.

- [Clasificación multietiqueta de textos — Keras](https://keras.io/examples/nlp/multi_label_classification/) `Sitio` - `Inglés`

  Notebook guiado que asigna varias áreas temáticas a cada resumen de arXiv mediante etiquetas binarias por categoría. Como extensión, ajusta un umbral por etiqueta con la partición de validación y evalúalo en la de prueba.

- [The Illustrated Word2vec — Jay Alammar](https://jalammar.github.io/illustrated-word2vec/) `Sitio` - `Inglés`

  Explicación visual de embeddings y predicción de contexto. Complementa la teoría y la implementación de word2vec.

- [CS224N: Natural Language Processing with Deep Learning — Stanford](https://web.stanford.edu/class/cs224n/) `Curso` - `Inglés`

  Curso universitario con apuntes, tareas y prácticas de NLP profundo. Se reúne la serie grabada con materiales de estudio autónomo.

  - [Stanford CS224N: NLP with Deep Learning (2023)](https://www.youtube.com/playlist?list=PLoROMvodv4rMFqRtEuo6SGjY4XbRIVRd4) `Video` - `Inglés`

    Grabaciones públicas y ordenadas de la edición 2023 de CS224N.

  - [CS224N, práctica de word2vec y análisis sintáctico](https://web.stanford.edu/class/cs224n/assignments/a2.pdf) `Curso` - `Inglés`

    Trabajo de vectores y NLP con problemas y una implementación guiada. Las entregas requieren afiliación al curso.

- [The Annotated Transformer — Harvard NLP y colaboradores](https://nlp.seas.harvard.edu/annotated-transformer/) `Sitio` - `Inglés`

  Implementación comentada en PyTorch de atención, posiciones, bloques y entrenamiento. Ajusta las dependencias a la edición del notebook.
