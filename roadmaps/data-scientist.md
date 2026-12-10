# Data Scientist
<!-- color: #4fd6a0 -->
<!-- robot: gafas | campana -->

Convierte datos en decisiones con estadística, experimentos y modelos

> basado en vacantes de Senior Data Scientist remotas para LATAM

## Programación

- Python `clave` `#programación`
  scripts y notebooks ordenados
- SQL `clave` `#bases-de-datos`
  ventanas y CTEs
  - [Mode Analytics — SQL Tutorial](https://mode.com/sql-tutorial/) `Sitio` - `Inglés`
- Cuadernos reproducibles `clave` `#control-de-versiones`
  separa exploración de código reutilizable y registra dependencias y versiones de datos

## Matemáticas

- Álgebra lineal `clave` `#matemáticas-y-estadística`
  interpreta vectores, matrices, proyecciones y mínimos cuadrados en un problema de datos
- Cálculo y optimización `clave` `#matemáticas-y-estadística`
  relaciona derivadas y gradientes con el ajuste de parámetros y la regularización
- Escalas y transformaciones `clave` `#programación-científica`
  compara normalización, transformaciones logarítmicas y métodos robustos sin usar datos de prueba

## Probabilidad

- Distribuciones y esperanza `clave` `#matemáticas-y-estadística`
  modela incertidumbre con variables aleatorias, distribuciones y momentos
- Probabilidad condicional y Bayes `clave` `#matemáticas-y-estadística`
  actualiza probabilidades con evidencia y revisa el efecto de las tasas base
- Muestreo y simulación `clave` `#matemáticas-y-estadística`
  estima variabilidad con simulaciones y reconoce sesgos de selección y representatividad

## Estadística

- Inferencia `clave` `#matemáticas-y-estadística`
  estima intervalos y tamaños de efecto, comprueba supuestos y comunica la incertidumbre
  - [StatQuest — Josh Starmer](https://www.youtube.com/@statquest) `Video` - `Inglés`
- A/B testing `clave` `#matemáticas-y-estadística`
  tamaño de muestra y poder
  - [Trustworthy Online Controlled Experiments](https://experimentguide.com/) `Libro` - `Inglés`
- Remuestreo y robustez `clave` `#matemáticas-y-estadística`
  usa bootstrap o permutaciones para comprobar la estabilidad de una conclusión

## Limpieza

- pandas `clave` `#programación-científica`
  unir, limpiar y agrupar
- Datos faltantes y atípicos `#limpieza-de-datos`
  decidir qué hacer con ellos
- Uniones y trazabilidad `clave` `#limpieza-de-datos`
  controla cardinalidad, duplicados y unidades, y registra las transformaciones

## Análisis exploratorio

- Distribuciones y relaciones `clave` `#visualización-de-datos`
  examina variables, grupos y correlaciones con resúmenes y gráficos
- Exploración temporal `clave` `#visualización-de-datos`
  revisa tendencias, estacionalidad y cambios entre periodos antes de dividir los datos
- Hipótesis exploratorias `clave` `#matemáticas-y-estadística`
  separa hallazgos exploratorios de hipótesis que requieren confirmación independiente

## Modelado

- Regresión `clave` `#aprendizaje-automático`
  compara regresión lineal y logística, revisa residuos y usa regularización cuando corresponda
  - [An Introduction to Statistical Learning](https://www.statlearning.com) `Libro` - `Inglés`
- scikit-learn `clave` `#aprendizaje-automático`
  validación y pipelines
  - [CS229 Cheatsheets — Shervine Amidi](https://stanford.edu/~shervine/teaching/cs-229/) `Sitio` - `Inglés`
- Gradient boosting `clave`
  XGBoost y LightGBM
  - ref: https://cienciadedatos.net/machine-learning-python
- Modelos de referencia `clave` `#aprendizaje-automático`
  establece una regla simple y compárala con árboles y modelos lineales antes de optimizar

## Evaluación

- Particiones y fugas `clave` `#evaluación-y-despliegue-de-modelos`
  separa entrenamiento y prueba por tiempo o grupo cuando el problema lo requiera
- Métricas y calibración `clave` `#evaluación-y-despliegue-de-modelos`
  ajusta métricas, umbrales y calibración a los costos y al desbalance del problema
- Validación y ajuste `clave` `#evaluación-y-despliegue-de-modelos`
  ajusta hiperparámetros dentro de la validación y reserva una prueba independiente
  - ref: https://youtu.be/t3W9MQxB3Wc
- Interpretabilidad `#evaluación-y-despliegue-de-modelos`
  explicar el modelo con SHAP
  - [Interpretable Machine Learning — Christoph Molnar](https://christophm.github.io/interpretable-ml-book/) `Libro` - `Inglés`

## Métodos avanzados

- Reducción de dimensión y agrupamiento `clave` `#aprendizaje-automático`
  compara PCA y agrupamiento, y verifica estabilidad y utilidad de los grupos
- Pronóstico `opcional` `#evaluación-y-despliegue-de-modelos`
  compara una referencia estacional con un modelo y valida por ventanas temporales
- Inferencia causal `opcional` `#matemáticas-y-estadística`
  declara el efecto objetivo, los supuestos y las fuentes de confusión antes de estimarlo

## Comunicación

- Storytelling `clave` `#visualización-de-datos`
  una gráfica, un mensaje
- Entregar el modelo `#evaluación-y-despliegue-de-modelos`
  tabla, API o dashboard
  - [MLOps for Data Scientists](https://github.com/Future-Proof-DS/mlops-for-data-scientists) `Repo` - `Inglés`
- Límites y decisiones `clave` `#visualización-de-datos`
  explica riesgos, segmentos con peor desempeño y cuándo conviene abstenerse de usar el modelo

## Proyecto

- Predicción tabular reproducible `clave` `#evaluación-y-despliegue-de-modelos`
  Inicial. Limpia un dataset público, compara una referencia y dos modelos, y publica el código y la evaluación final.
- Competencia de Kaggle `opcional` `#competencias`
  Intermedio. Documenta el EDA, la validación local y el análisis de errores de una competencia, con una prueba independiente del ranking.
- Análisis causal `opcional`
  Avanzado. Estima un efecto con datos públicos, declara los supuestos y entrega un informe con análisis de sensibilidad y código reproducible.
  - [Datos Abiertos Colombia](https://www.datos.gov.co/browse?sortBy=newest&page=1&pageSize=20) `Sitio` - `Español`
  - [Causal Inference for the Brave and True](https://matheusfacure.github.io/python-causality-handbook/landing-page.html) `Libro` - `Inglés`

## A postularse

- Entrevistas `opcional`
  estadística, SQL y casos de negocio
  - [Data Science Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqFEO69UiOj9BHA7pah-0fj) `Video` - `Inglés`
  - [DataLemur (preguntas de SQL y estadística)](https://datalemur.com/) `Sitio` - `Inglés`
