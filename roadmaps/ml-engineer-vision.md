# ML Engineer (Visión)
<!-- color: #ff9e6b -->
<!-- robot: gafas | camara -->
<!-- recursos: seleccionados -->

Entrena, evalúa y despliega modelos que interpretan imágenes y video

> ruta orientada a los perfiles de Computer Vision Engineer y ML Engineer (Vision), desde los fundamentos hasta producción

## Programación

- Python `clave` `#programación`
  código modular, entornos y tests
  - ref: https://programming-25.mooc.fi/part-7/
  - ref: https://docs.python.org/es/3/tutorial/
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-3-troubleshooting-and-testing/

- NumPy `clave` `#programación-científica`
  imágenes como matrices y operaciones vectorizadas
  - ref: https://aprendeconalf.es/python-manual/17-numpy.html
  - ref: https://numpy.org/doc/stable/user/absolute_beginners.html
  - ref: https://scikit-image.org/docs/stable/user_guide/data_types.html

- Git `#control-de-versiones`
  versionar el código y trabajar en equipo
  - ref: https://git-scm.com/book/es/v2
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo

## Matemáticas

- Álgebra lineal `clave` `#matemáticas-y-estadística`
  matrices, tensores y transformaciones
  - ref: https://d2l.ai/chapter_preliminaries/linear-algebra.html
  - ref: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-16-projection-matrices-and-least-squares/
  - ref: https://mml-book.github.io/

- Cálculo y optimización `clave`
  gradientes, regla de la cadena y descenso de gradiente
  - ref: https://phuijse.github.io/PythonBook/contents/calculus/optimization.html
  - ref: https://cs231n.github.io/optimization-2/
  - ref: https://d2l.ai/chapter_optimization/sgd.html

- Aprendizaje automático `clave` `#aprendizaje-automático`
  funciones de pérdida, generalización y sobreajuste
  Compara pérdidas, regulariza el clasificador y ajusta el preprocesamiento solo con entrenamiento.
  - ref: https://www.statlearning.com
  - ref: https://d2l.ai/chapter_linear-classification/softmax-regression.html
  - ref: https://d2l.ai/chapter_linear-regression/weight-decay.html
  - ref: https://scikit-learn.org/stable/common_pitfalls.html
  - ref: https://d2l.ai/chapter_preliminaries/probability.html

## Procesamiento de imágenes

- OpenCV `clave` `#visión-por-computador`
  leer, transformar y procesar imágenes y video
  - ref: https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html
  - ref: https://umh1782.umh.es/python/
  - ref: https://www.youtube.com/watch?v=oXlwWbU8l2o

- Representación de imágenes `clave`
  píxeles, canales RGB, HSV y escala de grises
  - ref: https://visionbook.mit.edu/color.html
  - ref: https://scikit-image.org/docs/stable/user_guide/data_types.html
  - ref: https://docs.opencv.org/4.x/df/d9d/tutorial_py_colorspaces.html

- Filtros y transformaciones `clave` `#visión-por-computador`
  convoluciones, bordes, interpolación y cambios geométricos
  - ref: https://visionbook.mit.edu/linear_image_filtering.html
  - ref: https://docs.opencv.org/4.x/d4/d13/tutorial_py_filtering.html
  - ref: https://docs.opencv.org/4.x/da/d6e/tutorial_py_geometric_transformations.html

- Visión clásica
  umbralización, operaciones morfológicas y descriptores
  - ref: https://docs.opencv.org/4.x/d9/d61/tutorial_py_morphological_ops.html
  - ref: https://docs.opencv.org/4.x/d4/d13/tutorial_py_filtering.html

## Redes neuronales

- PyTorch `clave` `#redes-neuronales`
  tensores, autograd, DataLoader y bucles de entrenamiento
  Implementa un bucle con tensores, autograd y minilotes. Replica un paso con GradientTape para reconocer el mismo cálculo en TensorFlow.
  - ref: https://www.learnpytorch.io/01_pytorch_workflow/
  - ref: https://www.tensorflow.org/tutorials/customization/custom_training_walkthrough?hl=es-419
  - ref: https://github.com/eslopezag/estud-ia-labs
  - ref: https://www.youtube.com/watch?v=HJOEDy0c3vI

- CNN y ResNet `clave`
  convoluciones, pooling y conexiones residuales
  - ref: https://d2l.ai/chapter_convolutional-neural-networks/conv-layer.html
  - ref: https://d2l.ai/chapter_convolutional-modern/resnet.html
  - ref: https://cs231n.github.io/assignments2026/assignment2/

- Transfer learning `clave` `#visión-por-computador`
  ajustar modelos preentrenados a nuevos datos
  - ref: https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial
  - ref: https://www.tensorflow.org/tutorials/images/transfer_learning?hl=es-419

## Visión por computador

- Clasificación `clave` `#visión-por-computador`
  identificar qué aparece en una imagen
  - ref: https://www.learnpytorch.io/03_pytorch_computer_vision/
  - ref: https://www.tensorflow.org/tutorials/images/classification?hl=es-419
  - ref: https://d2l.ai/chapter_linear-classification/softmax-regression.html

- Clasificación multiclase y multietiqueta `clave` `#visión-por-computador`
  adapta la salida y la pérdida al tipo de etiqueta y trata ejemplos desbalanceados
  Distingue softmax para clases excluyentes de logits independientes y entropía binaria para etiquetas simultáneas.
  - ref: https://www.learnpytorch.io/02_pytorch_classification/
  - ref: https://docs.pytorch.org/docs/stable/generated/torch.nn.BCEWithLogitsLoss.html
  - ref: https://www.tensorflow.org/tutorials/structured_data/imbalanced_data?hl=es-419

- Calibración del clasificador `clave` `#evaluación-y-despliegue-de-modelos`
  revisa probabilidades y umbrales con datos de validación y errores por clase
  - ref: https://scikit-learn.org/stable/auto_examples/calibration/plot_calibration_curve.html
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html
  - ref: https://scikit-learn.org/stable/modules/calibration.html

## Detección y segmentación

- Detección de objetos `clave` `#visión-por-computador`
  localizar objetos con YOLO, Faster R-CNN o DETR; cajas y NMS cuando corresponda
  - ref: https://cs231n.stanford.edu/slides/2026/lecture_9.pdf
  - ref: https://d2l.ai/chapter_computer-vision/bounding-box.html
  - ref: https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html

- Segmentación `clave` `#visión-por-computador`
  máscaras semánticas y por instancia; U-Net y Mask R-CNN
  Implementa una máscara semántica y compárala con las máscaras por instancia de Mask R-CNN.
  - ref: https://cs231n.stanford.edu/slides/2026/lecture_9.pdf
  - ref: https://d2l.ai/chapter_computer-vision/fcn.html
  - ref: https://www.tensorflow.org/tutorials/images/segmentation?hl=es-419
  - ref: https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html

- Postprocesamiento y geometría `clave` `#visión-por-computador`
  verifica coordenadas, transformaciones, máscaras y supresión de detecciones duplicadas
  - ref: https://d2l.ai/chapter_computer-vision/anchor.html
  - ref: https://d2l.ai/chapter_computer-vision/bounding-box.html
  - ref: https://docs.voxel51.com/tutorials/evaluate_detections.html

## Datos y evaluación

- Etiquetado y calidad `clave`
  cajas, máscaras, clases desbalanceadas y formatos COCO y YOLO
  - ref: https://docs.cvat.ai/docs/workspace/tasks-page/
  - ref: https://docs.cvat.ai/docs/dataset_management/formats/format-coco/

- Partición y aumentación `clave` `#evaluación-y-despliegue-de-modelos`
  divide por escena o fuente para limitar fugas y aplica aumentación solo al entrenamiento
  Agrupa secuencias de una cámara o escena antes de separar los datos y comprueba que las transformaciones también actualizan cajas y máscaras.
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cv_indices.html
  - ref: https://scikit-learn.org/stable/common_pitfalls.html
  - ref: https://d2l.ai/chapter_computer-vision/image-augmentation.html

- Métricas `clave` `#evaluación-y-despliegue-de-modelos`
  usa F1 por clase, mAP para detección e IoU o Dice para segmentación según el objetivo
  - ref: https://lightning.ai/docs/torchmetrics/stable/detection/mean_average_precision.html
  - ref: https://lightning.ai/docs/torchmetrics/stable/classification/jaccard_index.html
  - ref: https://docs.voxel51.com/tutorials/evaluate_detections.html
  - ref: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html

- Análisis de errores `clave`
  revisar falsos positivos, falsos negativos y desempeño por iluminación, cámara y clase; fijar umbrales con validación
  - ref: https://docs.voxel51.com/tutorials/evaluate_detections.html
  - ref: https://lightning.ai/docs/torchmetrics/stable/detection/mean_average_precision.html

## Video y seguimiento

- Video y tracking `clave`
  mantener la identidad de objetos entre cuadros con ByteTrack o BoT-SORT
  - ref: https://arxiv.org/abs/2110.06864
  - ref: https://docs.ultralytics.com/modes/track/

- Asociación y persistencia de identidades `clave` `#visión-por-computador`
  compara asociación por movimiento y apariencia, y revisa oclusiones y cambios de identidad
  - ref: https://arxiv.org/abs/2110.06864
  - ref: https://arxiv.org/abs/1703.07402

- Evaluación de trayectorias `clave` `#visión-por-computador`
  mide consistencia de identidades, pérdidas de seguimiento y latencia por fotograma
  Compara IDF1 y HOTA y desglosa fallos de asociación, detección y localización por secuencia.
  - ref: https://arxiv.org/abs/2009.07736
  - ref: https://github.com/JonathonLuiten/TrackEval

## Visión avanzada

- Vision Transformers (ViT) `opcional`
  atención y parches de imagen
  - ref: https://d2l.ai/chapter_attention-mechanisms-and-transformers/vision-transformer.html

- Modelos fundacionales y multimodales `opcional`
  segmentación guiada con SAM y representaciones de imagen y texto con CLIP
  - ref: https://github.com/facebookresearch/sam2
  - ref: https://github.com/openai/CLIP
  - ref: https://cs231n.github.io/assignments2026/assignment3/

- Adaptación a un dominio `opcional` `#visión-por-computador`
  compara un modelo preentrenado y un ajuste ligero con imágenes de un dominio nuevo
  - ref: https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial
  - ref: https://course.fast.ai/

## Despliegue

- ONNX y ONNX Runtime `clave` `#evaluación-y-despliegue-de-modelos`
  exportar modelos y comprobar que sus predicciones se conservan
  Compara las salidas del modelo original y del exportado sobre entradas representativas antes de medir rendimiento.
  - ref: https://docs.pytorch.org/tutorials/beginner/onnx/export_simple_model_to_onnx_tutorial.html
  - ref: https://onnxruntime.ai/docs/get-started/with-python.html

- Optimización de inferencia `clave` `#evaluación-y-despliegue-de-modelos`
  mide latencia, memoria y precisión antes y después de cuantizar, ajustar lotes o cambiar resolución
  - ref: https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html
  - ref: https://onnxruntime.ai/docs/performance/tune-performance/

- FastAPI y Docker `clave` `#entrega-de-software`
  servir imágenes por API, validar entradas y empaquetar el modelo con su preprocesamiento
  - ref: https://www.youtube.com/watch?v=_y9qQZXE24A
  - ref: https://fastapi.tiangolo.com/deployment/docker/

- TensorRT y Edge `opcional`
  optimizar para GPUs NVIDIA o dispositivos con recursos limitados
  - ref: https://docs.nvidia.com/deeplearning/tensorrt/latest/performance/best-practices.html
  - ref: https://onnxruntime.ai/docs/performance/tune-performance/

## MLOps

- MLflow y DVC `#operaciones-de-aprendizaje-automático`
  registrar experimentos, versiones de datos y modelos reproducibles
  - ref: https://mlflow.org/docs/latest/ml/tracking/
  - ref: https://doc.dvc.org/start

- Tests y monitoreo `clave` `#operaciones-de-aprendizaje-automático`
  probar el pipeline de inferencia, vigilar latencia y detectar cambios de iluminación, cámaras o distribución de imágenes
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-3-troubleshooting-and-testing/
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-6-continual-learning/
  - ref: https://docs.evidentlyai.com/metrics/explainer_drift

- Regresión y despliegue gradual `clave` `#operaciones-de-aprendizaje-automático`
  compara contra una versión estable y usa pruebas y alertas para decidir una reversión
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-5-deployment/
  - ref: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/deployment.html
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-3-troubleshooting-and-testing/

## Proyecto

- Clasificador de imágenes reproducible `clave` `#visión-por-computador`
  Inicial. Entrena una referencia, valida en imágenes de otra fuente y publica un informe de errores por clase.
  - ref: https://cs231n.github.io/assignments2026/assignment1/
  - ref: https://www.learnpytorch.io/03_pytorch_computer_vision/
  - ref: https://www.tensorflow.org/tutorials/images/classification?hl=es-419

- Detector en tiempo real `clave`
  Integrador. Entrena un detector, incorpora seguimiento y publica resultados de mAP, persistencia de identidades y latencia.
  - ref: https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html
  - ref: https://arxiv.org/abs/2110.06864
  - ref: https://github.com/JonathonLuiten/TrackEval
  - ref: https://universe.roboflow.com/

- Inspección visual industrial `opcional`
  Avanzado. Compara detección de anomalías y segmentación, exporta el modelo y documenta compromisos entre cobertura y costo de inferencia.
  - ref: https://www.mvtec.com/research-teaching/datasets/mvtec-ad
  - ref: https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html

## A postularse

- Entrevistas `opcional`
  Python, deep learning, métricas de visión y diseño de sistemas de ML con restricciones de latencia
  - [Machine Learning Interviews — Chip Huyen](https://huyenchip.com/ml-interviews-book/) `Libro` - `Inglés`
  - [Machine Learning Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqYX7O5cjHeWHzH2jzQqWg5) `Video` - `Inglés`
