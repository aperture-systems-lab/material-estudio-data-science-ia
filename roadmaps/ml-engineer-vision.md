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
- OpenCV `clave` `#visión-por-computador`
  leer, transformar y procesar imágenes y video
  - [OpenCV — Get Started](https://opencv.org/get-started/) `Sitio` - `Inglés`
  - [OpenCV Course — freeCodeCamp](https://www.youtube.com/watch?v=oXlwWbU8l2o) `Video` - `Inglés`

## Matemáticas

- Álgebra lineal `clave` `#matemáticas-y-estadística`
  matrices, tensores y transformaciones
- Cálculo y optimización `clave`
  gradientes, regla de la cadena y descenso de gradiente
- Aprendizaje automático `clave` `#aprendizaje-automático`
  funciones de pérdida, generalización y sobreajuste
  - [CS231n — apuntes de Stanford](https://cs231n.github.io/) `Sitio` - `Inglés`

## Procesamiento de imágenes

- Representación de imágenes `clave`
  píxeles, canales RGB, HSV y escala de grises
- Filtros y transformaciones `clave` `#visión-por-computador`
  convoluciones, bordes, interpolación y cambios geométricos
- Visión clásica
  umbralización, operaciones morfológicas y descriptores
  - [OpenCV — Get Started](https://opencv.org/get-started/) `Sitio` - `Inglés`

## Redes neuronales

- PyTorch `clave` `#redes-neuronales`
  tensores, autograd, DataLoader y bucles de entrenamiento
  - [Learn PyTorch for Deep Learning — Daniel Bourke](https://www.learnpytorch.io/) `Curso` - `Inglés`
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
- Detección de objetos `clave` `#visión-por-computador`
  localizar objetos con YOLO, Faster R-CNN o DETR; cajas y NMS cuando corresponda
  - [Ultralytics — Guías de YOLO](https://docs.ultralytics.com/es/guides) `Sitio` - `Español`
- Segmentación `clave` `#visión-por-computador`
  máscaras semánticas y por instancia; U-Net y Mask R-CNN
  - [TorchVision Object Detection Finetuning Tutorial — PyTorch](https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial) `Sitio` - `Inglés`

## Datos y evaluación

- Etiquetado y calidad `clave`
  cajas, máscaras, clases desbalanceadas y formatos COCO y YOLO
  - [CVAT — Documentación](https://docs.cvat.ai/docs/) `Sitio` - `Inglés`
- Partición y aumentación `clave` `#evaluación-y-despliegue-de-modelos`
  separar entrenamiento, validación y prueba por origen cuando corresponda; aumentar solo entrenamiento y transformar las etiquetas junto a las imágenes
- Métricas `clave` `#evaluación-y-despliegue-de-modelos`
  F1 para clasificación, IoU y mAP para detección, mIoU y Dice para segmentación
  - [Ultralytics — Guías de evaluación de modelos](https://docs.ultralytics.com/guides) `Sitio` - `Inglés`
- Análisis de errores `clave`
  revisar falsos positivos, falsos negativos y desempeño por iluminación, cámara y clase; fijar umbrales con validación

## Visión avanzada

- Vision Transformers (ViT)
  atención y parches de imagen
  - [Community Computer Vision Course — Hugging Face (código y materiales)](https://github.com/huggingface/computer-vision-course) `Repo` - `Inglés`
- Video y tracking
  mantener la identidad de objetos entre cuadros con ByteTrack o BoT-SORT
  - [Ultralytics — Multi-Object Tracking](https://docs.ultralytics.com/modes/track/) `Sitio` - `Inglés`
- Modelos fundacionales y multimodales `opcional`
  segmentación guiada con SAM y representaciones de imagen y texto con CLIP
  - [SAM 2 — Meta](https://github.com/facebookresearch/sam2) `Repo` - `Inglés`
  - [CLIP — OpenAI](https://github.com/openai/CLIP) `Repo` - `Inglés`

## Despliegue

- ONNX y ONNX Runtime `clave` `#evaluación-y-despliegue-de-modelos`
  exportar modelos y comprobar que sus predicciones se conservan
  - [ONNX Runtime — Get Started with Python](https://onnxruntime.ai/docs/get-started/with-python.html) `Sitio` - `Inglés`
- Optimización de inferencia `clave` `#evaluación-y-despliegue-de-modelos`
  medir latencia, FPS, memoria y calidad antes y después de optimizar; FP16 e INT8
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

## Proyecto

- Detector en tiempo real `clave`
  etiquetar un dataset propio, entrenar un detector, reportar mAP, exportar a ONNX y medir FPS y latencia en el dispositivo elegido; servir con FastAPI y Docker
  - [Roboflow Notebooks](https://github.com/roboflow/notebooks) `Repo` - `Inglés`
  - [Roboflow Universe](https://universe.roboflow.com/) `Sitio` - `Inglés`
- Inspección visual industrial `opcional`
  detectar y localizar defectos, comparar métodos y analizar los errores
  - [MVTec AD — dataset de detección de anomalías](https://www.mvtec.com/research-teaching/datasets/mvtec-ad) `Sitio` - `Inglés`

## A postularse

- Entrevistas
  Python, deep learning, métricas de visión y diseño de sistemas de ML con restricciones de latencia
  - [Machine Learning Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqYX7O5cjHeWHzH2jzQqWg5) `Video` - `Inglés`
  - [Machine Learning Interviews — Chip Huyen](https://huyenchip.com/ml-interviews-book/) `Libro` - `Inglés`
