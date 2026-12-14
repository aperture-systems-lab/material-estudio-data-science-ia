# Rutas profesionales

Rutas de aprendizaje armadas con lo que piden vacantes reales, **[míralas en la web](https://aperture-systems-lab.github.io/material-estudio-data-science-ia/#rutas)**, junto al material

## Roadmaps en Markdown

- [AI Engineer](ai-engineer.md)
- [AI Researcher](ai-researcher.md)
- [Data Analyst](data-analyst.md)
- [Data Scientist](data-scientist.md)
- [Data Engineer](data-engineer.md)
- [ML Engineer (NLP)](ml-engineer-nlp.md)
- [ML Engineer (Recomendación)](ml-engineer-recsys.md)
- [ML Engineer (Visión)](ml-engineer-vision.md)
- [MLOps Engineer](mlops.md)
- [Analytics Engineer](analytics-engineer.md)
- [Full-Stack (Python + React)](full-stack.md)

### Quantitative Finance

- [Quant Researcher](quant-researcher.md)
- [Quant Developer](quant-developer.md)
- [Quant Trader](quant-trader.md)
- [Risk Quant](risk-quant.md)
- [Quantitative ML Researcher](quant-ml-researcher.md)

Los proyectos de esta familia usan datos históricos, simulación o paper trading. La ruta de Quantitative ML Researcher se centra en predicción financiera y validación temporal de señales de mercado.

## Cómo editar un roadmap

Cada roadmap es un archivo Markdown. El ejemplo muestra un fragmento de la estructura.

```md
# Nombre del cargo
<!-- color: #33c9d6 -->
<!-- robot: casco gafas | tuberia -->

Qué hace este cargo en una frase

> basado en vacantes de ...

## Programación

- Python `clave` `#programación`
  funciones, estructuras de datos y notebooks
  - [Python for Everybody — Dr. Chuck](https://py4e.com/) `Curso` - `Inglés`

## Proyecto

- Análisis de ventas `clave` `#conjuntos-de-datos`
  Inicial. Limpia ventas, concilia totales con SQL y publica un dashboard y un diccionario de indicadores.
- Análisis de datos abiertos de Colombia `clave` `#conjuntos-de-datos`
  Integrador. Contrasta dos fuentes públicas y entrega un análisis reproducible con incertidumbre y recomendaciones.

## A postularse

- Entrevistas `opcional`
  frase corta
  - [Nombre del recurso](https://enlace) `Sitio` - `Inglés`
```

Cada ruta tiene entre ocho y doce etapas de aprendizaje, más `## Proyecto`, con dos o tres propuestas de dificultad progresiva. Data Analyst sirve como referencia de extensión y claridad. Agrupa conocimientos relacionados y apunta a entre tres y cinco temas por etapa cuando corresponda. Describe la práctica y el entregable de cada proyecto.

Las etapas se nombran por disciplina (`Programación`, `Estadística`, `Limpieza`, `Despliegue`…), nunca por tecnología; las tecnologías van como temas

Si incluyes `## A postularse`, colócalo después de los proyectos. La web lo muestra en el nodo final y queda fuera del recuento de etapas. Usa `opcional` para los temas de entrevistas.

En `Entrevistas`, incluye líneas indentadas `- ensayo: TEXTO` para la presentación, el caso técnico y la repregunta. Incluye una línea `- linkedin: PALABRAS CLAVE` con el cargo y su especialidad cuando corresponda. La web usa esas palabras para abrir la búsqueda de empleo en LinkedIn desde cualquier panel de la sección. Los materiales de preparación siguen usando `ref:` o enlaces directos clasificados.

Las marcas de un tema son `clave`, `opcional` y `alternativa`, y `#seccion` enlaza a una sección de la web del material

Cada enlace a un recurso usa la clasificación de su URL en [`assets/recursos.json`](../assets/recursos.json). Si la temática enlazada ya contiene el recurso adecuado, basta con la referencia a la temática. Si agregas una URL nueva, regístrala siguiendo la [guía de contribución](../README.md#cómo-contribuir). La marca `clave` describe el tema de la ruta y la prioridad describe el recurso.

Para destacar una ficha de la biblioteca o una de sus partes, agrega una línea indentada `- ref: URL` debajo de la descripción del tema. Usa la URL exacta del capítulo, módulo o laboratorio cuando enseñe el conocimiento. El sitio abre ese enlace y reutiliza su título y clasificación. Ejemplo real del tema «Patrones de agentes» de AI Engineer.

```md
- Patrones de agentes `clave` `#aplicaciones-de-ia`
  - ref: https://github.com/eslopezag/demo-rag-agentico
```

Las rutas con una selección por conocimiento incluyen `<!-- recursos: seleccionados -->` en el encabezado. Su panel muestra los recursos enlazados o referenciados en cada tema y conserva el acceso a la biblioteca desde `#seccion`. Incluye al menos un recurso explícito en cada tema `clave` de estas rutas.

El panel conserva el orden del Markdown al combinar enlaces y referencias. Coloca primero los prerrequisitos y las explicaciones conceptuales, seguidos de la práctica y la ampliación. Enlaza el curso para objetivos generales y la lección pertinente para objetivos específicos. Si varias lecciones pertenecen al mismo curso, conserva su secuencia original.

Al renombrar un tema, conserva su enlace y el progreso con la marca `id:identificador-anterior`. Usa minúsculas ASCII, números y guiones y comprueba que el identificador sea único dentro de la ruta.

El robot lleva oficios (`casco`, `gafas`, `grafica`, `corbatin`, `lapiz`, `audifonos`, `lupa`, `llave`, `birrete`) y un objeto al lado (`barras`, `campana`, `tuberia`, `computador`, `contenedores`, `papers`, `estante`, `camara`, `robotito`)

Si agregas un canal o una playlist de YouTube, corre `python scripts/imagenes.py` para guardar su miniatura

### Ejercicios prácticos

Las fichas de práctica se guardan en [`assets/ejercicios.json`](../assets/ejercicios.json). Cada ficha contiene `titulo`, `url`, `plataforma`, `dificultad` (`facil`, `intermedio`, `avanzado`) y `acceso`. En el Markdown, agrega una línea indentada por ejercicio. Ejemplo de Data Scientist.

```md
- Álgebra lineal `clave` `#matemáticas-y-estadística`
  - ejercicio: deep-ml-1
  - ejercicio: deep-ml-6
```

Reutiliza los identificadores entre rutas. Enlaza a tareas concretas y comprueba sus condiciones de acceso antes de incorporarlas. El panel ordena las tarjetas por dificultad y muestra la sección cuando hay ejercicios. Sus enlaces son independientes de los filtros de formación y del botón de progreso. Ejecuta `python scripts/verificar_ejercicios.py` para validar fichas y asociaciones.

## Cómo agregar rutas y categorías al árbol

La web lee la jerarquía de [`jerarquia.json`](jerarquia.json). El orden del archivo determina el orden de los nodos.

1. Crea un Markdown en esta carpeta con el formato de arriba. Usa minúsculas, números y guiones en el nombre, por ejemplo `nuevo-cargo.md`.
2. En el arreglo `hijos` de la categoría correspondiente, agrega `{ "ruta": "nuevo-cargo" }` con el nombre del archivo sin `.md`. El árbol usa el título `#` del Markdown. Puedes agregar `"titulo"` al nodo para mostrar otro nombre en el árbol.
3. Para agregar una familia, crea un objeto con `titulo`, `color` hexadecimal de seis dígitos e `hijos` en el arreglo principal. Usa ese mismo formato dentro de `hijos` para una subcategoría. Si omites el color de la subcategoría, hereda el de su familia.
4. Ejecuta `python scripts/verificar_rutas.py` y `python scripts/verificar_recursos.py` desde la raíz del repositorio. GitHub Actions verifica la pertenencia al árbol, las referencias a temáticas y la clasificación de cada recurso antes de publicar.

El nombre del archivo forma parte del enlace `#ruta/nuevo-cargo` y del identificador del avance guardado. Conserva los nombres de los archivos existentes cuando los muevas entre categorías. Los títulos de los temas también forman parte de sus enlaces directos.

Para probar los cambios en el navegador, ejecuta `python -m http.server 8000` desde la raíz y abre `http://localhost:8000/#rutas`.
