# Data Analyst
<!-- color: #49c5b6 -->
<!-- robot: gafas | barras -->
<!-- recursos: seleccionados -->

Convierte datos en respuestas, indicadores y decisiones de negocio

> ruta orientada a perfiles de Data Analyst junior y Business Intelligence Analyst

## Fundamentos

- Preguntas de negocio `clave` `#inteligencia-de-negocios`
  Transformar necesidades de negocio en preguntas que puedan responderse con datos.
  - ref: https://wesmckinney.com/book/data-analysis-examples

- Tipos de datos y calidad `clave` `#limpieza-de-datos`
  Reconocer variables, unidades y granularidad para detectar sesgos y errores en las fuentes.
  - ref: https://ds100.org/course-notes-su23/eda/eda.html
  - ejercicio: datalemur-duplicate-job-listings
  - ejercicio: kaggle-handling-missing-values

- Indicadores (KPIs) `clave` `#inteligencia-de-negocios`
  Definir qué medir, cómo calcularlo y contra qué compararlo.
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/sample-sales-returns
  - ref: https://www.thoughtspot.com/sql-tutorial/a-drop-in-user-engagement

## Hojas de cálculo

- Fórmulas y tablas `clave` `#inteligencia-de-negocios`
  Cruzar y resumir datos con BUSCARX, SUMAR.SI.CONJUNTO y referencias de tabla.
  - ref: https://www.youtube.com/watch?v=pCJ15nGFgVg
  - ejercicio: logicexcel-sumif
  - ejercicio: logicexcel-sumifs

- Tablas dinámicas `clave` `#inteligencia-de-negocios`
  Resumir y comparar datos por grupos sin recurrir a código.
  - ref: https://support.microsoft.com/es-es/excel/get-started/create-a-pivottable-to-analyze-worksheet-data
  - ref: https://www.youtube.com/watch?v=pCJ15nGFgVg
  - ejercicio: logicexcel-tablas-dinamicas

- Power Query `clave` `#inteligencia-de-negocios`
  Importar, unir y transformar datos de forma repetible.
  - ref: https://learn.microsoft.com/es-es/power-query/merge-queries-overview
  - ref: https://www.youtube.com/watch?v=pCJ15nGFgVg
  - ejercicio: power-bi-carga

## Consultas relacionales

- Consultas básicas `clave` `#bases-de-datos`
  Filtrar y agregar datos con SELECT, WHERE, GROUP BY y HAVING.
  - ref: https://www.youtube.com/watch?v=OuJerKzV5T0
  - ref: https://cs50.harvard.edu/sql/weeks/0/
  - ejercicio: datalemur-laptop-mobile-viewership
  - ejercicio: datalemur-sql-histogram-tweets
  - ejercicio: leetcode-rising-temperature
  - ejercicio: datalemur-sql-avg-review-ratings

- Consultas entre tablas `clave` `#bases-de-datos`
  Combinar fuentes con JOIN, subconsultas y CTE, y controlar los duplicados.
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: datalemur-sql-page-with-no-likes
  - ejercicio: datalemur-completed-trades
  - ejercicio: datalemur-sql-well-paid-employees

- Funciones de ventana `clave` `#bases-de-datos`
  Calcular rankings, acumulados y comparaciones entre periodos sin perder el detalle.
  - ref: https://www.thoughtspot.com/sql-tutorial/sql-window-functions
  - ejercicio: leetcode-rank-scores
  - ejercicio: datalemur-sql-third-transaction
  - ejercicio: datalemur-rolling-average-tweets
  - ejercicio: datalemur-yoy-growth-rate

## Estadística

- Estadística descriptiva `clave` `#matemáticas-y-estadística`
  Resumir distribuciones con medidas de centro, dispersión y posición para comparar grupos.
  - ref: https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/1-2-datos-muestreo-y-variacion-de-datos-y-muestreo
  - ref: https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9
  - ejercicio: deep-ml-78

- Probabilidad `clave` `id:probabilidad-y-muestreo` `#matemáticas-y-estadística`
  Evaluar la representatividad de una muestra y reconocer sesgos y variabilidad muestral.
  - ref: https://es.khanacademy.org/math/statistics-probability
  - ref: https://stat110.hsites.harvard.edu/
  - ejercicio: deep-ml-79
  - ejercicio: euler-205
  - ejercicio: mit-1805-intervalos-confianza

- Inferencia estadística `clave` `#matemáticas-y-estadística`
  Estimar parámetros y cuantificar la incertidumbre de las conclusiones.
  - ref: https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/8-introduccion
  - ref: https://www.openintro.org/book/os/
  - ejercicio: mit-1805-intervalos-confianza

- Correlación y regresión `clave` `#matemáticas-y-estadística`
  Entender relaciones sin confundir asociación con causalidad.
  - ref: https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/12-introduccion
  - ejercicio: deep-ml-10
  - ejercicio: deep-ml-14

- A/B testing `opcional` `#matemáticas-y-estadística`
  Comparar alternativas con experimentos controlados.
  - ref: https://inferentialthinking.com/chapters/12/1/ab-testing/index.html
  - ejercicio: mit-1805-intervalos-confianza

## Programación

- Python `clave` `#programación`
  Usar funciones, estructuras de datos y notebooks para automatizar análisis.
  - ref: https://www.youtube.com/watch?v=Kp4Mvapo5kc
  - ref: https://cs50.harvard.edu/python/
  - ejercicio: hackerrank-python-lists
  - ejercicio: hackerrank-finding-the-percentage
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: hackerrank-write-a-function
  - ejercicio: cs50p-fuel-gauge
  - ejercicio: cs50p-pizza-py

- NumPy y pandas `clave` `#programación-científica`
  Transformar, agrupar y combinar tablas para preparar datos de análisis.
  - ref: https://aprendeconalf.es/python-manual/17-numpy.html
  - ref: https://wesmckinney.com/book/data-aggregation
  - ejercicio: leetcode-create-a-dataframe-from-list
  - ejercicio: kaggle-indexing-selecting-assigning
  - ejercicio: kaggle-grouping-and-sorting
  - ejercicio: kaggle-renaming-and-combining

- Git `clave` `#control-de-versiones`
  Versionar análisis y documentar cambios.
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo
  - ref: https://missing.csail.mit.edu/2026/version-control/
  - ejercicio: github-skills-introduction-to-github
  - ejercicio: github-skills-review-pull-requests

## Limpieza de datos

- Datos faltantes y atípicos `clave` `#limpieza-de-datos`
  Detectar valores faltantes y atípicos para decidir cómo tratarlos.
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python
  - ref: https://wesmckinney.com/book/data-cleaning
  - ejercicio: leetcode-drop-missing-data
  - ejercicio: leetcode-fill-missing-data
  - ejercicio: kaggle-handling-missing-values

- Calidad de datos `clave` `id:calidad-y-validacion` `#limpieza-de-datos`
  Validar tipos, claves, duplicados y totales al transformar o unir tablas.
  - ref: https://wesmckinney.com/book/data-wrangling
  - ejercicio: datalemur-duplicate-job-listings

- Trazabilidad `opcional` `#control-de-versiones`
  Conservar datos originales y documentar las transformaciones.
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html

- Práctica de análisis en Python `alternativa` `id:r` `#programación-científica`
  Integra importación, transformación y resumen en un cuaderno reproducible.
  - ref: https://datacarpentry.github.io/python-ecology-lesson/
  - ejercicio: kaggle-summary-functions-and-maps
  - ejercicio: kaggle-grouping-and-sorting
  - ejercicio: kaggle-renaming-and-combining

## Análisis exploratorio

- Análisis exploratorio (EDA) `clave` `#limpieza-de-datos`
  Estudiar distribuciones, relaciones, grupos y patrones.
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python
  - ref: https://ds100.org/course-notes-su23/eda/eda.html
  - ejercicio: deep-ml-78
  - ejercicio: kaggle-summary-functions-and-maps
  - ejercicio: deep-ml-10

- Matplotlib y seaborn `clave` `#visualización-de-datos`
  Visualizar distribuciones, relaciones y tendencias mediante gráficos apropiados para cada pregunta.
  - ref: https://aprendeconalf.es/python-manual/19-matplotlib.html
  - ref: https://www.kaggle.com/learn/data-visualization

- Métricas de negocio `clave` `#inteligencia-de-negocios`
  Calcular crecimiento, conversión y retención para interpretar cambios en el negocio.
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/sample-sales-returns
  - ref: https://www.thoughtspot.com/sql-tutorial/a-drop-in-user-engagement
  - ejercicio: datalemur-yoy-growth-rate

- Análisis temporal `opcional` `#econometría-y-series-temporales`
  Distinguir tendencias, estacionalidad y cambios para comparar periodos de forma consistente.
  - ref: https://otexts.com/fpppy/02-graphics.html
  - ejercicio: datalemur-rolling-average-tweets
  - ejercicio: datalemur-yoy-growth-rate

- Segmentación y cohortes `clave` `#visualización-de-datos`
  Comparar conversión o retención entre cohortes con denominadores y periodos equivalentes.
  - ref: https://github.com/ndkn-code/online-retail-analytics/blob/main/README.md
  - ejercicio: datalemur-sql-third-transaction

## Business Intelligence

- Power BI `clave` `#inteligencia-de-negocios`
  Conectar y transformar fuentes de datos para construir informes actualizables.
  - ref: https://learn.microsoft.com/es-es/training/paths/prepare-data-power-bi/
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/02-transform-data-power-bi.html
  - ejercicio: power-bi-carga
  - ejercicio: power-bi-informes

- Modelado dimensional `clave` `#ingeniería-de-datos`
  Organizar hechos y dimensiones en un esquema estrella para calcular indicadores consistentes.
  - ref: https://learn.microsoft.com/es-es/training/paths/model-data-power-bi/
  - ejercicio: power-bi-modelo

- DAX `clave` `#inteligencia-de-negocios`
  Crear medidas con contexto de filtro y cálculos temporales para analizar indicadores.
  - ref: https://learn.microsoft.com/es-es/training/paths/dax-power-bi/
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/05-modify-dax-filter-context.html
  - ejercicio: power-bi-dax-calculate
  - ejercicio: power-bi-dax-ytd

- Dashboards `clave` `#inteligencia-de-negocios`
  Diseñar informes con indicadores, filtros y navegación que respondan preguntas de negocio.
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/desktop-excel-stunning-report
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/08-design-power-bi-reports.html
  - ejercicio: power-bi-informes
  - ejercicio: power-bi-dashboards

- Publicación y seguridad `clave` `#inteligencia-de-negocios`
  Publicar informes con actualizaciones programadas y controles de acceso por filas.
  - ref: https://learn.microsoft.com/es-es/training/paths/manage-secure-power-bi/
  - ref: https://microsoftlearning.github.io/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/11-secure-data-access.html

- Tableau `alternativa` `#inteligencia-de-negocios`
  Construir dashboards interactivos para explorar y comunicar indicadores.
  - ref: https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-home.htm

## Comunicación

- Storytelling `clave` `#visualización-de-datos`
  Elegir la gráfica adecuada y destacar el mensaje principal.
  - ref: https://clauswilke.com/dataviz/

- Interpretación y recomendaciones `clave` `#visualización-de-datos`
  Explicar resultados, incertidumbre y limitaciones sin exagerar conclusiones.
  - ref: https://observatoriodedatos.uai.cl/wp-content/uploads/2023/12/storytelling-de-datos-guia-1.pdf
  - ref: https://analysisfunction.civilservice.gov.uk/policy-store/communicating-quality-uncertainty-and-change/

- Comunicación con el negocio `clave` `#visualización-de-datos`
  Presentar un resumen ejecutivo y proponer acciones medibles.
  - ref: https://observatoriodedatos.uai.cl/wp-content/uploads/2023/12/storytelling-de-datos-guia-1.pdf
  - ref: https://www.thoughtspot.com/sql-tutorial/a-drop-in-user-engagement

## Proyecto

- Análisis de ventas `clave` `#conjuntos-de-datos`
  Conciliar ventas en SQL y publicar un dashboard de margen y crecimiento con un diccionario de indicadores.
  - ref: https://learn.microsoft.com/es-es/power-bi/create-reports/desktop-excel-stunning-report
  - ref: https://github.com/ndkn-code/online-retail-analytics/blob/main/README.md
  - ref: https://archive.ics.uci.edu/dataset/502/online+retail+ii

- Análisis de datos abiertos de Colombia `clave` `#conjuntos-de-datos`
  Contrastar dos fuentes colombianas y publicar gráficos, incertidumbre y recomendaciones reproducibles.
  - ref: https://wesmckinney.com/book/data-analysis-examples
  - ref: https://www.datos.gov.co/browse
  - ref: https://datos.gob.es/es/guias-e-informes/guia-practica-de-introduccion-al-analisis-exploratorio-de-datos-en-python

## A postularse

- Entrevistas `opcional`
  Presenta una recomendación de negocio y respáldala con una métrica bien definida y evidencia reproducible.
  - linkedin: Data Analyst
  - ensayo: **Presentación.** En cinco minutos, muestra una gráfica de tu portafolio. Explica qué decisión motivó el análisis, cómo definiste el indicador y qué acción recomiendas con la evidencia disponible.
  - ensayo: **Caso técnico.** Tras un rediseño cae la conversión de móviles. Esboza una consulta SQL por dispositivo y semana, y muestra cómo validarías el denominador antes de comparar.
  - ensayo: **Repregunta.** El indicador global empeora, pero mejora en cada segmento. Explica cómo comprobarías un cambio en la mezcla de tráfico y qué dato adicional pedirías.
  - ref: https://datalemur.com/questions
  - [Data Science Interview Prep — Aced](https://www.youtube.com/playlist?list=PLrtCHHeadkHqFEO69UiOj9BHA7pah-0fj) `Video` - `Inglés`

- Portafolio `clave`
  Presentar dos proyectos reproducibles con datos, código, documentación y conclusiones visuales.
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html
  - ref: https://github.com/ndkn-code/online-retail-analytics/blob/main/README.md
  - ref: https://docs.github.com/es/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes

- Certificación PL-300 `opcional`
  Preparar la certificación de analista de Power BI mediante sus competencias de datos, modelado e informes.
  - ref: https://learn.microsoft.com/es-es/credentials/certifications/resources/study-guides/pl-300
