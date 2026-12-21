# Data Scientist
<!-- color: #4fd6a0 -->
<!-- robot: gafas | campana -->
<!-- recursos: seleccionados -->

Convierte datos en decisiones con estadística, experimentos y modelos

> basado en vacantes de Senior Data Scientist remotas para LATAM

## Programación

- Python `clave` `#programación`
  Escribir código modular en Python para procesar datos y entrenar modelos.
  - ref: https://www.youtube.com/watch?v=Kp4Mvapo5kc
  - ref: https://cs50.harvard.edu/python/
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: hackerrank-write-a-function
  - ejercicio: cs50p-fuel-gauge
  - ejercicio: cs50p-pizza-py

- SQL `clave` `#bases-de-datos`
  Consultar y resumir datos mediante CTE y funciones de ventana.
  - ref: https://www.youtube.com/watch?v=OuJerKzV5T0
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ejercicio: datalemur-sql-histogram-tweets
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: datalemur-rolling-average-tweets
  - ejercicio: leetcode-rank-scores
  - ejercicio: datalemur-yoy-growth-rate
  - ejercicio: datalemur-sql-avg-review-ratings
  - ejercicio: leetcode-rising-temperature

- Cuadernos reproducibles `clave` `#control-de-versiones`
  Separa exploración de código reutilizable y registra dependencias y versiones de datos.
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ejercicio: github-skills-introduction-to-github

## Matemáticas

- Álgebra lineal `clave` `#matemáticas-y-estadística`
  Usar vectores, matrices y proyecciones para representar datos y ajustar modelos.
  - ref: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
  - ejercicio: deep-ml-1
  - ejercicio: deep-ml-2
  - ejercicio: deep-ml-9
  - ejercicio: deep-ml-6
  - ejercicio: deep-ml-28
  - ejercicio: deep-ml-4

- Cálculo y optimización `clave` `#matemáticas-y-estadística`
  Relacionar derivadas y gradientes con el ajuste de parámetros y la regularización.
  - ref: https://phuijse.github.io/PythonBook/contents/calculus/optimization.html
  - ref: https://mml-book.github.io/
  - ejercicio: deep-ml-15
  - ejercicio: deep-ml-43
  - ejercicio: deep-ml-25

## Probabilidad

- Distribuciones y esperanza `clave` `#matemáticas-y-estadística`
  Modela incertidumbre con variables aleatorias, distribuciones y momentos.
  - ref: https://stat110.hsites.harvard.edu/
  - ejercicio: deep-ml-79
  - ejercicio: euler-205

- Probabilidad condicional y Bayes `clave` `#matemáticas-y-estadística`
  Actualiza probabilidades con evidencia y revisa el efecto de las tasas base.
  - ref: https://seeing-theory.brown.edu/es.html
  - ref: https://stat110.hsites.harvard.edu/strategic-practice-problems
  - ejercicio: deep-ml-336

- Muestreo y simulación `clave` `#matemáticas-y-estadística`
  Estima variabilidad con simulaciones y reconoce sesgos de selección y representatividad.
  - ref: https://www.openintro.org/book/os/
  - ejercicio: mit-1805-intervalos-confianza

## Estadística

- Distribuciones y relaciones `clave` `#visualización-de-datos`
  Examina variables, grupos y correlaciones con resúmenes y gráficos.
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python
  - ref: https://allendowney.github.io/ThinkStats/chap01.html
  - ejercicio: deep-ml-78
  - ejercicio: deep-ml-10

- Inferencia estadística `clave` `id:inferencia` `#matemáticas-y-estadística`
  Estimar parámetros y evaluar estimadores e intervalos de confianza.
  - ref: https://cienciadedatos.net/documentos/pystats04-bootstrapping-python
  - ref: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/335fd85c0a2ecffc49c781502b3d9b95_MIT18_650F16_Parametric_Inf.pdf
  - ejercicio: mit-1805-intervalos-confianza

- Remuestreo y robustez `clave` `#matemáticas-y-estadística`
  Usa bootstrap o permutaciones para comprobar la estabilidad de una conclusión.
  - ref: https://cienciadedatos.net/documentos/pystats04-bootstrapping-python
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch05-resample-lab.html
  - ejercicio: deep-ml-79

- A/B testing `clave` `#matemáticas-y-estadística`
  Diseñar experimentos controlados con tamaño de muestra y potencia adecuados para detectar un efecto.
  - ref: https://inferentialthinking.com/chapters/12/1/ab-testing/index.html
  - ejercicio: mit-1805-intervalos-confianza

## Limpieza

- pandas `clave` `#programación-científica`
  Unir, limpiar y agrupar datos tabulares para preparar análisis y modelos.
  - ref: https://aprendeconalf.es/python-manual/18-pandas.html
  - ref: https://wesmckinney.com/book/data-wrangling
  - ejercicio: kaggle-indexing-selecting-assigning
  - ejercicio: kaggle-grouping-and-sorting
  - ejercicio: leetcode-reshape-data-melt
  - ejercicio: kaggle-renaming-and-combining

- Datos faltantes y atípicos `clave` `#limpieza-de-datos`
  Evaluar valores faltantes y atípicos según su efecto sobre los resultados.
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python
  - ref: https://wesmckinney.com/book/data-cleaning
  - ejercicio: leetcode-fill-missing-data
  - ejercicio: leetcode-drop-missing-data
  - ejercicio: kaggle-handling-missing-values

- Uniones y trazabilidad `clave` `#limpieza-de-datos`
  Controla cardinalidad, duplicados y unidades, y registra las transformaciones.
  - ref: https://wesmckinney.com/book/data-wrangling
  - ejercicio: datalemur-duplicate-job-listings
  - ejercicio: kaggle-renaming-and-combining

- Escalas y transformaciones `clave` `#programación-científica`
  Aplicar escalado, logaritmos y métodos robustos sin usar datos de prueba.
  - ref: https://inria.github.io/scikit-learn-mooc/python_scripts/02_numerical_pipeline_scaling.html
  - ejercicio: deep-ml-16

## Análisis exploratorio

- Exploración temporal `clave` `#visualización-de-datos`
  Identificar tendencias, estacionalidad y cambios antes de separar los datos por tiempo.
  - ref: https://otexts.com/fpppy/02-graphics.html
  - ejercicio: datalemur-rolling-average-tweets

- Hipótesis exploratorias `clave` `#matemáticas-y-estadística`
  Separa hallazgos exploratorios de hipótesis que requieren confirmación independiente.
  - ref: https://www.openintro.org/book/ims/

## Modelado

- Regresión `clave` `#aprendizaje-automático`
  Comparar regresión lineal y logística, diagnosticar el ajuste y aplicar regularización cuando corresponda.
  - ref: https://cienciadedatos.net/documentos/py10b-regresion-lineal-multiple-python
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch03-linreg-lab.html
  - ejercicio: deep-ml-14
  - ejercicio: deep-ml-15
  - ejercicio: deep-ml-104
  - ejercicio: deep-ml-43

- scikit-learn `clave` `#aprendizaje-automático`
  Construir pipelines que integren preprocesamiento y validación de modelos.
  - ref: https://cienciadedatos.net/documentos/py06_machine_learning_python_scikitlearn
  - ref: https://scikit-learn.org/stable/auto_examples/compose/plot_column_transformer_mixed_types.html
  - ejercicio: deep-ml-16
  - ejercicio: deep-ml-34
  - ejercicio: deep-ml-18

- Modelos de referencia `clave` `#aprendizaje-automático`
  Comparar reglas simples, árboles y modelos lineales antes de optimizar.
  - ref: https://cienciadedatos.net/documentos/py06_machine_learning_python_scikitlearn
  - ref: https://www.coursera.org/specializations/machine-learning-introduction
  - ejercicio: deep-ml-14
  - ejercicio: deep-ml-104
  - ejercicio: deep-ml-20

- Gradient boosting `clave` `#aprendizaje-automático`
  Construir modelos con XGBoost o LightGBM y controlar el sobreajuste al combinar árboles.
  - ref: https://cienciadedatos.net/documentos/py09_gradient_boosting_python
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch08-baggboost-lab.html
  - ejercicio: deep-ml-20
  - ejercicio: deep-ml-18

## Evaluación

- Particiones y fugas `clave` `#evaluación-y-despliegue-de-modelos`
  Separa entrenamiento y prueba por tiempo o grupo cuando el problema lo requiera.
  - ref: https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets?hl=es-419
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cv_indices.html
  - ejercicio: deep-ml-1058
  - ejercicio: deep-ml-1359

- Métricas `clave` `id:metricas-y-calibracion` `#evaluación-y-despliegue-de-modelos`
  Ajusta métricas, umbrales y calibración a los costos y al desbalance del problema.
  - ref: https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es-419
  - ref: https://scikit-learn.org/stable/auto_examples/calibration/plot_calibration_curve.html
  - ejercicio: deep-ml-75
  - ejercicio: deep-ml-77
  - ejercicio: deep-ml-277

- Validación y ajuste `clave` `#evaluación-y-despliegue-de-modelos`
  Ajustar hiperparámetros dentro de la validación y reservar una prueba independiente.
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_nested_cross_validation_iris.html
  - ejercicio: deep-ml-18

- Interpretabilidad `opcional` `#evaluación-y-despliegue-de-modelos`
  Usar SHAP para explicar contribuciones de variables y revisar los límites de la explicación.
  - ref: https://christophm.github.io/interpretable-ml-book/shap.html

## Métodos avanzados

- Reducción de dimensión y agrupamiento `clave` `#aprendizaje-automático`
  Comparar PCA y técnicas de agrupamiento para identificar grupos estables y útiles.
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch12-unsup-lab.html
  - ejercicio: deep-ml-17
  - ejercicio: deep-ml-1465
  - ejercicio: deep-ml-28
  - ejercicio: deep-ml-19

- Pronóstico `opcional` `#evaluación-y-despliegue-de-modelos`
  Compara una referencia estacional con un modelo y valida por ventanas temporales.
  - ref: https://otexts.com/fpppy/02-graphics.html

- Inferencia causal `opcional` `#matemáticas-y-estadística`
  Declara el efecto objetivo, los supuestos y las fuentes de confusión antes de estimarlo.
  - ref: https://matheusfacure.github.io/python-causality-handbook/landing-page.html

## Comunicación

- Storytelling `clave` `#visualización-de-datos`
  Presentar un hallazgo con una gráfica centrada en el mensaje principal.
  - ref: https://clauswilke.com/dataviz/

- Entregar el modelo `clave` `#evaluación-y-despliegue-de-modelos`
  Entregar predicciones en una tabla, una API o un dashboard según la necesidad del usuario.
  - ref: https://github.com/Future-Proof-DS/mlops-for-data-scientists

- Límites y decisiones `clave` `#visualización-de-datos`
  Explica riesgos, segmentos con peor desempeño y cuándo conviene abstenerse de usar el modelo.
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html

## Proyecto

- Predicción tabular reproducible `clave` `#evaluación-y-despliegue-de-modelos`
  Limpiar datos públicos, comparar una referencia y dos modelos, y publicar código y evaluación final.
  - ref: https://cienciadedatos.net/documentos/py06_machine_learning_python_scikitlearn
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch05-resample-lab.html

- Competencia de Kaggle `opcional` `#competencias`
  Documentar exploración, validación y errores de una competencia con una prueba independiente del ranking.
  - ref: https://www.kaggle.com/competitions/titanic

- Análisis causal `opcional`
  Estimar un efecto con datos públicos y entregar código reproducible, supuestos y un análisis de sensibilidad.
  - ref: https://www.datos.gov.co/browse
  - ref: https://matheusfacure.github.io/python-causality-handbook/landing-page.html

## A postularse

- Entrevistas `opcional`
  Presenta una decisión de modelado, cuantifica su incertidumbre y explica cómo la validarías con usuarios.
  - linkedin: Data Scientist
  - ensayo: **Presentación.** En cinco minutos, presenta el problema, la línea base y el modelo que elegiste. Muestra un resultado fuera de muestra con su incertidumbre y explica cómo cambiaría una decisión.
  - ensayo: **Caso técnico.** Diseña la evaluación de un modelo de abandono de clientes con pocos casos positivos. Define el horizonte, el corte temporal, la métrica y una línea base.
  - ensayo: **Repregunta.** El modelo gana en precisión, pero el equipo solo puede contactar a 500 personas. Explica cómo elegirías el umbral y medirías el impacto frente a un grupo de control.
  - ref: https://datalemur.com/questions
  - [Data Science Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqFEO69UiOj9BHA7pah-0fj) `Video` - `Inglés`
