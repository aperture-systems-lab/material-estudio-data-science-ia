# Data Scientist
<!-- color: #4fd6a0 -->
<!-- robot: gafas | campana -->
<!-- recursos: seleccionados -->

Convierte datos en decisiones con estadística, experimentos y modelos

> basado en vacantes de Senior Data Scientist remotas para LATAM

## Programación

- Python `clave` `#programación`
  Escribir código modular en Python para procesar datos y entrenar modelos.
  - ref: https://programming-25.mooc.fi/
  - ref: https://docs.python.org/es/3/tutorial/
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: hackerrank-write-a-function

- SQL `clave` `#bases-de-datos`
  Consultar y resumir datos mediante CTE y funciones de ventana.
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ref: https://www.postgresql.org/docs/current/queries-with.html
  - ref: https://www.thoughtspot.com/sql-tutorial/sql-window-functions
  - ejercicio: datalemur-sql-histogram-tweets
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: datalemur-rolling-average-tweets
  - ejercicio: leetcode-rank-scores
  - ejercicio: datalemur-yoy-growth-rate

- Cuadernos reproducibles `clave` `#control-de-versiones`
  separa exploración de código reutilizable y registra dependencias y versiones de datos
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ref: https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1007007

## Matemáticas

- Álgebra lineal `clave` `#matemáticas-y-estadística`
  Usar vectores, matrices y proyecciones para representar datos y ajustar modelos.
  - ref: https://mml-book.github.io/
  - ref: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
  - ejercicio: deep-ml-1
  - ejercicio: deep-ml-2
  - ejercicio: deep-ml-9
  - ejercicio: deep-ml-6
  - ejercicio: deep-ml-28

- Cálculo y optimización `clave` `#matemáticas-y-estadística`
  Relacionar derivadas y gradientes con el ajuste de parámetros y la regularización.
  - ref: https://mml-book.github.io/
  - ref: https://phuijse.github.io/PythonBook/contents/calculus/optimization.html
  - ejercicio: deep-ml-15
  - ejercicio: deep-ml-43
  - ejercicio: deep-ml-25

## Probabilidad

- Distribuciones y esperanza `clave` `#matemáticas-y-estadística`
  modela incertidumbre con variables aleatorias, distribuciones y momentos
  - ref: https://stat110.hsites.harvard.edu/
  - ref: https://probabilitybook.net/
  - ejercicio: deep-ml-79
  - ejercicio: euler-205

- Probabilidad condicional y Bayes `clave` `#matemáticas-y-estadística`
  actualiza probabilidades con evidencia y revisa el efecto de las tasas base
  - ref: https://stat110.hsites.harvard.edu/strategic-practice-problems
  - ref: https://seeing-theory.brown.edu/es.html
  - ejercicio: deep-ml-336

- Muestreo y simulación `clave` `#matemáticas-y-estadística`
  estima variabilidad con simulaciones y reconoce sesgos de selección y representatividad
  - ref: https://www.openintro.org/book/os/
  - ref: https://www.openintro.org/book/ims/
  - ejercicio: mit-1805-intervalos-confianza

## Estadística

- Distribuciones y relaciones `clave` `#visualización-de-datos`
  examina variables, grupos y correlaciones con resúmenes y gráficos
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python
  - ref: https://allendowney.github.io/ThinkStats/chap01.html
  - ejercicio: deep-ml-78
  - ejercicio: deep-ml-10

- Inferencia `clave` `#matemáticas-y-estadística`
  Estimar parámetros y evaluar estimadores e intervalos de confianza.
  - ref: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/335fd85c0a2ecffc49c781502b3d9b95_MIT18_650F16_Parametric_Inf.pdf
  - ref: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/88380b735d281d54980f95fa7e88014d_MIT18_650F16_PSet3.pdf
  - ref: https://cienciadedatos.net/documentos/pystats04-bootstrapping-python
  - ref: https://phuijse.github.io/PythonBook/contents/statistics/hypothesis.html
  - ejercicio: mit-1805-intervalos-confianza

- Remuestreo y robustez `clave` `#matemáticas-y-estadística`
  usa bootstrap o permutaciones para comprobar la estabilidad de una conclusión
  - ref: https://cienciadedatos.net/documentos/pystats04-bootstrapping-python
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch05-resample-lab.html

- A/B testing `clave` `#matemáticas-y-estadística`
  Diseñar experimentos controlados con tamaño de muestra y potencia adecuados para detectar un efecto.
  - ref: https://inferentialthinking.com/chapters/12/1/ab-testing/index.html
  - ref: https://www.statsmodels.org/stable/generated/statsmodels.stats.power.NormalIndPower.solve_power.html
  - ref: https://www.exp-platform.com/Documents/GuideControlledExperiments.pdf
  - ref: https://experimentguide.com/

## Limpieza

- pandas `clave` `#programación-científica`
  Unir, limpiar y agrupar datos tabulares para preparar análisis y modelos.
  - ref: https://aprendeconalf.es/python-manual/18-pandas.html
  - ref: https://wesmckinney.com/book/data-wrangling
  - ref: https://wesmckinney.com/book/data-aggregation
  - ejercicio: kaggle-indexing-selecting-assigning
  - ejercicio: kaggle-grouping-and-sorting
  - ejercicio: leetcode-reshape-data-melt
  - ejercicio: kaggle-renaming-and-combining

- Datos faltantes y atípicos `#limpieza-de-datos`
  Evaluar valores faltantes y atípicos según su efecto sobre los resultados.
  - ref: https://wesmckinney.com/book/data-cleaning
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python
  - ejercicio: leetcode-fill-missing-data
  - ejercicio: leetcode-drop-missing-data
  - ejercicio: kaggle-handling-missing-values

- Uniones y trazabilidad `clave` `#limpieza-de-datos`
  controla cardinalidad, duplicados y unidades, y registra las transformaciones
  - ref: https://wesmckinney.com/book/data-wrangling
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ejercicio: datalemur-duplicate-job-listings
  - ejercicio: kaggle-renaming-and-combining

- Particiones y fugas `clave` `#evaluación-y-despliegue-de-modelos`
  separa entrenamiento y prueba por tiempo o grupo cuando el problema lo requiera
  - ref: https://scikit-learn.org/stable/common_pitfalls.html
  - ref: https://scikit-learn.org/stable/modules/cross_validation.html
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cv_indices.html
  - ref: https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets?hl=es-419
  - ejercicio: deep-ml-1058
  - ejercicio: deep-ml-1359

- Escalas y transformaciones `clave` `#programación-científica`
  Aplicar escalado, logaritmos y métodos robustos sin usar datos de prueba.
  - ref: https://inria.github.io/scikit-learn-mooc/python_scripts/02_numerical_pipeline_scaling.html
  - ref: https://scikit-learn.org/stable/common_pitfalls.html
  - ejercicio: deep-ml-16

## Análisis exploratorio

- Exploración temporal `clave` `#visualización-de-datos`
  Identificar tendencias, estacionalidad y cambios antes de separar los datos por tiempo.
  - ref: https://otexts.com/fpppy/02-graphics.html
  - ref: https://otexts.com/fpppy/05-toolbox.html
  - ejercicio: datalemur-rolling-average-tweets

- Hipótesis exploratorias `clave` `#matemáticas-y-estadística`
  separa hallazgos exploratorios de hipótesis que requieren confirmación independiente
  - ref: https://inferentialthinking.com/chapters/11/testing-hypotheses/index.html
  - ref: https://www.openintro.org/book/ims/

## Modelado

- Regresión `clave` `#aprendizaje-automático`
  Comparar regresión lineal y logística, diagnosticar el ajuste y aplicar regularización cuando corresponda.
  - ref: https://cienciadedatos.net/documentos/py10b-regresion-lineal-multiple-python
  - ref: https://cienciadedatos.net/documentos/py17-regresion-logistica-python
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch03-linreg-lab.html
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch04-classification-lab.html
  - ejercicio: deep-ml-14
  - ejercicio: deep-ml-15
  - ejercicio: deep-ml-104
  - ejercicio: deep-ml-43

- scikit-learn `clave` `#aprendizaje-automático`
  Construir pipelines que integren preprocesamiento y validación de modelos.
  - ref: https://scikit-learn.org/stable/auto_examples/compose/plot_column_transformer_mixed_types.html
  - ref: https://inria.github.io/scikit-learn-mooc/python_scripts/02_numerical_pipeline_scaling.html
  - ref: https://scikit-learn.org/stable/modules/cross_validation.html
  - ref: https://cienciadedatos.net/documentos/py06_machine_learning_python_scikitlearn
  - ejercicio: deep-ml-16
  - ejercicio: deep-ml-34
  - ejercicio: deep-ml-18

- Modelos de referencia `clave` `#aprendizaje-automático`
  Comparar reglas simples, árboles y modelos lineales antes de optimizar.
  - ref: https://scikit-learn.org/stable/modules/model_evaluation.html
  - ref: https://cienciadedatos.net/documentos/py06_machine_learning_python_scikitlearn
  - ejercicio: deep-ml-14
  - ejercicio: deep-ml-104
  - ejercicio: deep-ml-20

- Gradient boosting `clave`
  Construir modelos con XGBoost o LightGBM y controlar el sobreajuste al combinar árboles.
  - ref: https://cienciadedatos.net/documentos/py09_gradient_boosting_python
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch08-baggboost-lab.html
  - ref: https://xgboost.readthedocs.io/en/stable/python/python_intro.html
  - ref: https://lightgbm.readthedocs.io/en/stable/Python-Intro.html

## Evaluación

- Métricas y calibración `clave` `#evaluación-y-despliegue-de-modelos`
  ajusta métricas, umbrales y calibración a los costos y al desbalance del problema
  - ref: https://scikit-learn.org/stable/auto_examples/calibration/plot_calibration_curve.html
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html
  - ref: https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es-419
  - ejercicio: deep-ml-75
  - ejercicio: deep-ml-77
  - ejercicio: deep-ml-277

- Validación y ajuste `clave` `#evaluación-y-despliegue-de-modelos`
  Ajustar hiperparámetros dentro de la validación y reservar una prueba independiente.
  - ref: https://scikit-learn.org/stable/modules/cross_validation.html
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_nested_cross_validation_iris.html
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch05-resample-lab.html
  - ejercicio: deep-ml-18

- Interpretabilidad `#evaluación-y-despliegue-de-modelos`
  Usar SHAP para explicar contribuciones de variables y revisar los límites de la explicación.
  - ref: https://christophm.github.io/interpretable-ml-book/shap.html
  - ref: https://shap.readthedocs.io/en/latest/example_notebooks/tabular_examples/tree_based_models/Census%20income%20classification%20with%20XGBoost.html

## Métodos avanzados

- Reducción de dimensión y agrupamiento `clave` `#aprendizaje-automático`
  Comparar PCA y técnicas de agrupamiento para identificar grupos estables y útiles.
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch12-unsup-lab.html
  - ejercicio: deep-ml-17
  - ejercicio: deep-ml-1465
  - ejercicio: deep-ml-28

- Pronóstico `opcional` `#evaluación-y-despliegue-de-modelos`
  compara una referencia estacional con un modelo y valida por ventanas temporales
  - ref: https://otexts.com/fpppy/02-graphics.html
  - ref: https://otexts.com/fpppy/05-toolbox.html

- Inferencia causal `opcional` `#matemáticas-y-estadística`
  declara el efecto objetivo, los supuestos y las fuentes de confusión antes de estimarlo
  - ref: https://matheusfacure.github.io/python-causality-handbook/landing-page.html

## Comunicación

- Storytelling `clave` `#visualización-de-datos`
  Presentar un hallazgo con una gráfica centrada en el mensaje principal.
  - ref: https://www.storytellingwithdata.com/makeovers-1
  - ref: https://clauswilke.com/dataviz/

- Entregar el modelo `#evaluación-y-despliegue-de-modelos`
  Entregar predicciones en una tabla, una API o un dashboard según la necesidad del usuario.
  - ref: https://github.com/Future-Proof-DS/mlops-for-data-scientists
  - ref: https://docs.streamlit.io/get-started/tutorials/create-an-app

- Límites y decisiones `clave` `#visualización-de-datos`
  explica riesgos, segmentos con peor desempeño y cuándo conviene abstenerse de usar el modelo
  - ref: https://fairlearn.org/main/user_guide/assessment/perform_fairness_assessment.html
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html
  - ref: https://analysisfunction.civilservice.gov.uk/policy-store/communicating-quality-uncertainty-and-change/

## Proyecto

- Predicción tabular reproducible `clave` `#evaluación-y-despliegue-de-modelos`
  Limpiar datos públicos, comparar una referencia y dos modelos, y publicar código y evaluación final.
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch05-resample-lab.html
  - ref: https://cienciadedatos.net/documentos/py06_machine_learning_python_scikitlearn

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
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html
  - ref: https://inferentialthinking.com/chapters/12/1/ab-testing/index.html
  - [Data Science Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqFEO69UiOj9BHA7pah-0fj) `Video` - `Inglés`
  - ref: https://datalemur.com/questions
