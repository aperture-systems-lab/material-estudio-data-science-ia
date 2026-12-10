# Risk Quant
<!-- color: #e886a4 -->
<!-- robot: corbatin grafica | barras -->

Cuantifica el riesgo financiero, valida modelos y comunica supuestos, incertidumbre y límites.

> ruta contrastada con programas de finanzas cuantitativas y documentación de supervisores financieros

## Programación y datos

- Python y SQL auditables `clave` `#programación-científica`
  calcula exposiciones y pérdidas en Python y concilia agregados con consultas reproducibles
- Calidad y linaje `clave` `#limpieza-de-datos`
  controla claves, moneda, calendarios, faltantes y fuentes antes de calcular métricas
- Controles de ejecución `clave` `#control-de-versiones`
  versiona insumos, parámetros y resultados para repetir el cálculo a una fecha de corte

## Matemáticas y métodos numéricos

- Álgebra lineal y sensibilidad `clave` `#matemáticas-y-estadística`
  usa covarianzas, descomposiciones y gradientes para explicar exposiciones y pérdidas
- Interpolación y solución numérica `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  calibra curvas y revisa convergencia, extrapolación y estabilidad
- Optimización restringida `clave` `#portafolios-y-optimización`
  mide sensibilidad a restricciones y separa riesgo de estimación de error numérico

## Probabilidad e inferencia

- Distribuciones y colas `clave` `#matemáticas-y-estadística`
  compara distribuciones, dependencia y comportamiento en extremos
- Estimación y remuestreo `clave` `#matemáticas-y-estadística`
  cuantifica incertidumbre en parámetros y cuantiles con remuestreo que respete dependencia
- Diagnósticos de modelos `clave` `#econometría-y-series-temporales`
  revisa calibración, estabilidad, autocorrelación y cambios de régimen

## Matemáticas financieras

- Descuento y curvas de tasas `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  valora flujos y explica duración, convexidad y sensibilidad a cambios de curva
- Derivados y griegas `clave` `#derivados-financieros`
  representa pagos y separa exposición lineal, convexidad y riesgo de volatilidad
- Agregación de exposiciones `clave` `#portafolios-y-optimización`
  unifica moneda y horizonte y concilia exposiciones por producto, factor y cartera
  - ref: https://youtu.be/nRyf6z6qyVU

## Procesos estocásticos

- Difusiones y choques `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  simula trayectorias y contrasta supuestos de continuidad y dependencia
- Regímenes y transiciones `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  modela estados de mercado o calificación e interpreta probabilidades de transición
- Saltos y dependencia de colas `opcional` `#riesgo-financiero`
  mide sensibilidad de pérdidas extremas a choques y dependencia no lineal

## Riesgo de mercado

- VaR y pérdida esperada en cola `clave` `#riesgo-financiero`
  compara VaR y expected shortfall, y mide sensibilidad a método, horizonte y nivel de confianza
- Coberturas y factores `clave` `#portafolios-y-optimización`
  atribuye riesgo a tasas, divisas y otros factores y mide exposición residual tras simular coberturas
- Validación de pérdidas `clave` `#riesgo-financiero`
  compara pronósticos con pérdidas observadas, analiza excedencias y revisa el efecto de la liquidez

## Riesgo de crédito

- Probabilidad de incumplimiento, LGD y EAD `clave` `#riesgo-financiero`
  estima o simula componentes de pérdida esperada y documenta horizontes y supuestos
- Migración y concentración `clave` `#riesgo-financiero`
  modela cambios de calificación y escenarios de concentración sectorial
- Calibración y discriminación `clave` `#evaluación-y-despliegue-de-modelos`
  separa ordenamiento de probabilidades calibradas y evalúa por fecha y segmento

## Monte Carlo y pruebas de estrés

- Monte Carlo y convergencia `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  simula escenarios con semillas registradas y estima error de simulación
- Escenarios macro y de liquidez `clave` `#riesgo-financiero`
  aplica choques coherentes, compara bases y registra cambios en supuestos y exposiciones
- Estrés inverso `opcional` `#riesgo-financiero`
  explora qué escenarios simulados superarían límites y evalúa la plausibilidad de los supuestos

## Validación de modelos

- Validación independiente `clave` `#riesgo-financiero`
  evalúa solidez conceptual, pruebas fuera de muestra y resultados contra referencias
  - ref: https://youtu.be/t3W9MQxB3Wc
- Sensibilidad y modelos alternativos `clave` `#evaluación-y-despliegue-de-modelos`
  compara especificaciones y documenta errores, límites y criterios de uso
- Monitoreo y cambios `clave` `#operaciones-de-aprendizaje-automático`
  establece pruebas periódicas y registra cambios, responsables y escalamiento de incidencias

## Gobernanza y regulación

- Marcos prudenciales `clave` `#riesgo-financiero`
  distingue principios de Basilea y aplicación por jurisdicción y fecha de referencia
- Inventario y controles `clave` `#riesgo-financiero`
  documenta dueño, uso, límites, validaciones y criterios de aprobación de cada modelo
- Comunicación de riesgo `clave` `#visualización-de-datos`
  presenta pérdidas esperadas, escenarios adversos e incertidumbre con unidades y horizontes claros

## Proyecto

- Informe de riesgo de mercado histórico `clave` `#riesgo-financiero`
  Inicial. Calcula VaR y expected shortfall en series históricas, compara métodos y entrega un informe de excedencias y sensibilidad.
- Simulador de estrés de crédito `clave` `#riesgo-financiero`
  Integrador. Genera una cartera sintética, simula shocks y entrega pérdidas, pruebas de calibración y una ficha de gobierno del modelo.

## A postularse

- Entrevistas `opcional` `#riesgo-financiero`
  explica supuestos, límites y validación independiente a públicos técnicos y de negocio
