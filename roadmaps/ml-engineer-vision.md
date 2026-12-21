# ML Engineer (Visión)
<!-- color: #ff9e6b -->
<!-- robot: gafas | camara -->
<!-- recursos: seleccionados -->

Entrena, evalúa y despliega modelos que interpretan imágenes y video

> ruta orientada a los perfiles de Computer Vision Engineer y ML Engineer (Vision), desde los fundamentos hasta producción

## Procesamiento de imágenes

- Representación de imágenes `clave` `#visión-por-computador`
  Representar píxeles y convertir entre RGB, HSV y escala de grises según la tarea.
  - ref: https://visionbook.mit.edu/color.html
  - ejercicio: deep-ml-70

- OpenCV `clave` `#visión-por-computador`
  Leer, transformar y procesar imágenes y video.
  - ref: https://umh1782.umh.es/python/
  - ref: https://www.youtube.com/watch?v=oXlwWbU8l2o
  - ejercicio: deep-ml-70
  - ejercicio: deep-ml-1233

- Filtros y transformaciones `clave` `#visión-por-computador`
  Aplicar convoluciones, interpolación y transformaciones geométricas para procesar imágenes y detectar bordes.
  - ref: https://visionbook.mit.edu/linear_image_filtering.html
  - ejercicio: deep-ml-1233
  - ejercicio: deep-ml-55

- Visión clásica `opcional` `#visión-por-computador`
  Aplicar umbrales, operaciones morfológicas y descriptores para aislar estructuras en imágenes.
  - ref: https://docs.opencv.org/4.x/d4/d13/tutorial_py_filtering.html

- Etiquetado y calidad `clave` `#visión-por-computador`
  Validar cajas, máscaras y equilibrio de clases en anotaciones COCO y YOLO.
  - ref: https://docs.cvat.ai/docs/annotation/manual-annotation/shapes/shape-mode-basics/
  - ejercicio: deep-ml-1359

- Particiones y fugas `clave` `id:particion-y-aumentacion` `#evaluación-y-despliegue-de-modelos`
  Separar imágenes por escena o fuente y aplicar aumentación solo al entrenamiento.
  - ref: https://d2l.ai/chapter_computer-vision/image-augmentation.html
  - ejercicio: deep-ml-1058

## Redes neuronales

- CNN y ResNet `clave` `#redes-neuronales`
  Extraer patrones espaciales con convoluciones, pooling y conexiones residuales.
  - ref: https://d2l.ai/chapter_convolutional-neural-networks/conv-layer.html
  - ejercicio: deep-ml-1233

- Transfer learning `clave` `#visión-por-computador`
  Adaptar un modelo preentrenado a imágenes de un dominio nuevo.
  - ref: https://www.tensorflow.org/tutorials/images/transfer_learning?hl=es-419
  - ref: https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial
  - ejercicio: deep-ml-1343

## Visión por computador

- Clasificación `clave` `#visión-por-computador`
  Predecir la categoría de una imagen y evaluar los errores por clase.
  - ref: https://www.tensorflow.org/tutorials/images/classification?hl=es-419
  - ref: https://www.learnpytorch.io/03_pytorch_computer_vision/
  - ejercicio: deep-ml-23
  - ejercicio: deep-ml-75
  - ejercicio: deep-ml-77

- Clasificación multiclase y multietiqueta `clave` `#visión-por-computador`
  Elegir salidas y pérdidas para clases excluyentes o simultáneas, considerando su desbalance.
  - ref: https://www.tensorflow.org/tutorials/structured_data/imbalanced_data?hl=es-419
  - ref: https://www.learnpytorch.io/02_pytorch_classification/
  - ejercicio: deep-ml-23

- Calibración `clave` `id:calibracion-del-clasificador` `#evaluación-y-despliegue-de-modelos`
  Revisa probabilidades y umbrales con datos de validación y errores por clase.
  - ref: https://scikit-learn.org/stable/auto_examples/calibration/plot_calibration_curve.html
  - ejercicio: deep-ml-277
  - ejercicio: deep-ml-77

## Detección y segmentación

- Detección de objetos `clave` `#visión-por-computador`
  Localizar objetos con YOLO, Faster R-CNN o DETR y consolidar detecciones cuando corresponda.
  - ref: https://cs231n.stanford.edu/slides/2026/lecture_9.pdf
  - ref: https://d2l.ai/chapter_computer-vision/anchor.html
  - ejercicio: deep-ml-242

- Segmentación `clave` `#visión-por-computador`
  Distinguir máscaras semánticas y de instancia producidas por modelos como U-Net y Mask R-CNN.
  - ref: https://www.tensorflow.org/tutorials/images/segmentation?hl=es-419
  - ref: https://cs231n.stanford.edu/slides/2026/lecture_9.pdf

- Postprocesamiento y geometría `clave` `#visión-por-computador`
  Verifica coordenadas, transformaciones, máscaras y supresión de detecciones duplicadas.
  - ref: https://d2l.ai/chapter_computer-vision/bounding-box.html
  - ejercicio: deep-ml-242

- Análisis de errores `clave` `#evaluación-y-despliegue-de-modelos`
  Analizar falsos positivos y negativos por clase, iluminación y cámara para ajustar umbrales.
  - ref: https://docs.voxel51.com/tutorials/evaluate_detections.html
  - ejercicio: deep-ml-75
  - ejercicio: deep-ml-77

## Video y seguimiento

- Video y tracking `clave` `#visión-por-computador`
  Mantener la identidad de objetos entre cuadros con ByteTrack o BoT-SORT.
  - ref: https://arxiv.org/abs/2110.06864

- Asociación y persistencia de identidades `clave` `#visión-por-computador`
  Compara asociación por movimiento y apariencia, y revisa oclusiones y cambios de identidad.
  - ref: https://arxiv.org/abs/2110.06864

- Evaluación de trayectorias `clave` `#visión-por-computador`
  Medir cambios de identidad, calidad de asociación y latencia por fotograma durante el seguimiento.
  - ref: https://arxiv.org/abs/2009.07736

## Visión avanzada

- Vision Transformers (ViT) `opcional` `#visión-por-computador`
  Modelar relaciones entre parches de imagen mediante mecanismos de atención.
  - ref: https://d2l.ai/chapter_attention-mechanisms-and-transformers/vision-transformer.html
  - ejercicio: deep-ml-53

- Modelos fundacionales y multimodales `opcional` `#visión-por-computador`
  Segmentar imágenes con SAM y relacionarlas con texto mediante representaciones de CLIP.
  - ref: https://cs231n.github.io/assignments2026/assignment3/

- Adaptación a un dominio `opcional` `#visión-por-computador`
  Compara un modelo preentrenado y un ajuste ligero con imágenes de un dominio nuevo.
  - ref: https://course.fast.ai/
  - ejercicio: deep-ml-1343

## Despliegue

- ONNX y ONNX Runtime `clave` `#evaluación-y-despliegue-de-modelos`
  Exportar modelos a ONNX y verificar que la inferencia conserva las predicciones.
  - ref: https://docs.pytorch.org/tutorials/beginner/onnx/export_simple_model_to_onnx_tutorial.html

- Optimización de inferencia `clave` `#evaluación-y-despliegue-de-modelos`
  Mide latencia, memoria y precisión antes y después de cuantizar, ajustar lotes o cambiar resolución.
  - ref: https://onnxruntime.ai/docs/get-started/with-python.html

- TensorRT y Edge `opcional` `#evaluación-y-despliegue-de-modelos`
  Optimizar para GPUs NVIDIA o dispositivos con recursos limitados.
  - ref: https://docs.nvidia.com/deeplearning/tensorrt/latest/performance/best-practices.html

## Proyecto

- Clasificador de imágenes reproducible `clave` `#visión-por-computador`
  Entrenar un clasificador de referencia, validarlo con otra fuente y publicar errores por clase.
  - ref: https://www.learnpytorch.io/03_pytorch_computer_vision/
  - ref: https://cs231n.github.io/assignments2026/assignment1/
  - ref: https://www.tensorflow.org/tutorials/images/classification?hl=es-419

- Detector en tiempo real `clave`
  Entrenar un detector con seguimiento y publicar mAP, persistencia de identidades y latencia.
  - ref: https://arxiv.org/abs/2110.06864
  - ref: https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html
  - ref: https://github.com/JonathonLuiten/TrackEval

- Inspección visual industrial `opcional`
  Comparar detección y segmentación de defectos, exportar el modelo y medir cobertura y costo.
  - ref: https://onnxruntime.ai/docs/get-started/with-python.html
  - ref: https://docs.voxel51.com/tutorials/evaluate_detections.html
  - ref: https://www.mvtec.com/research-teaching/datasets/mvtec-ad

## A postularse

- Entrevistas `opcional`
  Presenta un sistema de visión y explica sus fallos por contexto, sus métricas y su latencia.
  - linkedin: Computer Vision Engineer
  - ensayo: **Presentación.** En cinco minutos, muestra un detector o clasificador. Explica tu aporte, cómo separaste imágenes por cámara o escena y qué errores observaste en ejemplos concretos.
  - ensayo: **Caso técnico.** Diseña un detector de defectos para una línea de producción. Especifica cómo anotarías los datos, cómo medirías los defectos omitidos y cómo probarías la latencia en el dispositivo.
  - ensayo: **Repregunta.** Una cámara nueva produce muchos falsos positivos. Explica cómo separarías un cambio de iluminación de un fallo de anotación y qué medirías antes de modificar el umbral.
  - ref: https://huyenchip.com/ml-interviews-book/
  - [Machine Learning Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqYX7O5cjHeWHzH2jzQqWg5) `Video` - `Inglés`
