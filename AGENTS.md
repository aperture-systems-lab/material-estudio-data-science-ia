# Reglas de contenido educativo

- Proteger todas las charlas del semillero.
- Mantener un equilibrio entre inglés y español.
- Priorizar recursos gratuitos y oficiales.
- Evitar recursos duplicados.
- Verificar enlaces antes de incorporar contenido.
- Priorizar Python como lenguaje de programación.
- Alinear los recursos con las rutas profesionales.
- No eliminar atribuciones de autores.
- Priorizar calidad sobre cantidad.

## Rutas profesionales

- Asignar toda ruta nueva a una familia del árbol y comprobar que no exista una categoría adecuada antes de crear otra.
- Organizar el aprendizaje desde fundamentos hasta conocimientos especializados. Incluir proyectos prácticos y preparación profesional cuando corresponda.
- Mantener entre 8 y 12 etapas de aprendizaje, con un máximo estricto de 12, más una sección final con dos o tres proyectos prácticos de dificultad progresiva. La preparación profesional va en `A postularse`, fuera de ese recuento.
- Usar Data Analyst como referencia de claridad y extensión. Priorizar la profundidad curricular y agrupar conocimientos relacionados, habitualmente entre tres y cinco por etapa. Evitar tanto las rutas superficiales como las rutas innecesariamente extensas.
- Describir cada conocimiento con una acción breve y específica. Usar `clave` para lo esencial, `opcional` para la ampliación y `alternativa` para tecnologías o enfoques que sustituyen a otro.
- Reutilizar temáticas y recursos. Crear una temática solo cuando cubra una necesidad educativa y evitar repetir material entre rutas.
- Diseñar proyectos que integren etapas y produzcan entregables de portafolio. Reutilizar la biblioteca educativa y respetar las convenciones y validaciones del repositorio.
- Mantener las convenciones de nombres, colores, robots, etiquetas e identificadores. Actualizar `roadmaps/jerarquia.json` y la documentación de las rutas.
- Priorizar Python en datos e inteligencia artificial y usar los lenguajes que requieran las demás especializaciones.

## Recursos nuevos

- Incluir título, URL verificada, tipo, idioma real, nivel, acceso, prioridad, descripción breve y autor o institución cuando corresponda.
- Mantener una sola ficha por URL en `assets/recursos.json`. Reutilizar sus atributos desde la biblioteca y los roadmaps. Ordenar por nivel y, dentro de cada nivel, por prioridad.
- Verificar mediante búsqueda web la existencia, vigencia, idioma, contenido y condiciones de acceso antes de incorporar un recurso. Usar enlaces directos y omitir recursos que no se pudieron verificar.
- Priorizar recursos universitarios, documentación oficial, libros abiertos, cursos completos, repositorios educativos y material con ejercicios prácticos.

## Equilibrio y alcance

- Procurar una distribución cercana al 50 % en español y 50 % en inglés dentro de cada temática. Usar unas cuatro fichas en temáticas pequeñas, seis en las estándar y ocho a diez en las amplias.
- Documentar las excepciones para recursos académicos de alta calidad. Conservar los recursos avanzados excelentes aunque exista desequilibrio de idiomas.
- Evitar recursos redundantes, demasiado superficiales o exclusivamente en R mientras ninguna ruta requiera ese lenguaje.
- Priorizar el acceso gratuito y abierto, y los materiales independientes de proveedores comerciales cuando sea posible.
- Excluir las charlas del semillero y los papers de las cuotas generales de cantidad e idioma.

## Protección del contenido del semillero

- Conservar todas las charlas y sus autores, créditos, descripciones, grabaciones, presentaciones y enlaces asociados.
- Conservar las atribuciones de Datogami y de otros colaboradores.
- Reportar los enlaces rotos de una charla y conservar la ficha. Ante dudas sobre la autoría o procedencia de un recurso interno, conservarlo y documentar la duda.

## Mantenimiento y validación

- Comprobar enlaces, duplicados, cobertura, idiomas, atributos y referencias entre los roadmaps y la biblioteca.
- Ejecutar `python scripts/verificar_rutas.py`, `python scripts/verificar_recursos.py` y las pruebas y generadores correspondientes. Para generar HTML estático, trabajar en una copia de publicación.
- Mantener la compatibilidad con GitHub Pages y actualizar la documentación cuando cambien las convenciones.
- No realizar commits ni push automáticamente.
