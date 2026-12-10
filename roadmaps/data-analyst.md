# Data Analyst
<!-- color: #49c5b6 -->
<!-- robot: gafas | barras -->

Convierte datos en respuestas, indicadores y decisiones de negocio

> ruta orientada a perfiles de Data Analyst junior y Business Intelligence Analyst

## Fundamentos

- Preguntas de negocio `clave`
  convertir una necesidad en una pregunta que se pueda responder con datos
  - ref: https://datos.gob.es/es/guias-e-informes/como-afrontar-un-proyecto-de-analisis-de-datos
- Tipos de datos y calidad `clave` `#limpieza-de-datos`
  variables, unidades, granularidad, fuentes y sesgos
- Indicadores (KPIs) `clave`
  definir qué medir, cómo calcularlo y contra qué compararlo
  - [Get started with Microsoft data analytics — Microsoft Learn](https://learn.microsoft.com/en-us/training/paths/data-analytics-microsoft/) `Curso` - `Inglés`

## Excel

- Fórmulas y tablas `clave` `#inteligencia-de-negocios`
  BUSCARX, SUMAR.SI.CONJUNTO, fechas, filtros y referencias
  - [Análisis de datos en Excel — Microsoft](https://support.microsoft.com/es-es/excel/analyze-data-in-excel) `Sitio` - `Español`
- Tablas dinámicas `clave` `#inteligencia-de-negocios`
  resumir y comparar datos sin programar
  - [Tablas dinámicas y gráficos dinámicos — Microsoft](https://support.microsoft.com/es-es/excel/overview-of-pivottables-and-pivotcharts) `Sitio` - `Español`
- Power Query `clave` `#inteligencia-de-negocios`
  importar, unir y transformar datos de forma repetible
  - [Power Query y Power Pivot en Excel — Microsoft](https://support.microsoft.com/es-es/excel/learn-to-use-power-query-and-power-pivot-in-excel) `Sitio` - `Español`

## SQL

- Consultas básicas `clave` `#bases-de-datos`
  SELECT, WHERE, GROUP BY, HAVING y agregaciones
  - [Kaggle Learn — Intro to SQL](https://www.kaggle.com/learn/intro-to-sql) `Curso` - `Inglés`
- Consultas entre tablas `clave` `#bases-de-datos`
  JOINs, subconsultas, CTEs y control de duplicados
- Funciones de ventana `clave` `#bases-de-datos`
  rankings, acumulados y comparaciones entre periodos
  - [Kaggle Learn — Advanced SQL](https://www.kaggle.com/learn/advanced-sql) `Curso` - `Inglés`

## Estadística

- Estadística descriptiva `clave` `#matemáticas-y-estadística`
  media, mediana, varianza, cuantiles y distribuciones
  - [OpenIntro Statistics](https://www.openintro.org/book/os/) `Libro` - `Inglés`
- Probabilidad y muestreo `clave` `#matemáticas-y-estadística`
  representatividad, sesgos y variabilidad muestral
- Inferencia estadística `clave` `#matemáticas-y-estadística`
  intervalos de confianza, pruebas de hipótesis y tamaño del efecto
  - [StatQuest — Josh Starmer](https://www.youtube.com/@statquest) `Video` - `Inglés`
- Correlación y regresión
  entender relaciones sin confundir asociación con causalidad
  - ref: https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/indice
- A/B testing `opcional`
  comparar alternativas con experimentos controlados
  - [Trustworthy Online Controlled Experiments](https://experimentguide.com/) `Libro` - `Inglés`

## Programación

- Python `clave` `#programación`
  funciones, estructuras de datos y notebooks
- NumPy y pandas `clave` `#programación-científica`
  transformar, agrupar y combinar tablas
  - [Kaggle Learn — Pandas](https://www.kaggle.com/learn/pandas) `Curso` - `Inglés`
- Git `#control-de-versiones`
  versionar análisis y documentar cambios
- Práctica de análisis en Python `alternativa` `id:r` `#programación-científica`
  integra importación, transformación y resumen en un cuaderno reproducible

## Limpieza de datos

- Datos faltantes y atípicos `clave` `#limpieza-de-datos`
  detectar, investigar y decidir cómo tratarlos
- Calidad y validación `clave`
  revisar duplicados, tipos, llaves, rangos y totales antes y después de unir tablas
  - ref: https://wesmckinney.com/book/
- Trazabilidad
  conservar datos originales y documentar las transformaciones
  - [Kaggle Learn — Data Cleaning](https://www.kaggle.com/learn/data-cleaning) `Curso` - `Inglés`

## Análisis exploratorio

- Análisis exploratorio (EDA) `clave`
  estudiar distribuciones, relaciones, grupos y patrones
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python
- Matplotlib y seaborn `clave` `#visualización-de-datos`
  histogramas, boxplots, dispersión y series de tiempo
  - [Kaggle Learn — Data Visualization](https://www.kaggle.com/learn/data-visualization) `Curso` - `Inglés`
- Métricas de negocio `clave`
  crecimiento, variaciones porcentuales, conversión y retención
  - ref: https://amplitude.com/guides/product-analytics
- Análisis temporal
  tendencias, estacionalidad y comparaciones entre periodos
  - ref: https://otexts.com/fpppy/
- Segmentación y cohortes `clave` `#visualización-de-datos`
  compara conversión o retención por cohorte y revisa que los grupos tengan denominadores comparables

## Business Intelligence

- Power BI `clave` `#inteligencia-de-negocios`
  conectar y transformar fuentes de datos
  - [Preparación de datos para el análisis con Power BI — Microsoft Learn](https://learn.microsoft.com/es-es/training/paths/prepare-data-power-bi/) `Curso` - `Español`
- Modelado dimensional `clave` `#ingeniería-de-datos`
  tablas de hechos y dimensiones, relaciones y esquema estrella
  - [Modelar datos con Power BI — Microsoft Learn](https://learn.microsoft.com/es-es/training/paths/model-data-power-bi/) `Curso` - `Español`
- DAX `clave` `#inteligencia-de-negocios`
  medidas, CALCULATE, contexto de filtro e inteligencia de tiempo
  - [Uso de DAX en los modelos semánticos de Power BI — Microsoft Learn](https://learn.microsoft.com/es-es/training/paths/dax-power-bi/) `Curso` - `Español`
- Dashboards `clave`
  indicadores, filtros, navegación y reportes que respondan preguntas
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/desktop-excel-stunning-report
- Publicación y seguridad `clave`
  programar actualizaciones, probar acceso por filas y revisar qué datos sensibles pueden publicarse
  - ref: https://learn.microsoft.com/es-es/training/paths/manage-secure-power-bi/
- Tableau `alternativa`
  otra herramienta para crear dashboards
  - [Tableau Public](https://public.tableau.com/) `Sitio` - `Inglés`

## Comunicación

- Storytelling `clave` `#visualización-de-datos`
  elegir la gráfica adecuada y destacar el mensaje principal
  - [Storytelling with Data](https://www.storytellingwithdata.com/blog) `Sitio` - `Inglés`
- Interpretación y recomendaciones `clave`
  explicar resultados, incertidumbre y limitaciones sin exagerar conclusiones
  - ref: https://analysisfunction.civilservice.gov.uk/policy-store/communicating-quality-uncertainty-and-change/
- Comunicación con el negocio
  presentar un resumen ejecutivo y proponer acciones medibles
  - ref: https://observatoriodedatos.uai.cl/wp-content/uploads/2023/12/storytelling-de-datos-guia-1.pdf

## Proyecto

- Análisis de ventas `clave` `#conjuntos-de-datos`
  Inicial. Limpia ventas, concilia totales con SQL y publica un dashboard de margen y crecimiento con un diccionario de indicadores.
- Análisis de datos abiertos de Colombia `clave` `#conjuntos-de-datos`
  Integrador. Formula una pregunta, contrasta dos fuentes públicas y entrega un análisis reproducible con visualizaciones, incertidumbre y recomendaciones.

## A postularse

- Entrevistas `opcional`
  SQL en vivo, Excel, estadística, interpretación de gráficas y casos de negocio
  - [DataLemur (preguntas de SQL y estadística)](https://datalemur.com/) `Sitio` - `Inglés`
- Portafolio `clave`
  dos proyectos con datos, código, README, visualizaciones y conclusiones
  - ref: https://docs.github.com/es/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
- Certificación PL-300 `opcional`
  preparar el examen de Power BI Data Analyst Associate (el examen puede tener costo)
  - [Guía de estudio PL-300 — Microsoft Learn](https://learn.microsoft.com/es-es/credentials/certifications/resources/study-guides/pl-300) `Sitio` - `Español`
