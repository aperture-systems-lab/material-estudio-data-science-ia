# ML Engineer (Visión)
<!-- color: #ff9e6b -->
<!-- robot: gafas | camara -->

Entrena, evalúa y despliega modelos que interpretan imágenes y video

> ruta orientada a los perfiles de Computer Vision Engineer y ML Engineer (Vision), desde los fundamentos hasta producción

## Programación

- Python `clave` `#programación`
  código modular, entornos y tests
- NumPy `clave` `#programación-científica`
  imágenes como matrices y operaciones vectorizadas
- Git `#control-de-versiones`
  versionar el código y trabajar en equipo

## Matemáticas

- Álgebra lineal `clave` `#matemáticas-y-estadística`
  matrices, tensores y transformaciones
- Cálculo y optimización `clave`
  gradientes, regla de la cadena y descenso de gradiente
  - ref: https://mml-book.github.io/
- Aprendizaje automático `clave` `#aprendizaje-automático`
  funciones de pérdida, generalización y sobreajuste
  - [CS231n — apuntes de Stanford](https://cs231n.github.io/) `Sitio` - `Inglés`

## Procesamiento de imágenes

- OpenCV `clave` `#visión-por-computador`
  leer, transformar y procesar imágenes y video
  - [OpenCV — Get Started](https://opencv.org/get-started/) `Sitio` - `Inglés`
  - [OpenCV Course — freeCodeCamp](https://www.youtube.com/watch?v=oXlwWbU8l2o) `Video` - `Inglés`
- Representación de imágenes `clave`
  píxeles, canales RGB, HSV y escala de grises
  - ref: https://scikit-image.org/docs/stable/user_guide/transforming_image_data.html
- Filtros y transformaciones `clave` `#visión-por-computador`
  convoluciones, bordes, interpolación y cambios geométricos
- Visión clásica
  umbralización, operaciones morfológicas y descriptores
  - [OpenCV — Get Started](https://opencv.org/get-started/) `Sitio` - `Inglés`

## Redes neuronales

- PyTorch `clave` `#redes-neuronales`
  tensores, autograd, DataLoader y bucles de entrenamiento
  - [Learn PyTorch for Deep Learning — Daniel Bourke](https://www.learnpytorch.io/) `Curso` - `Inglés`
  - ref: https://github.com/eslopezag/estud-ia-labs
- CNN y ResNet `clave`
  convoluciones, pooling y conexiones residuales
  - [Stanford CS231n: Deep Learning for Computer Vision](https://cs231n.stanford.edu/schedule.html) `Curso` - `Inglés`
- Transfer learning `clave` `#visión-por-computador`
  ajustar modelos preentrenados a nuevos datos
  - [Transfer Learning for Computer Vision — PyTorch](https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial) `Sitio` - `Inglés`

## Visión por computador

- Clasificación `clave` `#visión-por-computador`
  identificar qué aparece en una imagen
  - [Community Computer Vision Course — Hugging Face](https://huggingface.co/learn/computer-vision-course/en/unit0/welcome/welcome) `Curso` - `Inglés`
- Clasificación multiclase y multietiqueta `clave` `#visión-por-computador`
  adapta la salida y la pérdida al tipo de etiqueta y trata ejemplos desbalanceados
- Calibración del clasificador `clave` `#evaluación-y-despliegue-de-modelos`
  revisa probabilidades y umbrales con datos de validación y errores por clase

## Detección y segmentación

- Detección de objetos `clave` `#visión-por-computador`
  localizar objetos con YOLO, Faster R-CNN o DETR; cajas y NMS cuando corresponda
  - [Ultralytics — Guías de YOLO](https://docs.ultralytics.com/es/guides) `Sitio` - `Español`
- Segmentación `clave` `#visión-por-computador`
  máscaras semánticas y por instancia; U-Net y Mask R-CNN
  - [TorchVision Object Detection Finetuning Tutorial — PyTorch](https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial) `Sitio` - `Inglés`
- Postprocesamiento y geometría `clave` `#visión-por-computador`
  verifica coordenadas, transformaciones, máscaras y supresión de detecciones duplicadas

## Datos y evaluación

- Etiquetado y calidad `clave`
  cajas, máscaras, clases desbalanceadas y formatos COCO y YOLO
  - [CVAT — Documentación](https://docs.cvat.ai/docs/) `Sitio` - `Inglés`
- Partición y aumentación `clave` `#evaluación-y-despliegue-de-modelos`
  divide por escena o fuente para limitar fugas y aplica aumentación solo al entrenamiento
- Métricas `clave` `#evaluación-y-despliegue-de-modelos`
  usa F1 por clase, mAP para detección e IoU o Dice para segmentación según el objetivo
  - [Ultralytics — Guías de evaluación de modelos](https://docs.ultralytics.com/guides) `Sitio` - `Inglés`
- Análisis de errores `clave`
  revisar falsos positivos, falsos negativos y desempeño por iluminación, cámara y clase; fijar umbrales con validación
  - ref: https://docs.voxel51.com/tutorials/evaluate_detections.html

## Video y seguimiento

- Video y tracking `clave`
  mantener la identidad de objetos entre cuadros con ByteTrack o BoT-SORT
  - [Ultralytics — Multi-Object Tracking](https://docs.ultralytics.com/modes/track/) `Sitio` - `Inglés`
- Asociación y persistencia de identidades `clave` `#visión-por-computador`
  compara asociación por movimiento y apariencia, y revisa oclusiones y cambios de identidad
- Evaluación de trayectorias `clave` `#visión-por-computador`
  mide consistencia de identidades, pérdidas de seguimiento y latencia por fotograma

## Visión avanzada

- Vision Transformers (ViT) `opcional`
  atención y parches de imagen
  - [Community Computer Vision Course — Hugging Face (código y materiales)](https://github.com/huggingface/computer-vision-course) `Repo` - `Inglés`
- Modelos fundacionales y multimodales `opcional`
  segmentación guiada con SAM y representaciones de imagen y texto con CLIP
  - [SAM 2 — Meta](https://github.com/facebookresearch/sam2) `Repo` - `Inglés`
  - [CLIP — OpenAI](https://github.com/openai/CLIP) `Repo` - `Inglés`
- Adaptación a un dominio `opcional` `#visión-por-computador`
  compara un modelo preentrenado y un ajuste ligero con imágenes de un dominio nuevo

## Despliegue

- ONNX y ONNX Runtime `clave` `#evaluación-y-despliegue-de-modelos`
  exportar modelos y comprobar que sus predicciones se conservan
  - [ONNX Runtime — Get Started with Python](https://onnxruntime.ai/docs/get-started/with-python.html) `Sitio` - `Inglés`
- Optimización de inferencia `clave` `#evaluación-y-despliegue-de-modelos`
  mide latencia, memoria y precisión antes y después de cuantizar, ajustar lotes o cambiar resolución
  - [ONNX Runtime — Quantize ONNX models](https://onnxruntime.ai/docs/how-to/quantization.html) `Sitio` - `Inglés`
- FastAPI y Docker `clave` `#entrega-de-software`
  servir imágenes por API, validar entradas y empaquetar el modelo con su preprocesamiento
  - [Curso de Python para backend con FastAPI — MoureDev](https://www.youtube.com/watch?v=_y9qQZXE24A) `Video` - `Español`
  - [Docker de novato a pro — Pelado Nerd](https://www.youtube.com/watch?v=CV_Uf3Dq-EU) `Video` - `Español`
- TensorRT y Edge `opcional`
  optimizar para GPUs NVIDIA o dispositivos con recursos limitados
  - [NVIDIA TensorRT — Best Practices](https://docs.nvidia.com/deeplearning/tensorrt/latest/performance/best-practices.html) `Sitio` - `Inglés`

## MLOps

- MLflow y DVC `#operaciones-de-aprendizaje-automático`
  registrar experimentos, versiones de datos y modelos reproducibles
  - [DVC — Get Started](https://dvc.org/doc/start) `Sitio` - `Inglés`
- Tests y monitoreo `clave` `#operaciones-de-aprendizaje-automático`
  probar el pipeline de inferencia, vigilar latencia y detectar cambios de iluminación, cámaras o distribución de imágenes
  - [Full Stack Deep Learning (2022)](https://fullstackdeeplearning.com/course/2022/) `Curso` - `Inglés`
- Regresión y despliegue gradual `clave` `#operaciones-de-aprendizaje-automático`
  compara contra una versión estable y usa pruebas y alertas para decidir una reversión

## Proyecto

- Clasificador de imágenes reproducible `clave` `#visión-por-computador`
  Inicial. Entrena una referencia, valida en imágenes de otra fuente y publica un informe de errores por clase.
- Detector en tiempo real `clave`
  Integrador. Entrena un detector, incorpora seguimiento y publica resultados de mAP, persistencia de identidades y latencia.
  - [Roboflow Notebooks](https://github.com/roboflow/notebooks) `Repo` - `Inglés`
  - [Roboflow Universe](https://universe.roboflow.com/) `Sitio` - `Inglés`
- Inspección visual industrial `opcional`
  Avanzado. Compara detección de anomalías y segmentación, exporta el modelo y documenta compromisos entre cobertura y costo de inferencia.
  - [MVTec AD — dataset de detección de anomalías](https://www.mvtec.com/research-teaching/datasets/mvtec-ad) `Sitio` - `Inglés`

## A postularse

- Entrevistas `opcional`
  Python, deep learning, métricas de visión y diseño de sistemas de ML con restricciones de latencia
  - [Machine Learning Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqYX7O5cjHeWHzH2jzQqWg5) `Video` - `Inglés`
  - [Machine Learning Interviews — Chip Huyen](https://huyenchip.com/ml-interviews-book/) `Libro` - `Inglés`
