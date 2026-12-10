# Roadmaps por cargo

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

## Cómo editar un roadmap

Cada roadmap es un archivo Markdown, edítalo y abre un Pull Request

```md
# Nombre del cargo
<!-- color: #33c9d6 -->
<!-- robot: casco gafas | tuberia -->

Qué hace este cargo en una frase

> basado en vacantes de ...

## Programación

- Python `clave` `#programación`
  frase corta que va dentro de la caja
  - [Nombre del recurso](https://enlace) `Curso` - `Español`

## Proyecto

- Algo que mostrar `clave`
  frase corta

## A postularse

- Entrevistas
  frase corta
  - [Nombre del recurso](https://enlace) `Sitio` - `Inglés`
```

Cada ruta es práctica: unas seis etapas, dos o tres temas por etapa y el mejor recurso para cada tema, no una lista

Las etapas se nombran por disciplina (`Programación`, `Estadística`, `Limpieza`, `Despliegue`…), nunca por tecnología; las tecnologías van como temas

`A postularse` no es una etapa: es lo que se abre al tocar el final de la ruta

Las marcas de un tema son `clave`, `opcional` y `alternativa`, y `#seccion` enlaza a una sección de la web del material

Al renombrar un tema, conserva su enlace y el progreso con la marca `id:identificador-anterior`. Usa minúsculas ASCII, números y guiones y comprueba que el identificador sea único dentro de la ruta.

El robot lleva oficios (`casco`, `gafas`, `grafica`, `corbatin`, `lapiz`, `audifonos`, `lupa`, `llave`, `birrete`) y un objeto al lado (`barras`, `campana`, `tuberia`, `computador`, `contenedores`, `papers`, `estante`, `camara`, `robotito`)

Si agregas un canal o una playlist de YouTube, corre `python scripts/imagenes.py` para guardar su miniatura

## Cómo agregar rutas y categorías al árbol

La web lee la jerarquía de [`jerarquia.json`](jerarquia.json). El orden del archivo determina el orden de los nodos.

1. Crea un Markdown en esta carpeta con el formato de arriba. Usa minúsculas, números y guiones en el nombre, por ejemplo `nuevo-cargo.md`.
2. En el arreglo `hijos` de la categoría correspondiente, agrega `{ "ruta": "nuevo-cargo" }` con el nombre del archivo sin `.md`. El árbol usa el título `#` del Markdown. Puedes agregar `"titulo"` al nodo para mostrar otro nombre en el árbol.
3. Para agregar una familia, crea un objeto con `titulo`, `color` hexadecimal de seis dígitos e `hijos` en el arreglo principal. Usa ese mismo formato dentro de `hijos` para una subcategoría. Si omites el color de la subcategoría, hereda el de su familia.
4. Ejecuta `python scripts/verificar_rutas.py` desde la raíz del repositorio. GitHub Actions hace la misma comprobación antes de publicar y señala rutas repetidas, sin categoría o sin archivo.

El nombre del archivo forma parte del enlace `#ruta/nuevo-cargo` y del identificador del avance guardado. Conserva los nombres de los archivos existentes cuando los muevas entre categorías. Los títulos de los temas también forman parte de sus enlaces directos.

Para probar los cambios en el navegador, ejecuta `python -m http.server 8000` desde la raíz y abre `http://localhost:8000/#rutas`.
