# Data Analyst
<!-- color: #49c5b6 -->
<!-- robot: gafas | barras -->
<!-- recursos: seleccionados -->

Convierte datos en respuestas, indicadores y decisiones de negocio

> ruta orientada a perfiles de Data Analyst junior y Business Intelligence Analyst

## Fundamentos

- Preguntas de negocio `clave`
  Transformar necesidades de negocio en preguntas que puedan responderse con datos.
  - ref: https://www.thoughtspot.com/sql-tutorial/a-drop-in-user-engagement
  - ref: https://wesmckinney.com/book/data-analysis-examples

- Tipos de datos y calidad `clave` `#limpieza-de-datos`
  Reconocer variables, unidades y granularidad para detectar sesgos y errores en las fuentes.
  - ref: https://ds100.org/course-notes-su23/eda/eda.html
  - ref: https://github.com/Quartz/bad-data-guide

- Indicadores (KPIs) `clave`
  definir qué medir, cómo calcularlo y contra qué compararlo
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/sample-sales-returns
  - ref: https://www.thoughtspot.com/sql-tutorial/a-drop-in-user-engagement

## Excel

- Fórmulas y tablas `clave` `#inteligencia-de-negocios`
  Cruzar y resumir datos con BUSCARX, SUMAR.SI.CONJUNTO y referencias de tabla.
  - ref: https://www.youtube.com/watch?v=pCJ15nGFgVg
  - ejercicio: logicexcel-sumif
  - ejercicio: logicexcel-sumifs

- Tablas dinámicas `clave` `#inteligencia-de-negocios`
  resumir y comparar datos por grupos sin recurrir a código
  - ref: https://www.youtube.com/watch?v=pCJ15nGFgVg
  - ref: https://support.microsoft.com/es-es/excel/get-started/create-a-pivottable-to-analyze-worksheet-data
  - ejercicio: logicexcel-tablas-dinamicas

- Power Query `clave` `#inteligencia-de-negocios`
  importar, unir y transformar datos de forma repetible
  - ref: https://www.youtube.com/watch?v=pCJ15nGFgVg
  - ref: https://learn.microsoft.com/es-es/power-query/merge-queries-overview
  - ejercicio: power-bi-carga

## SQL

- Consultas básicas `clave` `#bases-de-datos`
  Filtrar y agregar datos con SELECT, WHERE, GROUP BY y HAVING.
  - ref: https://cs50.harvard.edu/sql/weeks/0/
  - ref: https://www.aprendesql.dev/
  - ref: https://www.kaggle.com/learn/intro-to-sql
  - ejercicio: datalemur-laptop-mobile-viewership
  - ejercicio: datalemur-sql-histogram-tweets

- Consultas entre tablas `clave` `#bases-de-datos`
  Combinar fuentes con JOIN, subconsultas y CTE, y controlar los duplicados.
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ref: https://www.postgresql.org/docs/current/queries-with.html
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: datalemur-sql-page-with-no-likes

- Funciones de ventana `clave` `#bases-de-datos`
  Calcular rankings, acumulados y comparaciones entre periodos sin perder el detalle.
  - ref: https://www.thoughtspot.com/sql-tutorial/sql-window-functions
  - ref: https://www.postgresql.org/docs/current/tutorial-window.html
  - ref: https://www.kaggle.com/learn/advanced-sql
  - ejercicio: leetcode-rank-scores
  - ejercicio: datalemur-sql-third-transaction
  - ejercicio: datalemur-rolling-average-tweets
  - ejercicio: datalemur-yoy-growth-rate

## Estadística

- Estadística descriptiva `clave` `#matemáticas-y-estadística`
  Resumir distribuciones con medidas de centro, dispersión y posición para comparar grupos.
  - ref: https://www.openintro.org/book/os/
  - ref: https://allendowney.github.io/ThinkStats/chap01.html
  - ejercicio: deep-ml-78

- Probabilidad y muestreo `clave` `#matemáticas-y-estadística`
  Evaluar la representatividad de una muestra y reconocer sesgos y variabilidad muestral.
  - ref: https://es.khanacademy.org/math/statistics-probability
  - ref: https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/1-2-datos-muestreo-y-variacion-de-datos-y-muestreo
  - ejercicio: deep-ml-79
  - ejercicio: euler-205
  - ejercicio: mit-1805-intervalos-confianza

- Inferencia estadística `clave` `#matemáticas-y-estadística`
  Estimar parámetros y cuantificar la incertidumbre de las conclusiones.
  - ref: https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/8-introduccion
  - ref: https://www.openintro.org/book/os/
  - ref: https://cienciadedatos.net/documentos/pystats04-bootstrapping-python
  - ref: https://phuijse.github.io/PythonBook/contents/statistics/hypothesis.html
  - ejercicio: mit-1805-intervalos-confianza

- Correlación y regresión
  entender relaciones sin confundir asociación con causalidad
  - ref: https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/12-introduccion
  - ejercicio: deep-ml-10
  - ejercicio: deep-ml-14

- A/B testing `opcional`
  comparar alternativas con experimentos controlados
  - ref: https://www.thoughtspot.com/sql-tutorial/validating-ab-test-results
  - ref: https://inferentialthinking.com/chapters/12/1/ab-testing/index.html
  - ref: https://experimentguide.com/

## Programación

- Python `clave` `#programación`
  Usar funciones, estructuras de datos y notebooks para automatizar análisis.
  - ref: https://programming-25.mooc.fi/
  - ref: https://docs.python.org/es/3/tutorial/
  - ejercicio: hackerrank-python-lists
  - ejercicio: hackerrank-finding-the-percentage
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: hackerrank-write-a-function

- NumPy y pandas `clave` `#programación-científica`
  transformar, agrupar y combinar tablas para preparar datos de análisis
  - ref: https://aprendeconalf.es/python-manual/17-numpy.html
  - ref: https://aprendeconalf.es/python-manual/18-pandas.html
  - ref: https://wesmckinney.com/book/data-aggregation
  - ejercicio: leetcode-create-a-dataframe-from-list
  - ejercicio: kaggle-indexing-selecting-assigning
  - ejercicio: kaggle-grouping-and-sorting
  - ejercicio: kaggle-renaming-and-combining

- Git `#control-de-versiones`
  versionar análisis y documentar cambios
  - ref: https://git-scm.com/book/es/v2
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo
  - ejercicio: github-skills-introduction-to-github

## Limpieza de datos

- Datos faltantes y atípicos `clave` `#limpieza-de-datos`
  Detectar valores faltantes y atípicos para decidir cómo tratarlos.
  - ref: https://wesmckinney.com/book/data-cleaning
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python
  - ejercicio: leetcode-drop-missing-data
  - ejercicio: leetcode-fill-missing-data
  - ejercicio: kaggle-handling-missing-values

- Calidad y validación `clave`
  Validar tipos, claves, duplicados y totales al transformar o unir tablas.
  - ref: https://wesmckinney.com/book/data-wrangling
  - ref: https://github.com/Quartz/bad-data-guide
  - ejercicio: datalemur-duplicate-job-listings

- Trazabilidad
  conservar datos originales y documentar las transformaciones
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ref: https://github.com/ndkn-code/online-retail-analytics/blob/main/README.md

- Práctica de análisis en Python `alternativa` `id:r` `#programación-científica`
  integra importación, transformación y resumen en un cuaderno reproducible
  - ref: https://datacarpentry.github.io/python-ecology-lesson/
  - ejercicio: kaggle-summary-functions-and-maps
  - ejercicio: kaggle-grouping-and-sorting
  - ejercicio: kaggle-renaming-and-combining

## Análisis exploratorio

- Análisis exploratorio (EDA) `clave`
  estudiar distribuciones, relaciones, grupos y patrones
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python
  - ref: https://ds100.org/course-notes-su23/eda/eda.html
  - ejercicio: deep-ml-78
  - ejercicio: kaggle-summary-functions-and-maps
  - ejercicio: deep-ml-10

- Matplotlib y seaborn `clave` `#visualización-de-datos`
  Visualizar distribuciones, relaciones y tendencias mediante gráficos apropiados para cada pregunta.
  - ref: https://aprendeconalf.es/python-manual/19-matplotlib.html
  - ref: https://seaborn.pydata.org/tutorial/distributions.html
  - ref: https://www.kaggle.com/learn/data-visualization

- Métricas de negocio `clave`
  Calcular crecimiento, conversión y retención para interpretar cambios en el negocio.
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/sample-sales-returns
  - ref: https://www.thoughtspot.com/sql-tutorial/a-drop-in-user-engagement

- Análisis temporal
  Distinguir tendencias, estacionalidad y cambios para comparar periodos de forma consistente.
  - ref: https://otexts.com/fpppy/02-graphics.html
  - ejercicio: datalemur-rolling-average-tweets
  - ejercicio: datalemur-yoy-growth-rate

- Segmentación y cohortes `clave` `#visualización-de-datos`
  Comparar conversión o retención entre cohortes con denominadores y periodos equivalentes.
  - ref: https://www.sisense.com/blog/how-to-calculate-cohort-retention-in-sql/
  - ref: https://github.com/ndkn-code/online-retail-analytics/blob/main/README.md

## Business Intelligence

- Power BI `clave` `#inteligencia-de-negocios`
  conectar y transformar fuentes de datos para construir informes actualizables
  - ref: https://learn.microsoft.com/es-es/training/paths/prepare-data-power-bi/
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/02-transform-data-power-bi.html
  - ejercicio: power-bi-carga
  - ejercicio: power-bi-informes

- Modelado dimensional `clave` `#ingeniería-de-datos`
  Organizar hechos y dimensiones en un esquema estrella para calcular indicadores consistentes.
  - ref: https://learn.microsoft.com/es-es/training/paths/model-data-power-bi/
  - ref: https://learn.microsoft.com/es-es/training/modules/design-dimensional-models-fabric/
  - ejercicio: power-bi-modelo

- DAX `clave` `#inteligencia-de-negocios`
  Crear medidas con contexto de filtro y cálculos temporales para analizar indicadores.
  - ref: https://learn.microsoft.com/es-es/training/paths/dax-power-bi/
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/05-modify-dax-filter-context.html
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/06-use-dax-time-intelligence.html
  - ejercicio: power-bi-dax-calculate
  - ejercicio: power-bi-dax-ytd

- Dashboards `clave`
  Diseñar informes con indicadores, filtros y navegación que respondan preguntas de negocio.
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/desktop-excel-stunning-report
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/08-design-power-bi-reports.html
  - ejercicio: power-bi-informes
  - ejercicio: power-bi-dashboards

- Publicación y seguridad `clave`
  Publicar informes con actualizaciones programadas y controles de acceso por filas.
  - ref: https://learn.microsoft.com/es-es/training/paths/manage-secure-power-bi/
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/11-secure-data-access.html

- Tableau `alternativa`
  Construir dashboards interactivos para explorar y comunicar indicadores.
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
  Conciliar ventas en SQL y publicar un dashboard de margen y crecimiento con un diccionario de indicadores.
  - ref: https://github.com/ndkn-code/online-retail-analytics/blob/main/README.md
  - ref: https://archive.ics.uci.edu/dataset/502/online+retail+ii
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/desktop-excel-stunning-report

- Análisis de datos abiertos de Colombia `clave` `#conjuntos-de-datos`
  Contrastar dos fuentes colombianas y publicar gráficos, incertidumbre y recomendaciones reproducibles.
  - ref: https://www.datos.gov.co/browse
  - ref: https://wesmckinney.com/book/data-analysis-examples
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python

## A postularse

- Entrevistas `opcional`
  Presenta una recomendación de negocio y respáldala con una métrica bien definida y evidencia reproducible.
  - linkedin: Data Analyst
  - ensayo: **Presentación.** En cinco minutos, muestra una gráfica de tu portafolio. Explica qué decisión motivó el análisis, cómo definiste el indicador y qué acción recomiendas con la evidencia disponible.
  - ensayo: **Caso técnico.** Tras un rediseño cae la conversión de móviles. Esboza una consulta SQL por dispositivo y semana, y muestra cómo validarías el denominador antes de comparar.
  - ensayo: **Repregunta.** El indicador global empeora, pero mejora en cada segmento. Explica cómo comprobarías un cambio en la mezcla de tráfico y qué dato adicional pedirías.
  - ref: https://github.com/ndkn-code/online-retail-analytics/blob/main/README.md
  - ref: https://datalemur.com/questions

- Portafolio `clave`
  Presentar dos proyectos reproducibles con datos, código, documentación y conclusiones visuales.
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ref: https://github.com/ndkn-code/online-retail-analytics/blob/main/README.md
  - ref: https://docs.github.com/es/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes

- Certificación PL-300 `opcional`
  Preparar la certificación de analista de Power BI mediante sus competencias de datos, modelado e informes.
  - ref: https://learn.microsoft.com/es-es/credentials/certifications/resources/study-guides/pl-300
