<!-- color: #c79bff -->
<!-- robot: ml | red -->
<!-- recursos: seleccionados -->

# ML Engineer (Base general)

Base común de Machine Learning: programación científica, matemáticas, aprendizaje supervisado, redes neuronales con PyTorch, evaluación y despliegue. Al terminar esta base, elige tu especialización en Computer Vision, NLP o Recommender Systems.

## Programación

- Python `clave` `#programación`
  Escribir código modular, entornos reproducibles y pruebas para entrenar modelos de aprendizaje automático.
  - ref: https://www.youtube.com/watch?v=Kp4Mvapo5kc
  - ref: https://cs50.harvard.edu/python/
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: hackerrank-collections-counter
  - ejercicio: cs50p-back-to-the-bank
  - ejercicio: hackerrank-write-a-function
  - ejercicio: cs50p-fuel-gauge

- NumPy `clave` `#programación-científica`
  Manipular arreglos, tensores y operaciones vectorizadas para preprocesamiento numérico y modelado.
  - ref: https://aprendeconalf.es/python-manual/17-numpy.html
  - ref: https://numpy.org/doc/stable/user/absolute_beginners.html
  - ejercicio: deep-ml-2
  - ejercicio: deep-ml-70
  - ejercicio: deep-ml-1233
  - ejercicio: deep-ml-4
  - ejercicio: deep-ml-55

- Git `clave` `#control-de-versiones`
  Versionar código, experimentos y colaborar mediante ramas y revisiones de cambios.
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo
  - ref: https://missing.csail.mit.edu/2026/version-control/
  - ejercicio: github-skills-introduction-to-github
  - ejercicio: github-skills-review-pull-requests

## Matemáticas y estadística

- Álgebra lineal `clave` `#matemáticas-y-estadística`
  Aplicar matrices, vectores, normas y descomposiciones para representar datos y capas de modelos.
  - ref: https://d2l.ai/chapter_preliminaries/linear-algebra.html
  - ejercicio: deep-ml-1
  - ejercicio: deep-ml-2
  - ejercicio: deep-ml-9
  - ejercicio: deep-ml-6
  - ejercicio: deep-ml-28

- Cálculo y optimización `clave` `#matemáticas-y-estadística`
  Calcular derivadas parciales, regla de la cadena y descenso de gradiente para ajustar parámetros.
  - ref: https://phuijse.github.io/PythonBook/contents/calculus/optimization.html
  - ref: https://d2l.ai/chapter_optimization/sgd.html
  - ejercicio: deep-ml-15
  - ejercicio: deep-ml-25
  - ejercicio: deep-ml-26

- Probabilidad `clave` `#matemáticas-y-estadística`
  Modelar incertidumbre, verosimilitud y probabilidades condicionales para clasificar y calibrar salidas.
  - ref: https://seeing-theory.brown.edu/es.html
  - ref: https://d2l.ai/chapter_preliminaries/probability.html
  - ejercicio: deep-ml-78
  - ejercicio: deep-ml-336

## Fundamentos de Machine Learning

- Aprendizaje automático `clave` `#aprendizaje-automático`
  Plantear problemas supervisados, elegir métricas base y regularizar para mejorar la generalización.
  - ref: https://developers.google.com/machine-learning/crash-course?hl=es-419
  - ref: https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF
  - ejercicio: deep-ml-14
  - ejercicio: deep-ml-104
  - ejercicio: deep-ml-43
  - ejercicio: deep-ml-18

- Particiones y fugas `clave` `#evaluación-y-despliegue-de-modelos`
  Separar conjuntos de entrenamiento, validación y prueba sin filtrar información del futuro ni de grupos compartidos.
  - ref: https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets?hl=es-419
  - ejercicio: deep-ml-1058
  - ejercicio: deep-ml-1359

- Pérdidas y optimización `clave` `#aprendizaje-automático`
  Ajustar parámetros mediante funciones de pérdida y controlar el sobreajuste con decaimiento de pesos.
  - ref: https://d2l.ai/chapter_linear-regression/weight-decay.html
  - ejercicio: deep-ml-15
  - ejercicio: deep-ml-43

## Redes neuronales

- PyTorch `clave` `#redes-neuronales`
  Construir y entrenar redes neuronales con tensores, autograd y minilotes en PyTorch.
  - ref: https://www.youtube.com/watch?v=HJOEDy0c3vI
  - ref: https://www.learnpytorch.io/01_pytorch_workflow/
  - ejercicio: deep-ml-1220
  - ejercicio: deep-ml-25
  - ejercicio: deep-ml-26

- Entrenamiento y regularización `clave` `#redes-neuronales`
  Diagnosticar retropropagación, tasas de aprendizaje, normalización y regularización en entrenamientos profundos.
  - ref: https://d2l.ai/chapter_multilayer-perceptrons/backprop.html
  - ref: https://github.com/eslopezag/estud-ia-labs
  - ejercicio: deep-ml-25
  - ejercicio: deep-ml-26

## Evaluación de modelos

- Métricas `clave` `#evaluación-y-despliegue-de-modelos`
  Elegir precisión, recall, F1, AUC o error según el costo real de cada tipo de fallo.
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html
  - ejercicio: deep-ml-36
  - ejercicio: deep-ml-75
  - ejercicio: deep-ml-77

- Análisis de errores `clave` `#evaluación-y-despliegue-de-modelos`
  Inspeccionar fallos por segmento y comparar contra referencias simples antes de iterar la arquitectura.
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-3-troubleshooting-and-testing/
  - ejercicio: deep-ml-75
  - ejercicio: deep-ml-77

- Calibración `clave` `#evaluación-y-despliegue-de-modelos`
  Ajustar umbrales y probabilidades predichas para respaldar decisiones consistentes en producción.
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html

## Despliegue y MLOps

- FastAPI y Docker `clave` `#entrega-de-software`
  Servir inferencias tras una API validada y empaquetar dependencias en contenedores reproducibles.
  - ref: https://www.youtube.com/watch?v=_y9qQZXE24A
  - ref: https://fastapi.tiangolo.com/deployment/docker/
  - ejercicio: tutorials-center-fastapi-todo
  - ejercicio: docker-compose

- MLflow y DVC `clave` `#operaciones-de-aprendizaje-automático`
  Registrar parámetros, artefactos y versiones de datos para reproducir cada experimento.
  - ref: https://mlflow.org/docs/latest/ml/tracking/
  - ejercicio: deep-ml-1359

- Monitoreo `clave` `#operaciones-de-aprendizaje-automático`
  Vigilar latencia, errores y deriva de datos para detectar degradación en modelos desplegados.
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/05-monitoring/README.md
  - ejercicio: dtc-mlops-monitoring
