# Quant Developer
<!-- color: #eda77a -->
<!-- robot: casco llave | computador -->
<!-- recursos: seleccionados -->

Construye infraestructura reproducible para datos financieros, simulación y procesamiento de eventos.

> ruta contrastada con programas de finanzas computacionales y perfiles de ingeniería cuantitativa

## Programación

- Python `clave` `id:python-para-investigacion` `#programación`
  Crea herramientas reproducibles de ingesta, análisis y automatización.
  - ref: https://www.youtube.com/watch?v=Kp4Mvapo5kc
  - ref: https://cs50.harvard.edu/python/
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: hackerrank-write-a-function
  - ejercicio: cs50p-pizza-py
- C++ moderno `clave` `#c-y-sistemas-de-alto-rendimiento`
  Usa tipos, plantillas y RAII para implementar componentes con contratos claros.
  - ref: https://www.learncpp.com/
  - ejercicio: hackerrank-vector-sort
  - ejercicio: hackerrank-deque-stl
- Interoperabilidad `opcional` `#c-y-sistemas-de-alto-rendimiento`
  Integra C++ con Python y mide el costo de convertir datos entre ambos.
  - ref: https://pybind11.readthedocs.io/en/stable/basics.html

## Algoritmos y estructuras de datos

- Estructuras y complejidad `clave` `#c-y-sistemas-de-alto-rendimiento`
  Compara tablas hash, heaps y estructuras ordenadas con cargas de trabajo medibles.
  - ref: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf
  - ejercicio: leetcode-binary-search
  - ejercicio: leetcode-design-hashmap
  - ejercicio: leetcode-binary-tree-inorder-traversal
  - ejercicio: leetcode-implement-queue-using-stacks
  - ejercicio: leetcode-sort-an-array
  - ejercicio: leetcode-two-sum
  - ejercicio: leetcode-valid-parentheses
- Algoritmos de eventos `clave` `#c-y-sistemas-de-alto-rendimiento`
  Ordena eventos con empates deterministas y reconoce duplicados o huecos.
  - ref: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/40d4851e550507ca14dc778b9b2266cc_MIT6_006S20_lec8.pdf
  - ejercicio: leetcode-merge-sorted-array
  - ejercicio: leetcode-merge-two-sorted-lists
- Pruebas de invariantes `clave` `#pruebas-de-software`
  Contrasta implementaciones con referencias simples y casos límite reproducibles.
  - ref: https://docs.pytest.org/en/stable/how-to/parametrize.html
  - ejercicio: cs50p-back-to-the-bank

## Sistemas operativos

- Procesos e hilos `clave` `#c-y-sistemas-de-alto-rendimiento`
  Distingue planificación, sincronización y costos de los cambios de contexto.
  - ref: https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf
  - ejercicio: leetcode-print-in-order
- Memoria e I/O `clave` `#c-y-sistemas-de-alto-rendimiento`
  Razona sobre memoria virtual, paginación, caché de archivos y llamadas al sistema.
  - ref: https://www.debian.org/doc/manuals/debian-reference/index.es.html
  - ref: https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf
- Herramientas de diagnóstico `clave` `#control-de-versiones`
  Automatiza compilación y ejecución y registra versiones, configuración y errores.
  - ref: https://missing.csail.mit.edu/

## Matemáticas financieras

- Precisión y redondeo `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  Elige punto fijo o flotante según la precisión exigida por precios y cantidades.
  - ref: https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/resources/lecture-notes/

- Precios y flujos `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  Implementa descuentos, retornos y conversiones de unidad y moneda con casos de referencia.
  - ref: https://www.cmegroup.com/es/education/courses/introduction-to-futures/calculating-futures-contract-profit-or-loss.html
  - ref: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/risk-and-return/
- Derivados y griegas `clave` `id:derivados-y-sensibilidades` `#derivados-financieros`
  Representa contratos y valida pagos, vencimientos y griegas con cálculos conocidos.
  - ref: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/forward-and-futures-contracts/
  - ejercicio: tubinga-black-scholes
  - ejercicio: mit-finance-pset2
## Mercados y microestructura

- Convenciones de mercado `clave` `#microestructura-de-mercados`
  Representa símbolos, incrementos de precio, sesiones y calendarios.
  - ref: https://www.cmegroup.com/es/education/courses/introduction-to-futures/calculating-futures-contract-profit-or-loss.html
  - ref: https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/NQTVITCHspecification.pdf

- Libro de órdenes `clave` `#microestructura-de-mercados`
  Reconstruye niveles, cancelaciones y ejecuciones a partir de eventos históricos o sintéticos.
  - ref: https://www.bolsasymercados.es/dam/descargas/mtf-equity/modelo-mercado-bme-mtf-equity-es.pdf
  - ref: https://www.faycaldrissi.com/files/HFT_slides/course1.pdf
  - ejercicio: leetcode-lru-cache
  - ejercicio: leetcode-implement-queue-using-stacks
- Mensajería y secuencias `clave` `#microestructura-de-mercados`
  Interpreta mensajes públicos de mercado y detecta saltos de secuencia en una reproducción local.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/09-offsets-earliest-vs-latest.md

## Bases de datos financieras

- SQL `clave` `id:series-de-eventos-en-sql` `#bases-de-datos`
  Define claves, índices y particiones temporales para consultar operaciones y cotizaciones.
  - ref: https://use-the-index-luke.com/es
  - ref: https://www.postgresql.org/docs/current/tutorial-sql.html
  - ejercicio: datalemur-sql-histogram-tweets
  - ejercicio: datalemur-sql-bloomberg-stock-min-max-1
  - ejercicio: datalemur-rolling-average-tweets
- Almacenamiento histórico `clave` `#ingeniería-de-datos`
  Separa datos crudos y normalizados y versiona calendarios y acciones corporativas.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/09-offsets-earliest-vs-latest.md
  - ejercicio: leetcode-rising-temperature
- Trazabilidad temporal `clave` `#econometría-y-series-temporales`
  Distingue hora del evento, recepción y actualización para reconstruir el estado de un estudio.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/11-late-events-and-upserts.md

## Concurrencia, redes y memoria

- Concurrencia y contrapresión `clave` `#c-y-sistemas-de-alto-rendimiento`
  Prueba acceso concurrente, colas acotadas y recuperación de consumidores lentos.
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/11-late-events-and-upserts.md
  - ejercicio: leetcode-print-in-order
  - ejercicio: leetcode-print-foobar-alternately
  - ejercicio: leetcode-building-h2o
- Protocolos y relojes `clave` `#c-y-sistemas-de-alto-rendimiento`
  Distingue TCP y UDP, mide latencia y trata desconexiones, pérdidas y diferencias de tiempo.
  - ref: https://beej.us/guide/bgnet/html/
- Gestión de memoria `clave` `#c-y-sistemas-de-alto-rendimiento`
  Detecta copias, errores de vida útil y asignaciones en caminos críticos.
  - ref: https://www.learncpp.com/cpp-tutorial/stdunique_ptr/

## Backtesting y simulación

- Motor de eventos `clave` `#finanzas-cuantitativas-y-backtesting`
  Separa reloj, mercado simulado, señales y contabilidad con resultados deterministas.
  - ref: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/40d4851e550507ca14dc778b9b2266cc_MIT6_006S20_lec8.pdf
- Simulación de ejecuciones `clave` `#finanzas-cuantitativas-y-backtesting`
  Modela ejecuciones parciales, disponibilidad, comisiones y deslizamiento con supuestos explícitos.
  - ref: https://www.faycaldrissi.com/files/HFT_slides/course7.pdf
- Pruebas temporales `clave` `#evaluación-y-despliegue-de-modelos`
  Verifica disponibilidad por fecha de publicación y reproducción determinista de eventos.
  - ref: https://youtu.be/t3W9MQxB3Wc
  - ref: https://github.com/DataTalksClub/data-engineering-zoomcamp/blob/main/07-streaming/11-late-events-and-upserts.md
  - ejercicio: deep-ml-1359

## Baja latencia

- Presupuesto y percentiles `clave` `#c-y-sistemas-de-alto-rendimiento`
  Mide percentiles de latencia y caudal con ráfagas sintéticas y carga estable.
  - ref: https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf
- Profiling antes de optimizar `clave` `#c-y-sistemas-de-alto-rendimiento`
  Localiza cuellos de CPU, memoria e I/O y guarda una línea base reproducible.
  - ref: https://www.brendangregg.com/perf.html

- Localidad y asignaciones `clave` `#c-y-sistemas-de-alto-rendimiento`
  Mide acceso a caché, copias y asignaciones antes de elegir una optimización.
  - ref: https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf
- Opciones de paralelismo `alternativa` `#c-y-sistemas-de-alto-rendimiento`
  Compara un bucle y sus variantes concurrentes midiendo rendimiento y verificando resultados.
  - ref: https://pages.cs.wisc.edu/~remzi/OSTEP/threads-cv.pdf

## Testing y optimización

- Pruebas deterministas y de carga `clave` `#pruebas-de-software`
  Valida libros, operaciones y errores de orden con pruebas unitarias y de integración.
  - ref: https://docs.pytest.org/en/stable/how-to/parametrize.html
  - ejercicio: cs50p-back-to-the-bank
- Regresión de rendimiento `clave` `#entrega-de-software`
  Automatiza límites de regresión y documenta el hardware y las condiciones de medición.
  - ref: https://coding-for-reproducible-research.github.io/CfRR_Courses/short_courses/data_science_best_practices.html

## Proyecto

- Reproductor local de eventos `clave` `#microestructura-de-mercados`
  Inicial. Reconstruye un libro local y entrega pruebas de invariantes e informe de huecos.
  - ref: https://www.faycaldrissi.com/files/HFT_slides/course1.pdf
  - ref: https://www.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/NQTVITCHspecification.pdf
  - ref: https://arxiv.org/abs/1012.0349
- Motor de simulación medible `clave` `#finanzas-cuantitativas-y-backtesting`
  Integrador. Publica un simulador local con ejecuciones parciales, costos, pruebas y perfiles p50 y p99.
  - ref: https://youtu.be/t3W9MQxB3Wc
  - ref: https://kernc.github.io/backtesting.py/doc/examples/Quick%20Start%20User%20Guide.html
  - ref: https://www.brendangregg.com/perf.html

## A postularse

- Entrevistas `opcional`
  Defiende decisiones de C++, corrección y latencia con pruebas y mediciones reproducibles.
  - linkedin: Quantitative Developer C++
  - ensayo: **Presentación.** En cinco minutos, muestra un componente de datos de mercado o simulación. Explica tu aporte, el contrato de orden de eventos y una medición de latencia con su carga de trabajo.
  - ensayo: **Caso técnico.** Diseña un reproductor C++ para eventos sintéticos de un libro de órdenes. Elige una estructura, explica el costo de cada operación y escribe cómo probarías duplicados y huecos.
  - ensayo: **Repregunta.** El throughput mejora y empeora el p99. Describe cómo reproducirías la regresión, qué medirías en el perfil y cómo comprobarías que las salidas siguen siendo deterministas.
  - [Interviewing at Jane Street (Technology) — Jane Street](https://www.janestreet.com/join-jane-street/interviewing/) `Sitio` - `Inglés`
  - ref: https://github.com/yangshun/tech-interview-handbook
