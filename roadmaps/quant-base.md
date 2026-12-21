<!-- color: #ed86a6 -->
<!-- robot: quant | grafica -->
<!-- recursos: seleccionados -->

# Quantitative Finance (Base general)

Base común de finanzas cuantitativas: programación científica, matemáticas numéricas, probabilidad, mercados financieros, series temporales y validación sin sesgos. Al terminar esta base, elige tu especialización en Research, Quant ML, Development, Trading o Risk.

## Programación y datos

- Python `clave` `#programación`
  Organizar módulos reproducibles, control de versiones y pruebas sobre datos financieros.
  - ref: https://www.youtube.com/watch?v=Kp4Mvapo5kc
  - ref: https://cs50.harvard.edu/python/
  - ref: https://git-scm.com/book/es/v2
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: hackerrank-write-a-function
  - ejercicio: github-skills-introduction-to-github

- Datos financieros tabulares `clave` `#programación-científica`
  Alinear precios, retornos y calendarios de negociación en Python sin mezclar fechas futuras.
  - ref: https://aprendeconalf.es/python-manual/18-pandas.html
  - ref: https://pandas.pydata.org/docs/getting_started/intro_tutorials/
  - ejercicio: kaggle-indexing-selecting-assigning
  - ejercicio: kaggle-renaming-and-combining
  - ejercicio: kaggle-handling-missing-values

- SQL `clave` `#bases-de-datos`
  Consultar y agregar historiales de precios y operaciones conservando trazabilidad temporal.
  - ref: https://www.youtube.com/watch?v=OuJerKzV5T0
  - ref: https://www.postgresql.org/docs/current/tutorial-sql.html
  - ejercicio: datalemur-sql-bloomberg-stock-min-max-1
  - ejercicio: datalemur-sql-histogram-tweets
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: datalemur-rolling-average-tweets

## Matemáticas y optimización

- Álgebra lineal `clave` `#matemáticas-y-estadística`
  Usar matrices de covarianza, proyecciones y descomposiciones para analizar factores y riesgo.
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec02_1_pdf/
  - ejercicio: deep-ml-1
  - ejercicio: deep-ml-10
  - ejercicio: deep-ml-9
  - ejercicio: deep-ml-6
  - ejercicio: deep-ml-28

- Cálculo y optimización `clave` `#portafolios-y-optimización`
  Interpretar gradientes, optimización convexa, restricciones y sensibilidad de soluciones.
  - ref: https://phuijse.github.io/PythonBook/contents/calculus/optimization.html
  - ref: https://web.stanford.edu/~boyd/cvxbook/
  - ejercicio: deep-ml-15
  - ejercicio: mit-series-carteras

- Estabilidad numérica `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  Detectar mal condicionamiento matricial y errores de discretización o redondeo.
  - ref: https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/resources/lecture-notes/

## Probabilidad e inferencia

- Probabilidad `clave` `#matemáticas-y-estadística`
  Modelar distribuciones conjuntas, esperanza, colas pesadas y valor esperado bajo incertidumbre.
  - ref: https://stat110.hsites.harvard.edu/strategic-practice-problems
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec04_1_pdf/
  - ejercicio: deep-ml-336
  - ejercicio: deep-ml-79
  - ejercicio: euler-205

- Estimación y dependencia `clave` `#econometría-y-series-temporales`
  Estimar parámetros e intervalos respetando autocorrelación y dependencia entre activos.
  - ref: https://ocw.mit.edu/courses/15-450-analytics-of-finance-fall-2010/resources/mit15_450f10_lec07/
  - ejercicio: mit-1805-intervalos-confianza

- Pruebas múltiples `clave` `#investigación`
  Controlar falsos descubrimientos y sobreajuste cuando se comparan múltiples variantes.
  - ref: https://ocw.mit.edu/courses/15-450-analytics-of-finance-fall-2010/resources/mit15_450f10_lec08/

## Mercados financieros

- Instrumentos y retornos `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  Distinguir renta variable, renta fija y derivados, y calcular retornos ajustados por eventos corporativos.
  - ref: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/risk-and-return/
  - ref: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/resources/mit15_401f08_rec02/
  - ejercicio: datalemur-sql-bloomberg-stock-min-max-1

- Derivados y griegas `clave` `#derivados-financieros`
  Valorar opciones y descomponer exposición direccional, convexidad y volatilidad.
  - ref: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/options/
  - ejercicio: tubinga-black-scholes
  - ejercicio: mit-finance-pset2

- Microestructura y costos `clave` `#microestructura-de-mercados`
  Analizar spreads, liquidez, libro de órdenes y costos explícitos e implícitos de ejecución.
  - ref: https://www.faycaldrissi.com/files/HFT_slides/course1.pdf
  - ref: https://www.faycaldrissi.com/files/HFT_2024___Oxford___lecture_notes_2024.pdf#page=8

## Series temporales y econometría

- Estacionariedad `clave` `#econometría-y-series-temporales`
  Diagnosticar tendencias, raíces unitarias y cambios de régimen antes de modelar series.
  - ref: https://www.statsmodels.org/stable/examples/notebooks/generated/stationarity_detrending_adf_kpss.html
  - ref: https://otexts.com/fpppy/02-graphics.html
  - ejercicio: mit-series-carteras

- Ventanas rodantes `clave` `#finanzas-cuantitativas-y-backtesting`
  Evaluar modelos y datos en panel respetando disponibilidad temporal y evitando fuga hacia el pasado.
  - ref: https://scikit-learn.org/stable/auto_examples/applications/plot_time_series_lagged_features.html
  - ref: https://bashtage.github.io/linearmodels/panel/examples/examples.html

- Pronóstico y volatilidad `clave` `#econometría-y-series-temporales`
  Estimar modelos simples de volatilidad y pronóstico comparando contra referencias ingenuas.
  - ref: https://youtu.be/t3W9MQxB3Wc

## Validación y backtesting

- Sesgos y costos `clave` `#finanzas-cuantitativas-y-backtesting`
  Prevenir sesgo de supervivencia, anticipación y costos de transacción subestimados en simulaciones.
  - ref: https://www.faycaldrissi.com/files/HFT_2024___Oxford___lecture_notes_2024.pdf#page=8

- Evaluación de robustez `clave` `#investigación`
  Comprobar estabilidad fuera de muestra y sensibilidad a periodos, universo y comisiones.
  - ref: https://kernc.github.io/backtesting.py/doc/examples/Quick%20Start%20User%20Guide.html
  - ejercicio: mit-series-carteras

- Gestión del riesgo `clave` `#riesgo-financiero`
  Medir caídas máximas, exposición y métricas básicas de pérdida esperada para acotar estrategias.
  - ref: https://www.financialriskforecasting.com/notebook/Risk/VaR.html
  - ref: https://www.financialriskforecasting.com/code/PythonJulia4/
