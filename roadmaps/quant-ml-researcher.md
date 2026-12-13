# Quantitative ML Researcher
<!-- color: #cfa2ef -->
<!-- robot: birrete lupa | robotito -->
<!-- recursos: seleccionados -->

Investiga modelos predictivos para mercados financieros con datos disponibles en cada fecha, pruebas cronológicas y evaluación económica simulada.

> ruta contrastada con programas y perfiles de investigación de ML aplicado a mercados financieros

## Programación científica

- Python y datos en panel `clave` `#programación-científica`
  procesa series multiactivo con alineación temporal y registra versiones de datos y código
  - ref: https://pandas.pydata.org/docs/getting_started/intro_tutorials/
  - ref: https://www.postgresql.org/docs/current/tutorial-window.html
  - ref: https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1007007
  - ejercicio: kaggle-indexing-selecting-assigning
  - ejercicio: kaggle-renaming-and-combining
  - ejercicio: datalemur-rolling-average-tweets
- Calidad de datos de mercado `clave` `#limpieza-de-datos`
  trata huecos, cierres y eventos corporativos sin mezclar información de diferentes fechas
  - ref: https://www.crsp.org/wp-content/uploads/guides/CRSP_Market_Indexes_Methodology_Guide_January_2025.pdf#page=43
  - ref: https://alfred.stlouisfed.org/help/downloaddata
  - ref: https://otexts.com/fpppy/02-graphics.html
  - ejercicio: kaggle-handling-missing-values
- Pipelines de investigación `clave` `#ingeniería-de-datos`
  automatiza transformaciones, guarda insumos y comprueba trazabilidad por fecha de corte
  - ref: https://doc.dvc.org/start
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/04-incremental-models-and-source-freshness.md
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/04-analytics-engineering/05-data-quality-and-model-contracts.md

## Matemáticas y optimización

- Álgebra lineal y covarianza `clave` `#matemáticas-y-estadística`
  analiza efectos entre activos, covarianzas regularizadas y condicionamiento numérico
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec09_pdf/
  - ref: https://scikit-learn.org/stable/modules/generated/sklearn.covariance.LedoitWolf.html
  - ref: https://pyportfolioopt.readthedocs.io/en/stable/RiskModels.html
  - ejercicio: deep-ml-10
  - ejercicio: deep-ml-1
  - ejercicio: deep-ml-6
  - ejercicio: deep-ml-9
  - ejercicio: deep-ml-28
- Gradientes y regularización `clave` `#aprendizaje-automático`
  compara objetivos y penalizaciones y revisa sensibilidad al cambio de escala
  - ref: https://cs229.stanford.edu/main_notes.pdf
  - ref: https://phuijse.github.io/PythonBook/contents/calculus/optimization.html
  - ref: https://d2l.ai/chapter_linear-regression/weight-decay.html
  - ejercicio: deep-ml-15
  - ejercicio: deep-ml-43
- Optimización de decisiones bajo restricciones `clave` `#portafolios-y-optimización`
  relaciona el objetivo estadístico con límites de exposición, concentración y rotación
  - ref: https://web.stanford.edu/~boyd/cvxbook/
  - ref: https://pyportfolioopt.readthedocs.io/en/stable/MeanVariance.html
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec13_pdf/
  - ejercicio: mit-series-carteras

## Probabilidad e inferencia

- Dependencia temporal y transversal `clave` `#econometría-y-series-temporales`
  estima incertidumbre sin asumir independencia de observaciones cercanas o activos relacionados
  - ref: https://bashtage.github.io/linearmodels/panel/examples/examples.html
  - ref: https://arch.readthedocs.io/en/stable/bootstrap/timeseries-bootstraps.html
  - ref: https://www.statsmodels.org/stable/generated/statsmodels.regression.linear_model.RegressionResults.get_robustcov_results.html
  - ejercicio: mit-series-carteras
- Estimación robusta `clave` `#matemáticas-y-estadística`
  compara estimadores ante extremos, errores de medida y baja relación señal-ruido
  - ref: https://arch.readthedocs.io/en/stable/bootstrap/timeseries-bootstraps.html
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec08_pdf/
  - ref: https://scikit-learn.org/stable/modules/generated/sklearn.covariance.LedoitWolf.html
- Pruebas múltiples y estabilidad `clave` `#investigación`
  controla el número de hipótesis y evalúa estabilidad por periodo y universo
  - ref: https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/mit18_642_f24_lec08_pdf/
  - ref: https://www.nber.org/papers/w20592
  - ref: https://youtu.be/t3W9MQxB3Wc

## Fundamentos financieros

- Retornos y factores de riesgo `clave` `#portafolios-y-optimización`
  distingue precios, retornos y exposiciones y define una referencia económica
  - ref: https://www.bauer.uh.edu/rsusmel/phd/Fama-French_JFE93.pdf
  - ref: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/the-capm-and-apt/
  - ref: https://youtu.be/-1iFNJwT7z0
- Microestructura y horizonte `clave` `#microestructura-de-mercados`
  alinea frecuencia, spread y liquidez con el instante de decisión
  - ref: https://www.faycaldrissi.com/files/HFT_slides/course1.pdf
  - ref: https://www.faycaldrissi.com/files/HFT_2024___Oxford___lecture_notes_2024.pdf#page=8
  - ref: https://arxiv.org/abs/1011.6402
- Costos y restricciones `clave` `#finanzas-cuantitativas-y-backtesting`
  modela rotación, comisiones y liquidez para valorar utilidad después de costos
  - ref: https://www.faycaldrissi.com/files/HFT_2024___Oxford___lecture_notes_2024.pdf#page=8
  - ref: https://kernc.github.io/backtesting.py/doc/examples/Quick%20Start%20User%20Guide.html
  - ref: https://www.quantconnect.com/docs/v2/writing-algorithms/reality-modeling/transaction-fees/key-concepts

## Econometría y series temporales

- Estacionariedad y cambios de régimen `clave` `#econometría-y-series-temporales`
  revisa rupturas y estabilidad de modelos entre periodos y activos
  - ref: https://otexts.com/fpppy/09-arima.html
  - ref: https://www.statsmodels.org/stable/examples/notebooks/generated/stationarity_detrending_adf_kpss.html
  - ref: https://www.statsmodels.org/stable/examples/notebooks/generated/markov_regression.html
- Ventanas rodantes y separación temporal `clave` `#finanzas-cuantitativas-y-backtesting`
  valida cronológicamente, purga etiquetas solapadas cuando aplique y reserva una prueba final
  - ref: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html
  - ref: https://otexts.com/fpppy/05-toolbox.html
  - ref: https://skforecast.org/latest/user_guides/backtesting.html

- Referencias econométricas `clave` `#econometría-y-series-temporales`
  compara referencias ingenuas, regresiones y modelos de volatilidad con un protocolo fijo
  - ref: https://otexts.com/fpppy/05-toolbox.html
  - ref: https://arch.readthedocs.io/en/stable/univariate/univariate_volatility_forecasting.html
  - ref: https://financialriskforecasting.com/notebook/Volatility/vol.evaluation.html
  - ejercicio: deep-ml-14
  - ejercicio: mit-series-carteras
- Modelos de panel `opcional` `#econometría-y-series-temporales`
  separa efectos temporales y transversales sin usar información simultánea no disponible
  - ref: https://bashtage.github.io/linearmodels/panel/examples/examples.html
  - ref: https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Empirical-Asset-Pricing-in-Machine-Learning.pdf#page=1

## Representación de datos financieros

- Rasgos disponibles en cada fecha `clave` `#finanzas-cuantitativas-y-backtesting`
  construye rezagos y ventanas respetando las fechas de publicación y revisión
  - ref: https://scikit-learn.org/stable/auto_examples/applications/plot_time_series_lagged_features.html
  - ref: https://alfred.stlouisfed.org/help/downloaddata
  - ref: https://otexts.com/fpppy/05-toolbox.html
- Etiquetas y horizonte de decisión `clave` `#finanzas-cuantitativas-y-backtesting`
  define objetivos de retorno, volatilidad o ranking con un horizonte explícito y disponibilidad trazable
  - ref: https://scikit-learn.org/stable/auto_examples/applications/plot_time_series_lagged_features.html
  - ref: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html
  - ref: https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Empirical-Asset-Pricing-in-Machine-Learning.pdf#page=1

- Señales transversales y normalización `clave` `#programación-científica`
  ordena y escala por fecha y ajusta transformaciones solo con datos de entrenamiento
  - ref: https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Empirical-Asset-Pricing-in-Machine-Learning.pdf#page=1
  - ref: https://scikit-learn.org/stable/auto_examples/compose/plot_column_transformer_mixed_types.html
  - ref: https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html
  - ejercicio: deep-ml-16
## Machine Learning

- Protocolo y modelos de referencia `clave` `#investigación`
  registra hipótesis, métrica primaria, búsqueda de hiperparámetros y criterios de exclusión
  - ref: https://arxiv.org/abs/2003.12206
  - ref: https://youtu.be/t3W9MQxB3Wc
  - ref: https://www.nber.org/papers/w20592

- Regresión regularizada y árboles `clave` `#aprendizaje-automático`
  compara modelos simples con ensembles y documenta error y estabilidad fuera de muestra
  - ref: https://cs229.stanford.edu/main_notes.pdf
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch08-baggboost-lab.html
  - ref: https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Empirical-Asset-Pricing-in-Machine-Learning.pdf#page=1
  - ejercicio: deep-ml-43
  - ejercicio: deep-ml-14
  - ejercicio: deep-ml-20
- Calibración y evaluación económica `clave` `#evaluación-y-despliegue-de-modelos`
  distingue desempeño estadístico, calibración, sensibilidad a costos y estabilidad por segmento
  - ref: https://scikit-learn.org/stable/modules/calibration.html
  - ref: https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Empirical-Asset-Pricing-in-Machine-Learning.pdf#page=1
  - ref: https://financialriskforecasting.com/notebook/Volatility/vol.evaluation.html
  - ejercicio: deep-ml-277

## Deep Learning

- Redes para secuencias `clave` `#redes-neuronales`
  contrasta una arquitectura temporal con modelos ligeros usando el mismo conjunto de información
  - ref: https://d2l.ai/chapter_recurrent-neural-networks/rnn.html
  - ref: https://www.tensorflow.org/tutorials/structured_data/time_series
  - ref: https://scikit-learn.org/stable/auto_examples/applications/plot_time_series_lagged_features.html
  - ejercicio: deep-ml-54
- Atención sobre series financieras `opcional` `#modelos-de-lenguaje`
  evalúa atención causal y máscaras con datos disponibles hasta el instante de predicción
  - ref: https://d2l.ai/chapter_attention-mechanisms-and-transformers/transformer.html
  - ref: https://docs.pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html
  - ref: https://www.tensorflow.org/tutorials/structured_data/time_series
  - ejercicio: deep-ml-107
  - ejercicio: deep-ml-53
- Regularización con pocos datos `clave` `#redes-neuronales`
  controla capacidad, parada temprana y variabilidad entre semillas
  - ref: https://d2l.ai/chapter_linear-regression/weight-decay.html
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch05-resample-lab.html
  - ref: https://www.tensorflow.org/tutorials/structured_data/time_series

## Investigación de modelos y señales

- Comparación de familias predictivas `clave` `#aprendizaje-automático`
  compara referencias lineales, árboles y redes con idéntico universo y presupuesto
  - ref: https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Empirical-Asset-Pricing-in-Machine-Learning.pdf#page=1
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch08-baggboost-lab.html
  - ref: https://www.tensorflow.org/tutorials/structured_data/time_series
  - ejercicio: deep-ml-14
  - ejercicio: deep-ml-54
  - ejercicio: deep-ml-20
- Representaciones y ablaciones `clave` `#investigación`
  compara rasgos de precio, riesgo y eventos con ablaciones que aíslan el efecto de cada grupo
  - ref: https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Empirical-Asset-Pricing-in-Machine-Learning.pdf#page=1
  - ref: https://arxiv.org/abs/2003.12206
  - ref: https://youtu.be/t3W9MQxB3Wc

- Señales y exposiciones `clave` `#portafolios-y-optimización`
  mide persistencia, relación con factores y sensibilidad a restricciones de portafolio
  - ref: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/the-capm-and-apt/
  - ref: https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Empirical-Asset-Pricing-in-Machine-Learning.pdf#page=1
  - ref: https://youtu.be/nRyf6z6qyVU
- Cambio de dominio y régimen `clave` `#evaluación-y-despliegue-de-modelos`
  repite pruebas por activo, periodo y nivel de liquidez, con criterios explícitos de fallo
  - ref: https://www.statsmodels.org/stable/examples/notebooks/generated/markov_regression.html
  - ref: https://www.financialriskforecasting.com/notebook/Risk/ModelRisk.html
  - ref: https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Empirical-Asset-Pricing-in-Machine-Learning.pdf#page=1

## Validación temporal y backtesting

- Fugas, supervivencia y costos `clave` `#finanzas-cuantitativas-y-backtesting`
  audita reglas de disponibilidad, universo histórico y ejecución después de comisiones y spreads
  - ref: https://scikit-learn.org/stable/auto_examples/applications/plot_time_series_lagged_features.html
  - ref: https://www.crsp.org/wp-content/uploads/guides/CRSP_Market_Indexes_Methodology_Guide_January_2025.pdf#page=43
  - ref: https://kernc.github.io/backtesting.py/doc/backtesting/backtesting.html#backtesting.backtesting.Backtest
  - ref: https://alfred.stlouisfed.org/help/downloaddata
- Evaluación de robustez `clave` `#riesgo-financiero`
  somete resultados simulados a shocks de liquidez, cambios de régimen y escenarios de costos
  - ref: https://financialriskforecasting.com/notebook/Volatility/vol.evaluation.html
  - ref: https://eba.europa.eu/sites/default/files/2026-11/2a077772-ee1f-4aac-8184-e12e70e438d3/2027%20EU-wide%20stress%20test%20-%20Methodological%20Note.pdf#page=13
  - ref: https://www.bis.org/publications/fx-execution-algorithms-and-market-functioning

## Metodología científica

- Ablaciones y resultados negativos `clave` `#investigación`
  aísla el aporte de cada componente y comunica incertidumbre y resultados que no se replican
  - ref: https://arxiv.org/abs/2003.12206
  - ref: https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Empirical-Asset-Pricing-in-Machine-Learning.pdf#page=1
  - ref: https://youtu.be/t3W9MQxB3Wc
- Artefactos reproducibles `clave` `#control-de-versiones`
  publica semillas, dependencias, código, licencias y el procedimiento para regenerar métricas y tablas
  - ref: https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1007007
  - ref: https://doc.dvc.org/start
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html

## Proyecto

- Comparación temporal de pronósticos `clave` `#econometría-y-series-temporales`
  Inicial. Compara pronósticos de volatilidad econométricos y supervisados por fecha y régimen.
  - ref: https://arch.readthedocs.io/en/stable/univariate/univariate_volatility_forecasting.html
  - ref: https://financialriskforecasting.com/notebook/Volatility/vol.evaluation.html
  - ref: https://www.tensorflow.org/tutorials/structured_data/time_series
- Estudio reproducible de señales multiactivo `clave` `#finanzas-cuantitativas-y-backtesting`
  Integrador. Compara modelos y redes temporales con ablaciones, costos y prueba final sin fugas.
  - ref: https://www.aqr.com/-/media/AQR/Documents/Journal-Articles/Empirical-Asset-Pricing-in-Machine-Learning.pdf#page=1
  - ref: https://www.tensorflow.org/tutorials/structured_data/time_series
  - ref: https://www.davidhbailey.com/dhbpapers/overfitting.pdf
  - ref: https://youtu.be/t3W9MQxB3Wc

## A postularse

- Entrevistas `opcional` `#investigación`
  Defiende un modelo financiero comparando su desempeño temporal y económico con una referencia simple.
  - linkedin: Quantitative Researcher Machine Learning
  - ensayo: **Presentación.** En cinco minutos, presenta un pronóstico o modelo de señales. Aclara cuándo estuvieron disponibles los datos y muestra una comparación contra una referencia lineal fuera de muestra.
  - ensayo: **Caso técnico.** Define etiquetas y validación para pronosticar volatilidad a cinco días con datos multiactivo. Explica cómo evitarías solapamiento entre entrenamiento y prueba y cómo medirías estabilidad por régimen.
  - ensayo: **Repregunta.** El modelo gana en error de pronóstico y pierde tras simular costos. Explica qué utilidad estaba optimizando y qué ablación harías para decidir si aporta valor.
  - ref: https://scikit-learn.org/stable/auto_examples/applications/plot_time_series_lagged_features.html
  - ref: https://arxiv.org/abs/2003.12206
  - ref: https://youtu.be/t3W9MQxB3Wc
