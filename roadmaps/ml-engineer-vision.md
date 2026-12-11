# ML Engineer (Visión)
<!-- color: #ff9e6b -->
<!-- robot: gafas | camara -->
<!-- recursos: seleccionados -->

Entrena, evalúa y despliega modelos que interpretan imágenes y video

> ruta orientada a los perfiles de Computer Vision Engineer y ML Engineer (Vision), desde los fundamentos hasta producción

## Programación

- Python `clave` `#programación`
  Organizar código modular, entornos y pruebas para construir flujos de visión reproducibles.
  - ref: https://programming-25.mooc.fi/part-7/
  - ref: https://programming-25.mooc.fi/

- NumPy `clave` `#programación-científica`
  Representar imágenes como matrices y procesarlas mediante operaciones vectorizadas.
  - ref: https://aprendeconalf.es/python-manual/17-numpy.html
  - ref: https://numpy.org/doc/stable/user/absolute_beginners.html
  - ref: https://scikit-image.org/docs/stable/user_guide/data_types.html
  - ejercicio: deep-ml-1465

- Git `#control-de-versiones`
  versionar el código y trabajar en equipo
  - ref: https://git-scm.com/book/es/v2
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo

## Matemáticas

- Álgebra lineal `clave` `#matemáticas-y-estadística`
  Usar matrices y tensores para representar imágenes y aplicar transformaciones espaciales.
  - ref: https://d2l.ai/chapter_preliminaries/linear-algebra.html
  - ref: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-16-projection-matrices-and-least-squares/
  - ref: https://mml-book.github.io/
  - ref: https://visionbook.mit.edu/homogeneous_coordinates.html
  - ejercicio: deep-ml-1
  - ejercicio: deep-ml-9
  - ejercicio: deep-ml-6
  - ejercicio: deep-ml-28

- Cálculo y optimización `clave`
  Calcular gradientes mediante la regla de la cadena para ajustar modelos por descenso de gradiente.
  - ref: https://phuijse.github.io/PythonBook/contents/calculus/optimization.html
  - ref: https://cs231n.github.io/optimization-2/
  - ref: https://d2l.ai/chapter_optimization/sgd.html
  - ejercicio: deep-ml-15
  - ejercicio: deep-ml-25
  - ejercicio: deep-ml-26

- Aprendizaje automático `clave` `#aprendizaje-automático`
  Elegir pérdidas y aplicar regularización para mejorar la generalización de un clasificador.
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch03-linreg-lab.html
  - ref: https://scikit-learn.org/stable/common_pitfalls.html
  - ref: https://d2l.ai/chapter_linear-regression/weight-decay.html
  - ejercicio: deep-ml-14
  - ejercicio: deep-ml-104
  - ejercicio: deep-ml-18

## Procesamiento de imágenes

- OpenCV `clave` `#visión-por-computador`
  leer, transformar y procesar imágenes y video
  - ref: https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html
  - ref: https://umh1782.umh.es/python/
  - ref: https://www.youtube.com/watch?v=oXlwWbU8l2o

- Representación de imágenes `clave`
  Representar píxeles y convertir entre RGB, HSV y escala de grises según la tarea.
  - ref: https://visionbook.mit.edu/color.html
  - ref: https://scikit-image.org/docs/stable/user_guide/data_types.html
  - ref: https://docs.opencv.org/4.x/df/d9d/tutorial_py_colorspaces.html
  - ejercicio: deep-ml-70

- Filtros y transformaciones `clave` `#visión-por-computador`
  Aplicar convoluciones, interpolación y transformaciones geométricas para procesar imágenes y detectar bordes.
  - ref: https://visionbook.mit.edu/linear_image_filtering.html
  - ref: https://docs.opencv.org/4.x/d4/d13/tutorial_py_filtering.html
  - ref: https://docs.opencv.org/4.x/da/d6e/tutorial_py_geometric_transformations.html
  - ejercicio: deep-ml-1233

- Visión clásica
  Aplicar umbrales, operaciones morfológicas y descriptores para aislar estructuras en imágenes.
  - ref: https://docs.opencv.org/4.x/d9/d61/tutorial_py_morphological_ops.html
  - ref: https://docs.opencv.org/4.x/d4/d13/tutorial_py_filtering.html

## Redes neuronales

- PyTorch `clave` `#redes-neuronales`
  Entrenar redes con tensores, autograd y lotes de datos en PyTorch.
  - ref: https://www.learnpytorch.io/01_pytorch_workflow/
  - ref: https://github.com/eslopezag/estud-ia-labs
  - ref: https://www.youtube.com/watch?v=HJOEDy0c3vI
  - ejercicio: deep-ml-1220

- CNN y ResNet `clave`
  Extraer patrones espaciales con convoluciones, pooling y conexiones residuales.
  - ref: https://d2l.ai/chapter_convolutional-neural-networks/conv-layer.html
  - ref: https://d2l.ai/chapter_convolutional-modern/resnet.html
  - ref: https://cs231n.github.io/assignments2026/assignment2/
  - ejercicio: deep-ml-1233

- Transfer learning `clave` `#visión-por-computador`
  adaptar un modelo preentrenado a imágenes de un dominio nuevo
  - ref: https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial
  - ref: https://www.tensorflow.org/tutorials/images/transfer_learning?hl=es-419
  - ejercicio: deep-ml-1343

## Visión por computador

- Clasificación `clave` `#visión-por-computador`
  predecir la categoría de una imagen y evaluar los errores por clase
  - ref: https://www.learnpytorch.io/03_pytorch_computer_vision/
  - ref: https://www.tensorflow.org/tutorials/images/classification?hl=es-419
  - ref: https://d2l.ai/chapter_linear-classification/softmax-regression.html
  - ejercicio: deep-ml-23
  - ejercicio: deep-ml-75
  - ejercicio: deep-ml-77

- Clasificación multiclase y multietiqueta `clave` `#visión-por-computador`
  Elegir salidas y pérdidas para clases excluyentes o simultáneas, considerando su desbalance.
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
  Localizar objetos con YOLO, Faster R-CNN o DETR y consolidar detecciones cuando corresponda.
  - ref: https://cs231n.stanford.edu/slides/2026/lecture_9.pdf
  - ref: https://d2l.ai/chapter_computer-vision/bounding-box.html
  - ref: https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html

- Segmentación `clave` `#visión-por-computador`
  Distinguir máscaras semánticas y de instancia producidas por modelos como U-Net y Mask R-CNN.
  - ref: https://cs231n.stanford.edu/slides/2026/lecture_9.pdf
  - ref: https://d2l.ai/chapter_computer-vision/fcn.html
  - ref: https://www.tensorflow.org/tutorials/images/segmentation?hl=es-419
  - ref: https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html

- Postprocesamiento y geometría `clave` `#visión-por-computador`
  verifica coordenadas, transformaciones, máscaras y supresión de detecciones duplicadas
  - ref: https://d2l.ai/chapter_computer-vision/anchor.html
  - ref: https://d2l.ai/chapter_computer-vision/bounding-box.html
  - ref: https://docs.voxel51.com/tutorials/evaluate_detections.html
  - ejercicio: deep-ml-242

## Datos y evaluación

- Etiquetado y calidad `clave`
  Validar cajas, máscaras y equilibrio de clases en anotaciones COCO y YOLO.
  - ref: https://docs.cvat.ai/docs/workspace/tasks-page/
  - ref: https://docs.cvat.ai/docs/annotation/manual-annotation/shapes/shape-mode-basics/
  - ref: https://docs.cvat.ai/docs/dataset_management/formats/format-coco/

- Partición y aumentación `clave` `#evaluación-y-despliegue-de-modelos`
  Separar imágenes por escena o fuente y aplicar aumentación solo al entrenamiento.
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cv_indices.html
  - ref: https://scikit-learn.org/stable/common_pitfalls.html
  - ref: https://d2l.ai/chapter_computer-vision/image-augmentation.html
  - ejercicio: deep-ml-1058

- Métricas `clave` `#evaluación-y-despliegue-de-modelos`
  usa F1 por clase, mAP para detección e IoU o Dice para segmentación según el objetivo
  - ref: https://docs.voxel51.com/tutorials/evaluate_detections.html
  - ref: https://d2l.ai/chapter_computer-vision/anchor.html
  - ref: https://lightning.ai/docs/torchmetrics/stable/detection/mean_average_precision.html
  - ejercicio: deep-ml-36
  - ejercicio: deep-ml-75
  - ejercicio: deep-ml-77

- Análisis de errores `clave`
  Analizar falsos positivos y negativos por clase, iluminación y cámara para ajustar umbrales.
  - ref: https://docs.voxel51.com/tutorials/evaluate_detections.html
  - ref: https://lightning.ai/docs/torchmetrics/stable/detection/mean_average_precision.html

## Video y seguimiento

- Video y tracking `clave`
  mantener la identidad de objetos entre cuadros con ByteTrack o BoT-SORT
  - ref: https://arxiv.org/abs/2110.06864
  - ref: https://docs.ultralytics.com/modes/track/
  - ref: https://trackers.roboflow.com/latest/trackers/bytetrack/

- Asociación y persistencia de identidades `clave` `#visión-por-computador`
  compara asociación por movimiento y apariencia, y revisa oclusiones y cambios de identidad
  - ref: https://arxiv.org/abs/2110.06864
  - ref: https://arxiv.org/abs/1703.07402
  - ref: https://trackers.roboflow.com/latest/trackers/bytetrack/

- Evaluación de trayectorias `clave` `#visión-por-computador`
  Medir cambios de identidad, calidad de asociación y latencia por fotograma durante el seguimiento.
  - ref: https://arxiv.org/abs/2009.07736
  - ref: https://github.com/JonathonLuiten/TrackEval

## Visión avanzada

- Vision Transformers (ViT) `opcional`
  Modelar relaciones entre parches de imagen mediante mecanismos de atención.
  - ref: https://d2l.ai/chapter_attention-mechanisms-and-transformers/vision-transformer.html
  - ejercicio: deep-ml-53

- Modelos fundacionales y multimodales `opcional`
  Segmentar imágenes con SAM y relacionarlas con texto mediante representaciones de CLIP.
  - ref: https://github.com/facebookresearch/sam2
  - ref: https://github.com/openai/CLIP
  - ref: https://cs231n.github.io/assignments2026/assignment3/

- Adaptación a un dominio `opcional` `#visión-por-computador`
  compara un modelo preentrenado y un ajuste ligero con imágenes de un dominio nuevo
  - ref: https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial
  - ref: https://course.fast.ai/

## Despliegue

- ONNX y ONNX Runtime `clave` `#evaluación-y-despliegue-de-modelos`
  Exportar modelos a ONNX y verificar que la inferencia conserva las predicciones.
  - ref: https://docs.pytorch.org/tutorials/beginner/onnx/export_simple_model_to_onnx_tutorial.html
  - ref: https://onnxruntime.ai/docs/get-started/with-python.html

- Optimización de inferencia `clave` `#evaluación-y-despliegue-de-modelos`
  mide latencia, memoria y precisión antes y después de cuantizar, ajustar lotes o cambiar resolución
  - ref: https://onnxruntime.ai/docs/get-started/with-python.html
  - ref: https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html
  - ref: https://onnxruntime.ai/docs/performance/tune-performance/

- FastAPI y Docker `clave` `#entrega-de-software`
  Servir y validar imágenes mediante una API que empaquete el modelo y su preprocesamiento.
  - ref: https://www.youtube.com/watch?v=_y9qQZXE24A
  - ref: https://fastapi.tiangolo.com/deployment/docker/
  - ejercicio: tutorials-center-fastapi-todo
  - ejercicio: docker-compose

- TensorRT y Edge `opcional`
  optimizar para GPUs NVIDIA o dispositivos con recursos limitados
  - ref: https://docs.nvidia.com/deeplearning/tensorrt/latest/performance/best-practices.html
  - ref: https://onnxruntime.ai/docs/performance/tune-performance/

## MLOps

- MLflow y DVC `#operaciones-de-aprendizaje-automático`
  registrar experimentos, versiones de datos y modelos reproducibles
  - ref: https://mlflow.org/docs/latest/ml/tracking/
  - ref: https://doc.dvc.org/start
  - ejercicio: dtc-mlflow

- Tests y monitoreo `clave` `#operaciones-de-aprendizaje-automático`
  Probar la inferencia y vigilar latencia y cambios de iluminación o cámara.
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
  Entrenar un clasificador de referencia, validarlo con otra fuente y publicar errores por clase.
  - ref: https://cs231n.github.io/assignments2026/assignment1/
  - ref: https://www.learnpytorch.io/03_pytorch_computer_vision/
  - ref: https://www.tensorflow.org/tutorials/images/classification?hl=es-419

- Detector en tiempo real `clave`
  Entrenar un detector con seguimiento y publicar mAP, persistencia de identidades y latencia.
  - ref: https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html
  - ref: https://arxiv.org/abs/2110.06864
  - ref: https://github.com/JonathonLuiten/TrackEval
  - ref: https://universe.roboflow.com/

- Inspección visual industrial `opcional`
  Comparar detección y segmentación de defectos, exportar el modelo y medir cobertura y costo.
  - ref: https://www.mvtec.com/research-teaching/datasets/mvtec-ad
  - ref: https://docs.voxel51.com/tutorials/evaluate_detections.html
  - ref: https://onnxruntime.ai/docs/get-started/with-python.html
  - ref: https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html

## A postularse

- Entrevistas `opcional`
  Resolver ejercicios de Python, redes y métricas, y diseñar sistemas de visión con restricciones de latencia.
  - [Machine Learning Interviews — Chip Huyen](https://huyenchip.com/ml-interviews-book/) `Libro` - `Inglés`
  - [Machine Learning Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqYX7O5cjHeWHzH2jzQqWg5) `Video` - `Inglés`
