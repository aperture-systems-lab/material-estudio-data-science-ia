# Quantitative ML Researcher
<!-- color: #cfa2ef -->
<!-- robot: birrete lupa | robotito -->
<!-- recursos: seleccionados -->

Investiga modelos predictivos para mercados financieros con datos disponibles en cada fecha, pruebas cronológicas y evaluación económica simulada.

> ruta contrastada con programas y perfiles de investigación de ML aplicado a mercados financieros

## Programación científica

- Python `clave` `id:python-y-datos-en-panel` `#programación-científica`
  Procesa series multiactivo con alineación temporal y registra versiones de datos y código.
  - ref: https://aprendeconalf.es/python-manual/18-pandas.html
  - ref: https://pandas.pydata.org/docs/getting_started/intro_tutorials/
  - ejercicio: kaggle-indexing-selecting-assigning
  - ejercicio: kaggle-renaming-and-combining
  - ejercicio: datalemur-rolling-average-tweets
- Calidad de datos `clave` `id:calidad-de-datos-de-mercado` `#limpieza-de-datos`
  Trata huecos, cierres y eventos corporativos sin mezclar información de diferentes fechas.
  - ref: https://otexts.com/fpppy/02-graphics.html
  - ejercicio: kaggle-handling-missing-values
- Pipelines de investigación `clave` `#ingeniería-de-datos`
  Automatiza transformaciones, guarda insumos y comprueba trazabilidad por fecha de corte.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md

## Matemáticas y optimización

- Álgebra lineal `clave` `id:algebra-lineal-y-covarianza` `#matemáticas-y-estadística`
  Analiza efectos entre activos, covarianzas regularizadas y condicionamiento numérico.
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec09_pdf/
  - ejercicio: deep-ml-10
  - ejercicio: deep-ml-1
  - ejercicio: deep-ml-6
  - ejercicio: deep-ml-9
  - ejercicio: deep-ml-28
  - ejercicio: deep-ml-4
  - ejercicio: deep-ml-19
- Gradientes y regularización `clave` `#aprendizaje-automático`
  Compara objetivos y penalizaciones y revisa sensibilidad al cambio de escala.
  - ref: https://phuijse.github.io/PythonBook/contents/calculus/optimization.html
  - ref: https://cs229.stanford.edu/main_notes.pdf
  - ejercicio: deep-ml-15
  - ejercicio: deep-ml-43
- Optimización restringida `clave` `id:optimizacion-de-decisiones-bajo-restricciones` `#portafolios-y-optimización`
  Relaciona el objetivo estadístico con límites de exposición, concentración y rotación.
  - ref: https://web.stanford.edu/~boyd/cvxbook/
  - ejercicio: mit-series-carteras

## Probabilidad e inferencia

- Dependencia temporal y transversal `clave` `#econometría-y-series-temporales`
  Estima incertidumbre sin asumir independencia de observaciones cercanas o activos relacionados.
  - ref: https://bashtage.github.io/linearmodels/panel/examples/examples.html
  - ejercicio: mit-series-carteras
- Estimación robusta `clave` `#matemáticas-y-estadística`
  Compara estimadores ante extremos, errores de medida y baja relación señal-ruido.
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec08_pdf/
- Pruebas múltiples `clave` `id:pruebas-multiples-y-estabilidad` `#investigación`
  Controla el número de hipótesis y evalúa estabilidad por periodo y universo.
  - ref: https://youtu.be/t3W9MQxB3Wc
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec08_pdf/

## Fundamentos financieros

- Retornos y factores de riesgo `clave` `#portafolios-y-optimización`
  Distingue precios, retornos y exposiciones y define una referencia económica.
  - ref: https://youtu.be/-1iFNJwT7z0
  - ref: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/the-capm-and-apt/
  - ejercicio: datalemur-sql-bloomberg-stock-min-max-1
- Microestructura y costos `clave` `id:microestructura-y-horizonte` `#microestructura-de-mercados`
  Alinea frecuencia, spread y liquidez con el instante de decisión.
  - ref: https://www.faycaldrissi.com/files/HFT_slides/course1.pdf
- Costos y restricciones `clave` `#finanzas-cuantitativas-y-backtesting`
  Modela rotación, comisiones y liquidez para valorar utilidad después de costos.
  - ref: https://www.faycaldrissi.com/files/HFT_2024___Oxford___lecture_notes_2024.pdf#page=8

## Econometría y series temporales

- Estacionariedad `clave` `id:estacionariedad-y-cambios-de-regimen` `#econometría-y-series-temporales`
  Revisa rupturas y estabilidad de modelos entre periodos y activos.
  - ref: https://otexts.com/fpppy/09-arima.html
- Ventanas rodantes `clave` `id:ventanas-rodantes-y-separacion-temporal` `#finanzas-cuantitativas-y-backtesting`
  Valida cronológicamente, purga etiquetas solapadas cuando aplique y reserva una prueba final.
  - ref: https://otexts.com/fpppy/05-toolbox.html

- Referencias econométricas `clave` `#econometría-y-series-temporales`
  Compara referencias ingenuas, regresiones y modelos de volatilidad con un protocolo fijo.
  - ref: https://otexts.com/fpppy/05-toolbox.html
  - ejercicio: deep-ml-14
  - ejercicio: mit-series-carteras
- Modelos de panel `opcional` `#econometría-y-series-temporales`
  Separa efectos temporales y transversales sin usar información simultánea no disponible.
  - ref: https://bashtage.github.io/linearmodels/panel/examples/examples.html

## Representación de datos financieros

- Rasgos disponibles en cada fecha `clave` `#finanzas-cuantitativas-y-backtesting`
  Construye rezagos y ventanas respetando las fechas de publicación y revisión.
  - ref: https://otexts.com/fpppy/05-toolbox.html
- Etiquetas y horizonte de decisión `clave` `#finanzas-cuantitativas-y-backtesting`
  Define objetivos de retorno, volatilidad o ranking con un horizonte explícito y disponibilidad trazable.
  - ref: https://scikit-learn.org/stable/auto_examples/applications/plot_time_series_lagged_features.html

- Señales transversales y normalización `clave` `#programación-científica`
  Ordena y escala por fecha y ajusta transformaciones solo con datos de entrenamiento.
  - ref: https://scikit-learn.org/stable/auto_examples/compose/plot_column_transformer_mixed_types.html
  - ejercicio: deep-ml-16
## Machine Learning

- Modelos de referencia `clave` `id:protocolo-y-modelos-de-referencia` `#investigación`
  Registra hipótesis, métrica primaria, búsqueda de hiperparámetros y criterios de exclusión.
  - ref: https://youtu.be/t3W9MQxB3Wc
  - ref: https://arxiv.org/abs/2003.12206

- Regresión regularizada y árboles `clave` `#aprendizaje-automático`
  Compara modelos simples con ensembles y documenta error y estabilidad fuera de muestra.
  - ref: https://cs229.stanford.edu/main_notes.pdf
  - ejercicio: deep-ml-43
  - ejercicio: deep-ml-14
  - ejercicio: deep-ml-20
- Calibración `clave` `id:calibracion-y-evaluacion-economica` `#evaluación-y-despliegue-de-modelos`
  Distingue desempeño estadístico, calibración, sensibilidad a costos y estabilidad por segmento.
  - ref: https://financialriskforecasting.com/notebook/Volatility/vol.evaluation.html
  - ejercicio: deep-ml-277

## Deep Learning

- Redes para secuencias `clave` `#redes-neuronales`
  Contrasta una arquitectura temporal con modelos ligeros usando el mismo conjunto de información.
  - ref: https://d2l.ai/chapter_recurrent-neural-networks/rnn.html
  - ejercicio: deep-ml-54
- Atención sobre series financieras `opcional` `#modelos-de-lenguaje`
  Evalúa atención causal y máscaras con datos disponibles hasta el instante de predicción.
  - ref: https://d2l.ai/chapter_attention-mechanisms-and-transformers/transformer.html
  - ejercicio: deep-ml-107
  - ejercicio: deep-ml-53
- Regularización con pocos datos `clave` `#redes-neuronales`
  Controla capacidad, parada temprana y variabilidad entre semillas.
  - ref: https://d2l.ai/chapter_linear-regression/weight-decay.html

## Investigación de modelos y señales

- Comparación de familias predictivas `clave` `#aprendizaje-automático`
  Compara referencias lineales, árboles y redes con idéntico universo y presupuesto.
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch08-baggboost-lab.html
  - ejercicio: deep-ml-14
  - ejercicio: deep-ml-54
  - ejercicio: deep-ml-20
- Representaciones y ablaciones `clave` `#investigación`
  Compara rasgos de precio, riesgo y eventos con ablaciones que aíslan el efecto de cada grupo.
  - ref: https://youtu.be/t3W9MQxB3Wc
  - ref: https://arxiv.org/abs/2003.12206

- Señales y exposiciones `clave` `#portafolios-y-optimización`
  Mide persistencia, relación con factores y sensibilidad a restricciones de portafolio.
  - ref: https://youtu.be/nRyf6z6qyVU
  - ref: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/the-capm-and-apt/
- Cambio de régimen `clave` `id:cambio-de-dominio-y-regimen` `#evaluación-y-despliegue-de-modelos`
  Repite pruebas por activo, periodo y nivel de liquidez, con criterios explícitos de fallo.
  - ref: https://www.financialriskforecasting.com/notebook/Risk/ModelRisk.html

## Validación temporal y backtesting

- Sesgos y costos `clave` `id:fugas-supervivencia-y-costos` `#finanzas-cuantitativas-y-backtesting`
  Audita reglas de disponibilidad, universo histórico y ejecución después de comisiones y spreads.
  - ref: https://scikit-learn.org/stable/auto_examples/applications/plot_time_series_lagged_features.html
  - ejercicio: deep-ml-1359
  - ejercicio: deep-ml-18
- Evaluación de robustez `clave` `#riesgo-financiero`
  Somete resultados simulados a shocks de liquidez, cambios de régimen y escenarios de costos.
  - ref: https://financialriskforecasting.com/notebook/Volatility/vol.evaluation.html

## Metodología científica

- Ablaciones y resultados negativos `clave` `#investigación`
  Aísla el aporte de cada componente y comunica incertidumbre y resultados que no se replican.
  - ref: https://youtu.be/t3W9MQxB3Wc
  - ref: https://arxiv.org/abs/2003.12206
- Artefactos reproducibles `clave` `#control-de-versiones`
  Publica semillas, dependencias, código, licencias y el procedimiento para regenerar métricas y tablas.
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html

## Proyecto

- Comparación temporal de pronósticos `clave` `#econometría-y-series-temporales`
  Inicial. Compara pronósticos de volatilidad econométricos y supervisados por fecha y régimen.
  - ref: https://financialriskforecasting.com/notebook/Volatility/vol.evaluation.html
  - ref: https://www.tensorflow.org/tutorials/structured_data/time_series
  - ref: https://arch.readthedocs.io/en/stable/univariate/univariate_volatility_forecasting.html
- Estudio reproducible de señales multiactivo `clave` `#finanzas-cuantitativas-y-backtesting`
  Integrador. Compara modelos y redes temporales con ablaciones, costos y prueba final sin fugas.
  - ref: https://youtu.be/t3W9MQxB3Wc
  - ref: https://www.tensorflow.org/tutorials/structured_data/time_series
  - ref: https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Empirical-Asset-Pricing-in-Machine-Learning.pdf#page=1

## A postularse

- Entrevistas `opcional`
  Defiende un modelo financiero comparando su desempeño temporal y económico con una referencia simple.
  - linkedin: Quantitative Researcher Machine Learning
  - ensayo: **Presentación.** En cinco minutos, presenta un pronóstico o modelo de señales. Aclara cuándo estuvieron disponibles los datos y muestra una comparación contra una referencia lineal fuera de muestra.
  - ensayo: **Caso técnico.** Define etiquetas y validación para pronosticar volatilidad a cinco días con datos multiactivo. Explica cómo evitarías solapamiento entre entrenamiento y prueba y cómo medirías estabilidad por régimen.
  - ensayo: **Repregunta.** El modelo gana en error de pronóstico y pierde tras simular costos. Explica qué utilidad estaba optimizando y qué ablación harías para decidir si aporta valor.
  - [Probability & Markets — Jane Street](https://www.janestreet.com/probability-markets/) `Sitio` - `Inglés`
  - ref: https://huyenchip.com/ml-interviews-book/
