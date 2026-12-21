# Quant Researcher
<!-- color: #f392ad -->
<!-- robot: gafas lupa | papers -->
<!-- recursos: seleccionados -->

Formula hipótesis sobre mercados y las contrasta con datos históricos, modelos estadísticos y simulaciones reproducibles.

> ruta contrastada con programas de finanzas computacionales y perfiles de investigación cuantitativa

## Procesos estocásticos

- Cadenas de Markov y martingalas `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  Distingue estados, información disponible y propiedades de martingala.
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec05_pdf/
  - ejercicio: euler-84
- Movimiento browniano y difusión `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  Simula trayectorias y contrasta sus supuestos con propiedades observadas en retornos.
  - ref: https://www.matem.unam.mx/~geronimo/20201.html
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec14_1_pdf/
  - ejercicio: tubinga-black-scholes
- Monte Carlo `clave` `id:discretizacion-y-monte-carlo` `#matemáticas-financieras-y-procesos-estocásticos`
  Separa error numérico de incertidumbre de simulación con experimentos controlados.
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec19_1_pdf/
  - ejercicio: tubinga-black-scholes

## Econometría y series temporales

- Estacionariedad `clave` `id:estacionariedad-y-diagnostico` `#econometría-y-series-temporales`
  Analiza autocorrelación, cambios de régimen y rupturas antes de ajustar modelos.
  - ref: https://mbujosab.github.io/Econometria-Aplicada/
  - ref: https://otexts.com/fpppy/09-arima.html
  - ejercicio: mit-series-carteras
- Ventanas rodantes `clave` `#finanzas-cuantitativas-y-backtesting`
  Congela el protocolo, separa periodos y purga etiquetas solapadas si el horizonte lo exige.
  - ref: https://otexts.com/fpppy/05-toolbox.html

- Pronóstico y volatilidad `clave` `#econometría-y-series-temporales`
  Compara referencias simples con modelos de media y varianza condicional en ventanas cronológicas.
  - ref: https://economia.uc3m.es/jgonzalo/teaching/TecnicasEconometricas.html
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec17_1_pdf/
- Cointegración `opcional` `#econometría-y-series-temporales`
  Evalúa relaciones de largo plazo sin confundir tendencias compartidas con señal predictiva.
  - ref: https://economia.uc3m.es/jgonzalo/teaching/TecnicasEconometricas.html
  - ref: https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.coint.html

## Machine Learning

- Modelos de referencia `clave` `#aprendizaje-automático`
  Compara regresión regularizada y árboles con referencias económicas sencillas.
  - ref: https://cs229.stanford.edu/main_notes.pdf
  - ejercicio: deep-ml-43
  - ejercicio: deep-ml-20
- Evaluación orientada a decisión `clave` `#evaluación-y-despliegue-de-modelos`
  Contrasta error de predicción, estabilidad transversal y utilidad después de costos simulados.
  - ref: https://scikit-learn.org/stable/auto_examples/applications/plot_time_series_lagged_features.html
- Cambio de régimen `clave` `#evaluación-y-despliegue-de-modelos`
  Mide degradación por periodo, liquidez y grupo de activos.
  - ref: https://www.financialriskforecasting.com/notebook/Risk/ModelRisk.html

## Señales y factores

- Hipótesis económica y factor `clave` `#finanzas-cuantitativas-y-backtesting`
  Documenta una razón económica, la disponibilidad de datos y condiciones de refutación.
  - ref: https://youtu.be/-1iFNJwT7z0
  - ref: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/the-capm-and-apt/
- Exposiciones y neutralización `clave` `#portafolios-y-optimización`
  Separa la señal de factores conocidos, sectores y otras exposiciones.
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec09_pdf/
- Pruebas de robustez `clave` `#investigación`
  Mide sensibilidad a universos, periodos, definiciones y especificaciones alternativas.
  - ref: https://youtu.be/t3W9MQxB3Wc
  - ref: https://ocw.mit.edu/courses/15-450-analytics-of-finance-fall-2010/resources/mit15_450f10_lec09/

## Backtesting y validación

- Sesgos y costos `clave` `#finanzas-cuantitativas-y-backtesting`
  Modela comisiones, deslizamiento y rotación sin anticipación ni sesgo de supervivencia.
  - ref: https://kernc.github.io/backtesting.py/doc/examples/Quick%20Start%20User%20Guide.html
  - ejercicio: deep-ml-1359
  - ejercicio: deep-ml-18
- Informe fuera de muestra `clave` `#investigación`
  Declara resultados negativos, incertidumbre y sensibilidad a costos antes de concluir.
  - ref: https://youtu.be/t3W9MQxB3Wc
  - ref: https://otexts.com/fpppy/05-toolbox.html

## Portafolios

- Covarianzas y diversificación `clave` `#portafolios-y-optimización`
  Compara estimaciones de riesgo y mide concentración y exposición a factores.
  - ref: https://youtu.be/nRyf6z6qyVU
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec13_pdf/
  - ejercicio: deep-ml-10
  - ejercicio: mit-series-carteras
- Optimización restringida `clave` `id:optimizacion-con-restricciones` `#portafolios-y-optimización`
  Compara pesos iguales con pesos optimizados bajo límites de concentración y rotación.
  - ref: https://oikonomicon.udc.es/html/optimizacion-de-carteras-el-modelo-de-markowitz.html
  - ref: https://web.stanford.edu/~boyd/cvxbook/
  - ejercicio: mit-series-carteras
- Atribución de resultados `clave` `id:atribucion-y-estabilidad` `#riesgo-financiero`
  Descompón resultados simulados por fuentes de riesgo y verifica su estabilidad temporal.
  - ref: https://youtu.be/-1iFNJwT7z0
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec09_pdf/

## Proyecto

- Estudio reproducible de un factor `clave` `#finanzas-cuantitativas-y-backtesting`
  Inicial. Publica un estudio factorial con universo histórico, referencia sencilla, prueba cronológica y costos.
  - ref: https://youtu.be/t3W9MQxB3Wc
  - ref: https://otexts.com/fpppy/05-toolbox.html
  - ref: https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html
- Señales y portafolio con restricciones `clave` `#portafolios-y-optimización`
  Integrador. Entrega código y atribución de un backtest con restricciones, sesgos y sensibilidad a costos.
  - ref: https://youtu.be/nRyf6z6qyVU
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec13_pdf/
  - ref: https://pyportfolioopt.readthedocs.io/en/stable/MeanVariance.html

## A postularse

- Entrevistas `opcional`
  Defiende una hipótesis cuantitativa con supuestos, una prueba fuera de muestra y controles de sesgo.
  - linkedin: Quantitative Researcher
  - ensayo: **Presentación.** En cinco minutos, presenta una hipótesis y su motivación. Explica cómo construiste el universo, tu aporte y qué pasó al cambiar período, costos o especificación.
  - ensayo: **Caso técnico.** Probaste veinte variantes de un factor y una parece estable. Diseña un protocolo para medir incertidumbre, controlar pruebas múltiples y reservar datos para una verificación final.
  - ensayo: **Repregunta.** El efecto se concentra en activos ilíquidos. Explica cómo comprobarías si es un artefacto de los datos, del costo simulado o de la hipótesis original.
  - [Probability & Markets — Jane Street](https://www.janestreet.com/probability-markets/) `Sitio` - `Inglés`
  - [Interviewing at Jane Street (Research) — Jane Street](https://www.janestreet.com/join-jane-street/interviewing/) `Sitio` - `Inglés`
