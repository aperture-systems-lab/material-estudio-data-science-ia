# Full-Stack (Python + React)
<!-- color: #ff8fab -->
<!-- robot: | computador -->
<!-- recursos: seleccionados -->

Construye y despliega aplicaciones web con servicios Python e interfaces React

> basado en vacantes de Senior Full-Stack Engineer (Python y React)

## Programación

- HTML, CSS y HTTP `clave` `#desarrollo-web`
  Maquetar páginas semánticas con CSS y explicar el intercambio HTTP.
  - ref: https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Overview
  - ref: https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works
- JavaScript `clave` `#javascript`
  Manipular el DOM, responder a eventos y consumir APIs mediante operaciones asíncronas.
  - ref: https://es.javascript.info/dom-nodes
  - ejercicio: leetcode-counter
  - ejercicio: leetcode-apply-transform-over-each-element-in-array
  - ejercicio: leetcode-filter-elements-from-array
  - ejercicio: leetcode-array-reduce-transformation
  - ejercicio: leetcode-promise-time-limit
  - ejercicio: leetcode-two-sum
  - ejercicio: leetcode-valid-parentheses
- Git `clave` `#control-de-versiones`
  Revisar cambios con ramas y pull requests desde la terminal.
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo
  - ref: https://missing.csail.mit.edu/2026/version-control/
  - ejercicio: github-skills-introduction-to-github
  - ejercicio: github-skills-review-pull-requests
- Accesibilidad y diseño adaptable `clave` `#desarrollo-web`
  Usa HTML semántico, navegación por teclado y pruebas en pantallas pequeñas.
  - ref: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_forms

## Interfaz

- TypeScript `clave` `#typescript`
  Modelar datos y contratos con tipos estáticos para detectar errores antes de ejecutar.
  - ref: https://www.youtube.com/watch?v=xtp_DuPxo9Q
  - ref: https://www.typescriptlang.org/docs/handbook/2/basic-types.html
  - ejercicio: leetcode-two-sum
  - ejercicio: leetcode-valid-parentheses
- React `clave` `#react`
  Construir interfaces reutilizables con componentes, props y hooks para gestionar interacciones.
  - ref: https://www.youtube.com/playlist?list=PLUofhDIg_38q4D0xNWp7FEHOTcZhjWJ29
  - ref: https://www.theodinproject.com/paths/full-stack-javascript/courses/react
  - ejercicio: full-stack-open-react
  - ejercicio: full-stack-open-formularios
- Estado, rutas y formularios `clave` `#react`
  Conecta formularios y rutas a la API y representa carga, errores y resultados.
  - ref: https://es.react.dev/learn/managing-state
  - ref: https://reactrouter.com/start/declarative/routing
  - ejercicio: full-stack-open-formularios
- Rendimiento web `opcional` `#desarrollo-web`
  Mide tiempos de carga y reduce dependencias y repintados que afecten a los usuarios.
  - ref: https://web.dev/learn/performance

## Servidor

- Python `clave` `id:python-para-servicios` `#programación`
  Organiza módulos, tipos, dependencias y manejo de errores para el backend.
  - ref: https://www.youtube.com/watch?v=Kp4Mvapo5kc
  - ref: https://packaging.python.org/en/latest/tutorials/packaging-projects/
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: hackerrank-write-a-function
  - ejercicio: cs50p-fuel-gauge
  - ejercicio: cs50p-cookie-jar
- Diseño de APIs REST `clave` `#apis-rest`
  Modelar recursos, acordar contratos HTTP y definir respuestas de error consistentes.
  - ref: https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Overview
  - ref: https://fastapi.tiangolo.com/tutorial/handling-errors/
  - ejercicio: tutorials-center-fastapi-todo

- FastAPI `clave` `#servicios-web`
  Crear APIs con validación, respuestas de error y documentación automática.
  - ref: https://www.youtube.com/watch?v=_y9qQZXE24A
  - ref: https://fastapi.tiangolo.com/tutorial/body/
  - ejercicio: tutorials-center-fastapi-todo
- Capas de aplicación `clave` `#servicios-web`
  Separa rutas, reglas de negocio y persistencia para facilitar cambios y pruebas.
  - ref: https://fastapi.tiangolo.com/tutorial/bigger-applications/

## Persistencia

- PostgreSQL `clave` `#bases-de-datos`
  Modelar relaciones en PostgreSQL y persistir datos con consultas, índices y un ORM.
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: leetcode-customers-who-never-order
  - ejercicio: datalemur-sql-histogram-tweets
  - ejercicio: datalemur-sql-page-with-no-likes
- Transacciones y concurrencia `clave` `#bases-de-datos`
  Protege consistencia con transacciones y reconoce bloqueos y fallos de concurrencia.
  - ref: https://www.postgresql.org/docs/current/tutorial-transactions.html
- Migraciones e integridad `clave` `#bases-de-datos`
  Versiona cambios de esquema y usa restricciones, índices y pruebas de migración.
  - ref: https://www.postgresql.org/docs/current/ddl-constraints.html
  - ejercicio: datalemur-duplicate-job-listings

## APIs

- Contratos y compatibilidad `clave` `#apis-rest`
  Define entradas y respuestas con OpenAPI y evoluciona el contrato sin romper clientes.
  - ref: https://learn.microsoft.com/es-es/azure/architecture/best-practices/api-design
  - ref: https://fastapi.tiangolo.com/tutorial/response-model/
  - ejercicio: tutorials-center-fastapi-todo
- Paginación e idempotencia `clave` `#apis-rest`
  Diseña listados, reintentos y operaciones repetibles con códigos de estado adecuados.
  - ref: https://learn.microsoft.com/es-es/azure/architecture/best-practices/api-design
  - ref: https://fastapi.tiangolo.com/tutorial/testing/
  - ejercicio: tutorials-center-fastapi-todo

## Seguridad

- Autenticación `clave` `#autenticación-y-seguridad`
  Verificar identidades con contraseñas protegidas, sesiones y flujos de autenticación adecuados.
  - ref: https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/
  - ejercicio: github-skills-secure-code-game
- Autorización y permisos `clave` `#autenticación-y-seguridad`
  Verifica roles y propiedad de recursos en el servidor con privilegios mínimos.
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/backend/README.md
- Sesiones, secretos y datos `clave` `#autenticación-y-seguridad`
  Protege cookies, credenciales y datos personales y evita exponerlos en los registros.
  - ref: https://fastapi.tiangolo.com/advanced/settings/

## Testing

- Tests `clave` `#pruebas-de-software`
  Automatizar pruebas unitarias de Python y comprobar componentes desde la perspectiva del usuario.
  - ref: https://fullstackopen.com/es/part5/probando_aplicaciones_react/
  - ref: https://docs.pytest.org/en/stable/getting-started.html
  - ejercicio: cs50p-back-to-the-bank
- Pruebas de integración `clave` `#pruebas-de-software`
  Prueba API, base de datos y transacciones con datos de ejemplo aislados.
  - ref: https://fastapi.tiangolo.com/tutorial/sql-databases/
  - ejercicio: full-stack-open-pruebas
  - ejercicio: tutorials-center-fastapi-todo
- Pruebas de recorrido `clave` `#pruebas-de-software`
  Verifica navegación, formularios y errores de usuario en el navegador con Playwright.
  - ref: https://playwright.dev/docs/writing-tests
  - ejercicio: full-stack-open-pruebas

## Despliegue

- Docker y CI/CD `clave` `#entrega-de-software`
  Empaquetar aplicaciones y automatizar pruebas y publicación reproducible de versiones.
  - ref: https://www.youtube.com/watch?v=CV_Uf3Dq-EU
  - ref: https://docs.docker.com/learn/paths/get-started-with-docker-containers/
  - ejercicio: docker-compose
  - ejercicio: github-skills-hello-github-actions
- Nube `alternativa` `#ingeniería-de-datos`
  Conectar servicios en contenedores con bases administradas y configurar su operación en nube.
  - ref: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/getting-started-fargate.html
- Operación y reversión `clave` `#entrega-de-software`
  Configura comprobaciones de salud, registros y reversión de una publicación fallida.
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/deployment-docker-compose.md

## Inteligencia artificial

- APIs de LLMs `opcional` `#aplicaciones-de-ia`
  Integrar respuestas progresivas desde APIs de modelos y gestionar su consumo en la interfaz.
  - ref: https://fastapi.tiangolo.com/advanced/settings/
- Asistentes de código `opcional` `#entrega-de-software`
  Revisar cambios sugeridos por asistentes y verificar su comportamiento mediante pruebas.
  - ref: https://docs.github.com/en/copilot/responsible-use/inline-suggestions
- Validación e integración de IA `opcional` `#aplicaciones-de-ia`
  Valida las salidas, controla latencia y costo y conserva una alternativa cuando falla el proveedor.
  - ref: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html

## Proyecto

- Aplicación CRUD accesible `clave` `#servicios-web`
  Entregar un CRUD accesible con React, FastAPI, PostgreSQL, migraciones, pruebas y guía.
  - ref: https://fullstackopen.com/es/part2/obteniendo_datos_del_servidor/
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/development.md
  - ref: https://alembic.sqlalchemy.org/en/latest/tutorial.html
- Aplicación multiusuario desplegada `clave` `#entrega-de-software`
  Desplegar una aplicación con roles, pruebas web, CI/CD y reversión documentada.
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/development.md
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/frontend/tests/items.spec.ts
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/deployment-docker-compose.md
- App con IA `opcional` `#servicios-web`
  Añadir respuestas progresivas con evaluación, control de costos y una alternativa ante fallos.
  - ref: https://fastapi.tiangolo.com/tutorial/handling-errors/
  - ref: https://developers.openai.com/api/docs/guides/streaming-responses
  - ref: https://developers.openai.com/api/docs/guides/evaluation-best-practices

## A postularse

- Entrevistas `opcional`
  Demuestra una funcionalidad de extremo a extremo y defiende el contrato, la persistencia y las pruebas.
  - linkedin: Full Stack Engineer Python React
  - ensayo: **Presentación.** En cinco minutos, muestra un flujo de tu aplicación desde React hasta la base de datos. Explica una decisión de diseño, tu contribución y una prueba que te dio confianza.
  - ensayo: **Caso técnico.** Diseña un formulario que crea una reserva con una API. Describe los estados en la interfaz, el contrato de errores y cómo evitas reservas duplicadas cuando el cliente reintenta.
  - ensayo: **Repregunta.** La petición se procesó, pero se perdió la respuesta. Explica qué verá el usuario, cómo confirmas el estado y qué prueba escribirías para reproducir el caso.
  - ref: https://github.com/yangshun/tech-interview-handbook
  - [System Design Primer — Donne Martin](https://github.com/donnemartin/system-design-primer) `Repo` - `Inglés`
