# Data Scientist
<!-- color: #4fd6a0 -->
<!-- robot: gafas | campana -->
<!-- recursos: seleccionados -->

Convierte datos en decisiones con estadística, experimentos y modelos

> basado en vacantes de Senior Data Scientist remotas para LATAM

## Programación

- Python `clave` `#programación`
  scripts y notebooks ordenados
  - ref: https://programming-25.mooc.fi/
  - ref: https://docs.python.org/es/3/tutorial/

- SQL `clave` `#bases-de-datos`
  ventanas y CTEs
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ref: https://www.postgresql.org/docs/current/queries-with.html
  - ref: https://www.thoughtspot.com/sql-tutorial/sql-window-functions

- Cuadernos reproducibles `clave` `#control-de-versiones`
  separa exploración de código reutilizable y registra dependencias y versiones de datos
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ref: https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1007007

## Matemáticas

- Álgebra lineal `clave` `#matemáticas-y-estadística`
  interpreta vectores, matrices, proyecciones y mínimos cuadrados en un problema de datos
  En MIT 18.06, estudia proyecciones sobre subespacios y mínimos cuadrados. Reproduce el ajuste con una matriz de diseño pequeña.
  - ref: https://mml-book.github.io/
  - ref: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/

- Cálculo y optimización `clave` `#matemáticas-y-estadística`
  relaciona derivadas y gradientes con el ajuste de parámetros y la regularización
  Usa los capítulos 5 y 7 de Mathematics for Machine Learning para relacionar gradientes y optimización con regularización.
  - ref: https://phuijse.github.io/PythonBook/contents/calculus/optimization.html
  - ref: https://mml-book.github.io/

- Escalas y transformaciones `clave` `#programación-científica`
  compara normalización, transformaciones logarítmicas y métodos robustos sin usar datos de prueba
  - ref: https://inria.github.io/scikit-learn-mooc/python_scripts/02_numerical_pipeline_scaling.html
  - ref: https://scikit-learn.org/stable/common_pitfalls.html

## Probabilidad

- Distribuciones y esperanza `clave` `#matemáticas-y-estadística`
  modela incertidumbre con variables aleatorias, distribuciones y momentos
  - ref: https://stat110.hsites.harvard.edu/
  - ref: https://probabilitybook.net/

- Probabilidad condicional y Bayes `clave` `#matemáticas-y-estadística`
  actualiza probabilidades con evidencia y revisa el efecto de las tasas base
  - ref: https://stat110.hsites.harvard.edu/strategic-practice-problems
  - ref: https://seeing-theory.brown.edu/es.html

- Muestreo y simulación `clave` `#matemáticas-y-estadística`
  estima variabilidad con simulaciones y reconoce sesgos de selección y representatividad
  - ref: https://www.openintro.org/book/os/
  - ref: https://www.openintro.org/book/ims/

## Estadística

- Inferencia `clave` `#matemáticas-y-estadística`
  estima intervalos y tamaños de efecto, comprueba supuestos y comunica la incertidumbre
  - ref: https://cienciadedatos.net/documentos/pystats04-bootstrapping-python
  - ref: https://phuijse.github.io/PythonBook/contents/statistics/hypothesis.html
  - ref: https://www.openintro.org/book/ims/

- A/B testing `clave` `#matemáticas-y-estadística`
  tamaño de muestra y poder
  - ref: https://inferentialthinking.com/chapters/12/1/ab-testing/index.html
  - ref: https://www.statsmodels.org/stable/generated/statsmodels.stats.power.NormalIndPower.solve_power.html
  - ref: https://www.exp-platform.com/Documents/GuideControlledExperiments.pdf
  - ref: https://experimentguide.com/

- Remuestreo y robustez `clave` `#matemáticas-y-estadística`
  usa bootstrap o permutaciones para comprobar la estabilidad de una conclusión
  - ref: https://cienciadedatos.net/documentos/pystats04-bootstrapping-python
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch05-resample-lab.html

## Limpieza

- pandas `clave` `#programación-científica`
  unir, limpiar y agrupar
  - ref: https://aprendeconalf.es/python-manual/18-pandas.html
  - ref: https://wesmckinney.com/book/data-wrangling
  - ref: https://wesmckinney.com/book/data-aggregation

- Datos faltantes y atípicos `#limpieza-de-datos`
  decidir qué hacer con ellos
  - ref: https://wesmckinney.com/book/data-cleaning
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python

- Uniones y trazabilidad `clave` `#limpieza-de-datos`
  controla cardinalidad, duplicados y unidades, y registra las transformaciones
  - ref: https://wesmckinney.com/book/data-wrangling
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html

## Análisis exploratorio

- Distribuciones y relaciones `clave` `#visualización-de-datos`
  examina variables, grupos y correlaciones con resúmenes y gráficos
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python
  - ref: https://allendowney.github.io/ThinkStats/chap01.html

- Exploración temporal `clave` `#visualización-de-datos`
  revisa tendencias, estacionalidad y cambios entre periodos antes de dividir los datos
  En los gráficos de pronóstico, revisa series, gráficos estacionales y autocorrelaciones antes de aplicar la validación de origen móvil.
  - ref: https://otexts.com/fpppy/02-graphics.html
  - ref: https://otexts.com/fpppy/05-toolbox.html

- Hipótesis exploratorias `clave` `#matemáticas-y-estadística`
  separa hallazgos exploratorios de hipótesis que requieren confirmación independiente
  - ref: https://inferentialthinking.com/chapters/11/testing-hypotheses/index.html
  - ref: https://www.openintro.org/book/ims/

## Modelado

- Regresión `clave` `#aprendizaje-automático`
  compara regresión lineal y logística, revisa residuos y usa regularización cuando corresponda
  - ref: https://cienciadedatos.net/documentos/py10b-regresion-lineal-multiple-python
  - ref: https://cienciadedatos.net/documentos/py17-regresion-logistica-python
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch03-linreg-lab.html
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch04-classification-lab.html

- scikit-learn `clave` `#aprendizaje-automático`
  validación y pipelines
  - ref: https://scikit-learn.org/stable/auto_examples/compose/plot_column_transformer_mixed_types.html
  - ref: https://inria.github.io/scikit-learn-mooc/python_scripts/02_numerical_pipeline_scaling.html
  - ref: https://scikit-learn.org/stable/modules/cross_validation.html
  - ref: https://cienciadedatos.net/documentos/py06_machine_learning_python_scikitlearn

- Gradient boosting `clave`
  XGBoost y LightGBM
  - ref: https://cienciadedatos.net/documentos/py09_gradient_boosting_python
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch08-baggboost-lab.html
  - ref: https://xgboost.readthedocs.io/en/stable/python/python_intro.html
  - ref: https://lightgbm.readthedocs.io/en/stable/Python-Intro.html

- Modelos de referencia `clave` `#aprendizaje-automático`
  establece una regla simple y compárala con árboles y modelos lineales antes de optimizar
  En la guía de métricas, consulta Dummy estimators. Compáralos con un modelo lineal y un árbol usando la misma métrica y partición.
  - ref: https://scikit-learn.org/stable/modules/model_evaluation.html
  - ref: https://cienciadedatos.net/documentos/py06_machine_learning_python_scikitlearn

## Evaluación

- Particiones y fugas `clave` `#evaluación-y-despliegue-de-modelos`
  separa entrenamiento y prueba por tiempo o grupo cuando el problema lo requiera
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cv_indices.html
  - ref: https://scikit-learn.org/stable/common_pitfalls.html
  - ref: https://scikit-learn.org/stable/modules/cross_validation.html
  - ref: https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets?hl=es-419

- Métricas y calibración `clave` `#evaluación-y-despliegue-de-modelos`
  ajusta métricas, umbrales y calibración a los costos y al desbalance del problema
  - ref: https://scikit-learn.org/stable/auto_examples/calibration/plot_calibration_curve.html
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html
  - ref: https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es-419

- Validación y ajuste `clave` `#evaluación-y-despliegue-de-modelos`
  ajusta hiperparámetros dentro de la validación y reserva una prueba independiente
  Compara un ajuste con validación simple y otro con validación anidada. Mantén una prueba independiente para la evaluación final.
  - ref: https://scikit-learn.org/stable/modules/cross_validation.html
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_nested_cross_validation_iris.html
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch05-resample-lab.html
  - ref: https://youtu.be/t3W9MQxB3Wc

- Interpretabilidad `#evaluación-y-despliegue-de-modelos`
  explicar el modelo con SHAP
  - ref: https://christophm.github.io/interpretable-ml-book/shap.html
  - ref: https://shap.readthedocs.io/en/latest/example_notebooks/tabular_examples/tree_based_models/Census%20income%20classification%20with%20XGBoost.html

## Métodos avanzados

- Reducción de dimensión y agrupamiento `clave` `#aprendizaje-automático`
  compara PCA y agrupamiento, y verifica estabilidad y utilidad de los grupos
  Repite el agrupamiento con distintas semillas, escalas y números de grupos. Comprueba si cambian las conclusiones.
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch12-unsup-lab.html

- Pronóstico `opcional` `#evaluación-y-despliegue-de-modelos`
  compara una referencia estacional con un modelo y valida por ventanas temporales
  - ref: https://otexts.com/fpppy/05-toolbox.html
  - ref: https://otexts.com/fpppy/02-graphics.html

- Inferencia causal `opcional` `#matemáticas-y-estadística`
  declara el efecto objetivo, los supuestos y las fuentes de confusión antes de estimarlo
  - ref: https://matheusfacure.github.io/python-causality-handbook/landing-page.html

## Comunicación

- Storytelling `clave` `#visualización-de-datos`
  una gráfica, un mensaje
  - ref: https://www.storytellingwithdata.com/makeovers-1
  - ref: https://clauswilke.com/dataviz/

- Entregar el modelo `#evaluación-y-despliegue-de-modelos`
  tabla, API o dashboard
  - ref: https://github.com/Future-Proof-DS/mlops-for-data-scientists
  - ref: https://docs.streamlit.io/get-started/tutorials/create-an-app

- Límites y decisiones `clave` `#visualización-de-datos`
  explica riesgos, segmentos con peor desempeño y cuándo conviene abstenerse de usar el modelo
  - ref: https://fairlearn.org/main/user_guide/assessment/perform_fairness_assessment.html
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html
  - ref: https://analysisfunction.civilservice.gov.uk/policy-store/communicating-quality-uncertainty-and-change/

## Proyecto

- Predicción tabular reproducible `clave` `#evaluación-y-despliegue-de-modelos`
  Inicial. Limpia un dataset público, compara una referencia y dos modelos, y publica el código y la evaluación final.
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch05-resample-lab.html
  - ref: https://cienciadedatos.net/documentos/py06_machine_learning_python_scikitlearn

- Competencia de Kaggle `opcional` `#competencias`
  Intermedio. Documenta el EDA, la validación local y el análisis de errores de una competencia, con una prueba independiente del ranking.
  - [Titanic: Machine Learning from Disaster — Kaggle](https://www.kaggle.com/competitions/titanic) `Sitio` - `Inglés`

- Análisis causal `opcional`
  Avanzado. Estima un efecto con datos públicos, declara los supuestos y entrega un informe con análisis de sensibilidad y código reproducible.
  - ref: https://www.datos.gov.co/browse
  - ref: https://matheusfacure.github.io/python-causality-handbook/landing-page.html

## A postularse

- Entrevistas `opcional`
  estadística, SQL y casos de negocio
  - [Data Science Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqFEO69UiOj9BHA7pah-0fj) `Video` - `Inglés`
  - ref: https://datalemur.com/questions
