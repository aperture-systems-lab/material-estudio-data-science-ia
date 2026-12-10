# Quant Developer
<!-- color: #eda77a -->
<!-- robot: casco llave | computador -->

Construye infraestructura reproducible para datos financieros, simulación y procesamiento de eventos.

> ruta contrastada con programas de finanzas computacionales y perfiles de ingeniería cuantitativa

## Programación

- Python para investigación `clave` `#programación`
  crea herramientas reproducibles de ingesta, análisis y automatización
- C++ moderno `clave` `#c-y-sistemas-de-alto-rendimiento`
  usa tipos, plantillas y RAII para implementar componentes con contratos claros
- Interoperabilidad `opcional` `#c-y-sistemas-de-alto-rendimiento`
  integra un núcleo nativo con Python cuando un perfil justifique el costo de cruzar la frontera

## Algoritmos y estructuras de datos

- Estructuras y complejidad `clave` `#c-y-sistemas-de-alto-rendimiento`
  compara tablas hash, heaps y estructuras ordenadas con cargas de trabajo medibles
- Algoritmos de eventos `clave` `#c-y-sistemas-de-alto-rendimiento`
  ordena eventos con empates deterministas y reconoce duplicados o huecos
- Pruebas de invariantes `clave` `#pruebas-de-software`
  contrasta implementaciones con referencias simples y casos límite reproducibles

## Linux y sistemas operativos

- Procesos e hilos `clave` `#c-y-sistemas-de-alto-rendimiento`
  distingue planificación, sincronización y costos de los cambios de contexto
- Memoria e I/O `clave` `#c-y-sistemas-de-alto-rendimiento`
  razona sobre memoria virtual, paginación, caché de archivos y llamadas al sistema
- Herramientas de diagnóstico `clave` `#control-de-versiones`
  automatiza compilación y ejecución y registra versiones, configuración y errores

## Matemáticas financieras

- Precios y flujos `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  implementa descuentos, retornos y conversiones de unidad y moneda con casos de referencia
- Derivados y sensibilidades `clave` `#derivados-financieros`
  representa contratos y valida pagos, vencimientos y griegas con cálculos conocidos
- Precisión y redondeo `clave` `#matemáticas-financieras-y-procesos-estocásticos`
  elige decimal fijo o punto flotante según las invariantes de precios, cantidades y cálculos

## Mercados y microestructura

- Libro de órdenes `clave` `#microestructura-de-mercados`
  reconstruye niveles, cancelaciones y ejecuciones a partir de eventos históricos o sintéticos
- Convenciones de mercado `clave` `#microestructura-de-mercados`
  representa símbolos, incrementos de precio, sesiones y calendarios
- Mensajería y secuencias `clave` `#microestructura-de-mercados`
  interpreta mensajes públicos de mercado y detecta saltos de secuencia en una reproducción local

## Bases de datos financieras

- Series de eventos en SQL `clave` `#bases-de-datos`
  define claves, índices y particiones temporales para consultar operaciones y cotizaciones
- Almacenamiento histórico `clave` `#ingeniería-de-datos`
  separa datos crudos y normalizados y versiona calendarios y acciones corporativas
- Trazabilidad temporal `clave` `#econometría-y-series-temporales`
  distingue hora del evento, recepción y actualización para reconstruir el estado de un estudio

## Concurrencia, redes y memoria

- Concurrencia y contrapresión `clave` `#c-y-sistemas-de-alto-rendimiento`
  prueba acceso concurrente, colas acotadas y recuperación de consumidores lentos
- Protocolos y relojes `clave` `#c-y-sistemas-de-alto-rendimiento`
  distingue TCP y UDP, mide latencia y trata desconexiones, pérdidas y diferencias de tiempo
- Gestión de memoria `clave` `#c-y-sistemas-de-alto-rendimiento`
  detecta copias, errores de vida útil y asignaciones en caminos críticos

## Backtesting y simulación

- Motor de eventos `clave` `#finanzas-cuantitativas-y-backtesting`
  separa reloj, mercado simulado, señales y contabilidad con resultados deterministas
- Simulación de ejecuciones `clave` `#finanzas-cuantitativas-y-backtesting`
  modela ejecuciones parciales, disponibilidad, comisiones y deslizamiento con supuestos explícitos
- Pruebas temporales `clave` `#evaluación-y-despliegue-de-modelos`
  verifica que los eventos solo estén disponibles después de su publicación y que la reproducción sea repetible

## Baja latencia

- Presupuesto y percentiles `clave` `#c-y-sistemas-de-alto-rendimiento`
  mide colas de latencia y throughput bajo ráfagas sintéticas y carga estable
- Localidad y asignaciones `clave` `#c-y-sistemas-de-alto-rendimiento`
  mide acceso a caché, copias y asignaciones antes de elegir una optimización
- Opciones de paralelismo `alternativa` `#c-y-sistemas-de-alto-rendimiento`
  compara un bucle simple con alternativas concurrentes a partir de medidas y correctitud

## Testing y optimización

- Pruebas deterministas y de carga `clave` `#pruebas-de-software`
  valida libros, operaciones y errores de orden con pruebas unitarias y de integración
- Profiling antes de optimizar `clave` `#c-y-sistemas-de-alto-rendimiento`
  localiza cuellos de CPU, memoria e I/O y guarda una línea base reproducible
- Regresión de rendimiento `clave` `#entrega-de-software`
  automatiza límites de regresión y documenta el hardware y las condiciones de medición

## Proyecto

- Reproductor local de eventos `clave` `#microestructura-de-mercados`
  Inicial. Reconstruye un libro con eventos sintéticos o públicos, pruebas de invariantes y un informe sobre huecos de datos.
- Motor de simulación medible `clave` `#finanzas-cuantitativas-y-backtesting`
  Integrador. Construye un motor sin conexión a mercados, con ejecuciones parciales y costos simulados. Publica pruebas, p50 y p99 y perfiles reproducibles.

## A postularse

- Entrevistas `opcional` `#c-y-sistemas-de-alto-rendimiento`
  practica C++, estructuras de datos y diseño de sistemas y explica un diagnóstico de rendimiento con evidencia
