# Data Analyst
<!-- color: #49c5b6 -->
<!-- robot: gafas | barras -->
<!-- recursos: seleccionados -->

Convierte datos en respuestas, indicadores y decisiones de negocio

> ruta orientada a perfiles de Data Analyst junior y Business Intelligence Analyst

## Fundamentos

- Preguntas de negocio `clave`
  convertir una necesidad en una pregunta que se pueda responder con datos
  En el caso Yammer, define primero la actividad semanal y ordena hipótesis. Usa los casos de McKinney para practicar un análisis completo con datos descargables.
  - ref: https://www.thoughtspot.com/sql-tutorial/a-drop-in-user-engagement
  - ref: https://wesmckinney.com/book/data-analysis-examples

- Tipos de datos y calidad `clave` `#limpieza-de-datos`
  variables, unidades, granularidad, fuentes y sesgos
  - ref: https://ds100.org/course-notes-su23/eda/eda.html
  - ref: https://github.com/Quartz/bad-data-guide

- Indicadores (KPIs) `clave`
  definir qué medir, cómo calcularlo y contra qué compararlo
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/sample-sales-returns
  - ref: https://www.thoughtspot.com/sql-tutorial/a-drop-in-user-engagement

## Excel

- Fórmulas y tablas `clave` `#inteligencia-de-negocios`
  BUSCARX, SUMAR.SI.CONJUNTO, fechas, filtros y referencias
  - ref: https://www.lukebarousse.com/excel

- Tablas dinámicas `clave` `#inteligencia-de-negocios`
  resumir y comparar datos sin programar
  - ref: https://www.lukebarousse.com/excel
  - ref: https://support.microsoft.com/es-es/excel/get-started/create-a-pivottable-to-analyze-worksheet-data

- Power Query `clave` `#inteligencia-de-negocios`
  importar, unir y transformar datos de forma repetible
  - ref: https://www.lukebarousse.com/excel
  - ref: https://learn.microsoft.com/es-es/power-query/merge-queries-overview

## SQL

- Consultas básicas `clave` `#bases-de-datos`
  SELECT, WHERE, GROUP BY, HAVING y agregaciones
  - ref: https://cs50.harvard.edu/sql/weeks/0/
  - ref: https://www.aprendesql.dev/
  - ref: https://www.kaggle.com/learn/intro-to-sql

- Consultas entre tablas `clave` `#bases-de-datos`
  JOINs, subconsultas, CTEs y control de duplicados
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ref: https://www.postgresql.org/docs/current/queries-with.html

- Funciones de ventana `clave` `#bases-de-datos`
  rankings, acumulados y comparaciones entre periodos
  - ref: https://www.thoughtspot.com/sql-tutorial/sql-window-functions
  - ref: https://www.postgresql.org/docs/current/tutorial-window.html
  - ref: https://www.kaggle.com/learn/advanced-sql

## Estadística

- Estadística descriptiva `clave` `#matemáticas-y-estadística`
  media, mediana, varianza, cuantiles y distribuciones
  - ref: https://www.openintro.org/book/os/
  - ref: https://allendowney.github.io/ThinkStats/chap01.html

- Probabilidad y muestreo `clave` `#matemáticas-y-estadística`
  representatividad, sesgos y variabilidad muestral
  - ref: https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/indice
  - ref: https://es.khanacademy.org/math/statistics-probability
  - ref: https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/1-2-datos-muestreo-y-variacion-de-datos-y-muestreo

- Inferencia estadística `clave` `#matemáticas-y-estadística`
  intervalos de confianza, pruebas de hipótesis y tamaño del efecto
  - ref: https://cienciadedatos.net/documentos/pystats04-bootstrapping-python
  - ref: https://phuijse.github.io/PythonBook/contents/statistics/hypothesis.html

- Correlación y regresión
  entender relaciones sin confundir asociación con causalidad
  - ref: https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/12-introduccion

- A/B testing `opcional`
  comparar alternativas con experimentos controlados
  - ref: https://www.thoughtspot.com/sql-tutorial/validating-ab-test-results
  - ref: https://inferentialthinking.com/chapters/12/1/ab-testing/index.html
  - ref: https://experimentguide.com/

## Programación

- Python `clave` `#programación`
  funciones, estructuras de datos y notebooks
  - ref: https://programming-25.mooc.fi/
  - ref: https://docs.python.org/es/3/tutorial/

- NumPy y pandas `clave` `#programación-científica`
  transformar, agrupar y combinar tablas
  - ref: https://aprendeconalf.es/python-manual/18-pandas.html
  - ref: https://aprendeconalf.es/python-manual/17-numpy.html
  - ref: https://wesmckinney.com/book/data-aggregation
  - ref: https://www.kaggle.com/learn/pandas

- Git `#control-de-versiones`
  versionar análisis y documentar cambios
  - ref: https://git-scm.com/book/es/v2
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo

- Práctica de análisis en Python `alternativa` `id:r` `#programación-científica`
  integra importación, transformación y resumen en un cuaderno reproducible
  - ref: https://datacarpentry.github.io/python-ecology-lesson/

## Limpieza de datos

- Datos faltantes y atípicos `clave` `#limpieza-de-datos`
  detectar, investigar y decidir cómo tratarlos
  - ref: https://wesmckinney.com/book/data-cleaning
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python

- Calidad y validación `clave`
  revisar duplicados, tipos, llaves, rangos y totales antes y después de unir tablas
  Registra filas, claves duplicadas y totales antes y después del JOIN. Explica cualquier multiplicación de filas antes de calcular el indicador.
  - ref: https://wesmckinney.com/book/data-wrangling
  - ref: https://github.com/Quartz/bad-data-guide

- Trazabilidad
  conservar datos originales y documentar las transformaciones
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ref: https://github.com/ndkn-code/online-retail-analytics/blob/main/README.md
  - ref: https://www.kaggle.com/learn/data-cleaning

## Análisis exploratorio

- Análisis exploratorio (EDA) `clave`
  estudiar distribuciones, relaciones, grupos y patrones
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python
  - ref: https://ds100.org/course-notes-su23/eda/eda.html

- Matplotlib y seaborn `clave` `#visualización-de-datos`
  histogramas, boxplots, dispersión y series de tiempo
  - ref: https://aprendeconalf.es/python-manual/19-matplotlib.html
  - ref: https://seaborn.pydata.org/tutorial/distributions.html
  - ref: https://www.kaggle.com/learn/data-visualization

- Métricas de negocio `clave`
  crecimiento, variaciones porcentuales, conversión y retención
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/sample-sales-returns
  - ref: https://www.thoughtspot.com/sql-tutorial/a-drop-in-user-engagement

- Análisis temporal
  tendencias, estacionalidad y comparaciones entre periodos
  - ref: https://otexts.com/fpppy/02-graphics.html

- Segmentación y cohortes `clave` `#visualización-de-datos`
  compara conversión o retención por cohorte y revisa que los grupos tengan denominadores comparables
  Calcula el tamaño inicial de cada cohorte y distingue meses incompletos de clientes que dejaron de comprar.
  - ref: https://www.sisense.com/blog/how-to-calculate-cohort-retention-in-sql/
  - ref: https://github.com/ndkn-code/online-retail-analytics/blob/main/README.md

## Business Intelligence

- Power BI `clave` `#inteligencia-de-negocios`
  conectar y transformar fuentes de datos
  - ref: https://learn.microsoft.com/es-es/training/paths/prepare-data-power-bi/
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/02-transform-data-power-bi.html

- Modelado dimensional `clave` `#ingeniería-de-datos`
  tablas de hechos y dimensiones, relaciones y esquema estrella
  - ref: https://learn.microsoft.com/es-es/training/paths/model-data-power-bi/
  - ref: https://learn.microsoft.com/es-es/training/modules/design-dimensional-models-fabric/

- DAX `clave` `#inteligencia-de-negocios`
  medidas, CALCULATE, contexto de filtro e inteligencia de tiempo
  - ref: https://learn.microsoft.com/es-es/training/paths/dax-power-bi/
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/05-modify-dax-filter-context.html
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/06-use-dax-time-intelligence.html

- Dashboards `clave`
  indicadores, filtros, navegación y reportes que respondan preguntas
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/desktop-excel-stunning-report
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/08-design-power-bi-reports.html

- Publicación y seguridad `clave`
  programar actualizaciones, probar acceso por filas y revisar qué datos sensibles pueden publicarse
  - ref: https://learn.microsoft.com/es-es/training/paths/manage-secure-power-bi/
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/11-secure-data-access.html

- Tableau `alternativa`
  otra herramienta para crear dashboards
  - ref: https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-home.htm

## Comunicación

- Storytelling `clave` `#visualización-de-datos`
  elegir la gráfica adecuada y destacar el mensaje principal
  - ref: https://www.storytellingwithdata.com/makeovers-1
  - ref: https://clauswilke.com/dataviz/

- Interpretación y recomendaciones `clave`
  explicar resultados, incertidumbre y limitaciones sin exagerar conclusiones
  - ref: https://analysisfunction.civilservice.gov.uk/policy-store/communicating-quality-uncertainty-and-change/
  - ref: https://observatoriodedatos.uai.cl/wp-content/uploads/2023/12/storytelling-de-datos-guia-1.pdf

- Comunicación con el negocio
  presentar un resumen ejecutivo y proponer acciones medibles
  - ref: https://observatoriodedatos.uai.cl/wp-content/uploads/2023/12/storytelling-de-datos-guia-1.pdf
  - ref: https://www.thoughtspot.com/sql-tutorial/a-drop-in-user-engagement

## Proyecto

- Análisis de ventas `clave` `#conjuntos-de-datos`
  Inicial. Limpia ventas, concilia totales con SQL y publica un dashboard de margen y crecimiento con un diccionario de indicadores.
  - ref: https://github.com/ndkn-code/online-retail-analytics/blob/main/README.md
  - ref: https://archive.ics.uci.edu/dataset/502/online+retail+ii
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/desktop-excel-stunning-report

- Análisis de datos abiertos de Colombia `clave` `#conjuntos-de-datos`
  Integrador. Formula una pregunta, contrasta dos fuentes públicas y entrega un análisis reproducible con visualizaciones, incertidumbre y recomendaciones.
  Comprueba la licencia, la fecha de corte y las unidades de las dos fuentes antes de unirlas.
  - ref: https://www.datos.gov.co/browse
  - ref: https://wesmckinney.com/book/data-analysis-examples
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python

## A postularse

- Entrevistas `opcional`
  SQL en vivo, Excel, estadística, interpretación de gráficas y casos de negocio
  - ref: https://datalemur.com/questions

- Portafolio `clave`
  dos proyectos con datos, código, README, visualizaciones y conclusiones
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ref: https://github.com/ndkn-code/online-retail-analytics/blob/main/README.md
  - ref: https://docs.github.com/es/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes

- Certificación PL-300 `opcional`
  preparar el examen de Power BI Data Analyst Associate (el examen puede tener costo)
  - ref: https://learn.microsoft.com/es-es/credentials/certifications/resources/study-guides/pl-300
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/
