# Risk Quant
<!-- color: #e886a4 -->
<!-- robot: corbatin grafica | barras -->
<!-- recursos: seleccionados -->

Cuantifica el riesgo financiero, valida modelos y comunica supuestos, incertidumbre y límites.

> ruta contrastada con programas de finanzas cuantitativas y documentación de supervisores financieros

## Programación y datos

- Python y SQL auditables `clave` `#programación-científica`
  calcula exposiciones y pérdidas en Python y concilia agregados con consultas reproducibles
  - ref: https://pandas.pydata.org/docs/getting_started/intro_tutorials/
  - ref: https://www.postgresql.org/docs/current/tutorial-window.html
  - ref: https://www.financialriskforecasting.com/code/PythonJulia4/
  - ejercicio: datalemur-sql-histogram-tweets
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: kaggle-grouping-and-sorting
  - ejercicio: datalemur-rolling-average-tweets
- Calidad y linaje `clave` `#limpieza-de-datos`
  controla claves, moneda, calendarios, faltantes y fuentes antes de calcular métricas
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md
  - ref: https://www.crsp.org/wp-content/uploads/guides/CRSP_Market_Indexes_Methodology_Guide_January_2025.pdf#page=43
  - ref: https://www.bis.org/publications/201301-guidelines-principles-effective-risk-data-aggregation-and-risk-reporting
  - ejercicio: datalemur-duplicate-job-listings
  - ejercicio: kaggle-handling-missing-values
  - ejercicio: kaggle-renaming-and-combining
- Controles de ejecución `clave` `#control-de-versiones`
  versiona insumos, parámetros y resultados para repetir el cálculo a una fecha de corte
  - ref: https://doc.dvc.org/start
  - ref: https://git-scm.com/book/es/v2
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ejercicio: github-skills-introduction-to-github

## Matemáticas y métodos numéricos

- Álgebra lineal y sensibilidad `clave` `#matemáticas-y-estadística`
  usa covarianzas, descomposiciones y gradientes para explicar exposiciones y pérdidas
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec02_1_pdf/
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec09_pdf/
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec10_pdf/
  - ejercicio: deep-ml-1
  - ejercicio: deep-ml-10
  - ejercicio: deep-ml-9
  - ejercicio: deep-ml-6
  - ejercicio: deep-ml-28
- Interpolación y solución numérica `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  calibra curvas y revisa convergencia, extrapolación y estabilidad
  - ref: https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/resources/lecture-notes/
  - ref: https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/3e0602e8a592acee0ee8a8a10ecdae84_MIT18_330S12_hw2.pdf
  - ref: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/resources/mit15_401f08_rec02/
- Optimización restringida `clave` `#portafolios-y-optimización`
  mide sensibilidad a restricciones y separa riesgo de estimación de error numérico
  - ref: https://web.stanford.edu/~boyd/cvxbook/
  - ref: https://pyportfolioopt.readthedocs.io/en/stable/MeanVariance.html
  - ejercicio: mit-series-carteras

## Probabilidad e inferencia

- Distribuciones y colas `clave` `#matemáticas-y-estadística`
  compara distribuciones, dependencia y comportamiento en extremos
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec04_1_pdf/
  - ref: https://www.financialriskforecasting.com/notebook/Risk/VaR.html
  - ref: https://www.financialriskforecasting.com/notebook/Risk/Simulated_VaR.html
  - ejercicio: deep-ml-79
  - ejercicio: mit-finance-pset2
- Estimación y remuestreo `clave` `#matemáticas-y-estadística`
  cuantifica incertidumbre en parámetros y cuantiles con remuestreo que respete dependencia
  - ref: https://ocw.mit.edu/courses/15-450-analytics-of-finance-fall-2010/resources/mit15_450f10_lec09/
  - ref: https://arch.readthedocs.io/en/stable/bootstrap/timeseries-bootstraps.html
- Diagnósticos de modelos `clave` `#econometría-y-series-temporales`
  revisa calibración, estabilidad, autocorrelación y cambios de régimen
  - ref: https://www.statsmodels.org/stable/examples/notebooks/generated/stationarity_detrending_adf_kpss.html
  - ref: https://www.statsmodels.org/stable/examples/notebooks/generated/markov_regression.html
  - ref: https://www.financialriskforecasting.com/notebook/Risk/Backtesting.html
  - ejercicio: mit-series-carteras

## Matemáticas financieras

- Descuento y curvas de tasas `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  valora flujos y explica duración, convexidad y sensibilidad a cambios de curva
  - ref: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/resources/mit15_401f08_rec02/
  - ref: https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/resources/lecture-notes/
- Derivados y griegas `clave` `#derivados-financieros`
  representa pagos y separa exposición lineal, convexidad y riesgo de volatilidad
  - ref: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/options/
  - ref: https://www.optionseducation.org/advancedconcepts/volatility-the-greeks
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec21_pdf/
  - ejercicio: tubinga-black-scholes
  - ejercicio: mit-finance-pset2
- Agregación de exposiciones `clave` `#portafolios-y-optimización`
  unifica moneda y horizonte y concilia exposiciones por producto, factor y cartera
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec13_pdf/
  - ref: https://www.bis.org/publications/201301-guidelines-principles-effective-risk-data-aggregation-and-risk-reporting
  - ref: https://youtu.be/nRyf6z6qyVU

## Procesos estocásticos

- Difusiones y choques `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  simula trayectorias y contrasta supuestos de continuidad y dependencia
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec14_1_pdf/
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec19_1_pdf/
  - ref: https://www.financialriskforecasting.com/notebook/Risk/Simulated_VaR.html
  - ejercicio: tubinga-black-scholes
- Monte Carlo y convergencia `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  simula escenarios con semillas registradas y estima error de simulación
  - ref: https://ocw.mit.edu/courses/15-450-analytics-of-finance-fall-2010/resources/mit15_450f10_lec03/
  - ref: https://www.financialriskforecasting.com/notebook/Risk/Simulated_VaR.html
  - ref: https://www.financialriskforecasting.com/code/PythonJulia4/
  - ejercicio: tubinga-black-scholes

- Regímenes y transiciones `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  modela estados de mercado o calificación e interpreta probabilidades de transición
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec05_pdf/
  - ref: https://www.statsmodels.org/stable/examples/notebooks/generated/markov_regression.html
  - ref: https://wanghemath.github.io/Book-MathFinance/chapters/chapter-29-credit-risk.html
  - ejercicio: euler-84
- Saltos y dependencia de colas `opcional` `#riesgo-financiero`
  mide sensibilidad de pérdidas extremas a choques y dependencia no lineal
  - ref: https://www.financialriskforecasting.com/notebook/Risk/Simulated_VaR.html
  - ref: https://people.math.ethz.ch/~embrecht/ftp/pitfalls.pdf#page=18
  - ref: https://arch.readthedocs.io/en/stable/bootstrap/timeseries-bootstraps.html
  - ref: https://pages.stern.nyu.edu/~dbackus/Disasters/Merton%20jumps%20JFE%2076.pdf#page=1

## Riesgo de mercado

- VaR y pérdida esperada en cola `clave` `#riesgo-financiero`
  compara VaR y pérdida esperada en cola por método, horizonte y confianza
  - ref: https://www.financialriskforecasting.com/notebook/Risk/VaR.html
  - ref: https://www.financialriskforecasting.com/code/PythonJulia4/
  - ref: https://www.bis.org/publications/201901-standards-minimum-capital-requirements-market-risk
- Coberturas y factores `clave` `#portafolios-y-optimización`
  atribuye riesgo a tasas, divisas y otros factores y mide exposición residual tras simular coberturas
  - ref: https://www.bauer.uh.edu/rsusmel/phd/Fama-French_JFE93.pdf
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec09_pdf/
  - ref: https://youtu.be/-1iFNJwT7z0
- Validación de pérdidas `clave` `#riesgo-financiero`
  compara pronósticos con pérdidas observadas, analiza excedencias y revisa el efecto de la liquidez
  - ref: https://www.financialriskforecasting.com/notebook/Risk/Backtesting.html
  - ref: https://www.financialriskforecasting.com/notebook/Risk/TestBacktesting.html
  - ref: https://www.bis.org/publications/201901-standards-minimum-capital-requirements-market-risk

## Riesgo de crédito

- Probabilidad de incumplimiento, LGD y EAD `clave` `#riesgo-financiero`
  estima o simula componentes de pérdida esperada y documenta horizontes y supuestos
  - ref: https://wanghemath.github.io/Book-MathFinance/chapters/chapter-29-credit-risk.html
  - ref: https://www.bis.org/committees/bcbs/basel-framework/standard/cre
  - ref: https://www.bde.es/f/webbde/INF/MenuHorizontal/Normativa/guias/EBA-GL-2017-16-ES.pdf#page=1
- Migración y concentración `clave` `#riesgo-financiero`
  modela cambios de calificación y escenarios de concentración sectorial
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec05_pdf/
  - ref: https://wanghemath.github.io/Book-MathFinance/chapters/chapter-29-credit-risk.html
  - ref: https://eba.europa.eu/sites/default/files/2026-11/2a077772-ee1f-4aac-8184-e12e70e438d3/2027%20EU-wide%20stress%20test%20-%20Methodological%20Note.pdf#page=13
- Calibración y discriminación `clave` `#evaluación-y-despliegue-de-modelos`
  separa ordenamiento de probabilidades calibradas y evalúa por fecha y segmento
  - ref: https://scikit-learn.org/stable/modules/calibration.html
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch04-classification-lab.html
  - ref: https://www.bde.es/f/webbde/INF/MenuHorizontal/Normativa/guias/EBA-GL-2017-16-ES.pdf#page=1
  - ejercicio: deep-ml-277
  - ejercicio: deep-ml-77

## Monte Carlo y pruebas de estrés

- Escenarios macro y de liquidez `clave` `#riesgo-financiero`
  aplica choques coherentes, compara bases y registra cambios en supuestos y exposiciones
  - ref: https://eba.europa.eu/sites/default/files/2026-11/2a077772-ee1f-4aac-8184-e12e70e438d3/2027%20EU-wide%20stress%20test%20-%20Methodological%20Note.pdf#page=13
  - ref: https://alfred.stlouisfed.org/
  - ref: https://www.bde.es/f/webbde/INF/MenuHorizontal/Normativa/guias/EBA-GL-2018-04-ES.pdf
- Estrés inverso `opcional` `#riesgo-financiero`
  explora qué escenarios simulados superarían límites y evalúa la plausibilidad de los supuestos
  - ref: https://www.bde.es/f/webbde/INF/MenuHorizontal/Normativa/guias/EBA-GL-2018-04-ES.pdf
  - ref: https://eba.europa.eu/sites/default/files/2026-11/2a077772-ee1f-4aac-8184-e12e70e438d3/2027%20EU-wide%20stress%20test%20-%20Methodological%20Note.pdf#page=13

## Validación de modelos

- Validación independiente `clave` `#riesgo-financiero`
  evalúa solidez conceptual, pruebas fuera de muestra y resultados contra referencias
  - ref: https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm
  - ref: https://www.financialriskforecasting.com/notebook/Risk/TestBacktesting.html
  - ref: https://youtu.be/t3W9MQxB3Wc
- Sensibilidad y modelos alternativos `clave` `#evaluación-y-despliegue-de-modelos`
  compara especificaciones y documenta errores, límites y criterios de uso
  - ref: https://www.financialriskforecasting.com/notebook/Risk/ModelRisk.html
  - ref: https://financialriskforecasting.com/notebook/Volatility/vol.evaluation.html
  - ref: https://arch.readthedocs.io/en/stable/univariate/univariate_volatility_forecasting.html
- Monitoreo y cambios `clave` `#operaciones-de-aprendizaje-automático`
  establece pruebas periódicas y registra cambios, responsables y escalamiento de incidencias
  - ref: https://www.financialriskforecasting.com/notebook/Risk/ModelRisk.html
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/05-monitoring/README.md
  - ref: https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm

## Gobernanza y regulación

- Marcos prudenciales `clave` `#riesgo-financiero`
  distingue principios de Basilea y aplicación por jurisdicción y fecha de referencia
  - ref: https://www.bis.org/committees/bcbs/basel-framework
  - ref: https://www.bis.org/publications/201901-standards-minimum-capital-requirements-market-risk
  - ref: https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm
- Inventario y controles `clave` `#riesgo-financiero`
  documenta dueño, uso, límites, validaciones y criterios de aprobación de cada modelo
  - ref: https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm
  - ref: https://github.com/DataTalksClub/mlops-zoomcamp/blob/main/02-experiment-tracking/README.md
- Comunicación de riesgo `clave` `#visualización-de-datos`
  presenta pérdidas esperadas, escenarios adversos e incertidumbre con unidades y horizontes claros
  - ref: https://www.bis.org/publications/201301-guidelines-principles-effective-risk-data-aggregation-and-risk-reporting
  - ref: https://aprendeconalf.es/python-manual/19-matplotlib.html
  - ref: https://www.financialriskforecasting.com/notebook/Risk/VaR.html

## Proyecto

- Informe de riesgo de mercado histórico `clave` `#riesgo-financiero`
  Inicial. Entrega VaR y pérdida esperada en cola, con comparación de métodos, excedencias y sensibilidad.
  - ref: https://www.financialriskforecasting.com/notebook/Risk/VaR.html
  - ref: https://www.financialriskforecasting.com/notebook/Risk/TestBacktesting.html
  - ref: https://www.financialriskforecasting.com/code/PythonJulia4/
- Simulador de estrés de crédito `clave` `#riesgo-financiero`
  Integrador. Aplica estrés a crédito sintético y entrega pérdidas, calibración y ficha de gobierno.
  - ref: https://wanghemath.github.io/Book-MathFinance/chapters/chapter-29-credit-risk.html
  - ref: https://eba.europa.eu/sites/default/files/2026-11/2a077772-ee1f-4aac-8184-e12e70e438d3/2027%20EU-wide%20stress%20test%20-%20Methodological%20Note.pdf#page=13
  - ref: https://www.bde.es/f/webbde/INF/MenuHorizontal/Normativa/guias/EBA-GL-2018-04-ES.pdf

## A postularse

- Entrevistas `opcional` `#riesgo-financiero`
  Presenta una validación de riesgo y traduce sus supuestos, hallazgos y límites para un comité.
  - linkedin: Quantitative Risk Analyst
  - ensayo: **Presentación.** En cinco minutos, defiende una validación de VaR o riesgo de crédito. Describe el modelo, tu aporte, la prueba más informativa y una limitación que afecte una decisión.
  - ensayo: **Caso técnico.** Un modelo de VaR al 99 % registra seis excedencias en 250 días y varias ocurren juntas. Explica cómo revisarías cobertura e independencia y qué evidencia buscarías antes de recomendar un cambio.
  - ensayo: **Repregunta.** ¿Cómo comunicarías el hallazgo a un comité que debe fijar límites? Prepara una respuesta breve con la incertidumbre, una medida de seguimiento y un criterio de escalamiento.
  - ref: https://www.financialriskforecasting.com/notebook/Risk/TestBacktesting.html
  - ref: https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm
