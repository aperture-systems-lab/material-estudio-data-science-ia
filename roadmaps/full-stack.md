# Full-Stack (Python + React)
<!-- color: #ff8fab -->
<!-- robot: | computador -->
<!-- recursos: seleccionados -->

Construye y despliega aplicaciones web con servicios Python e interfaces React

> basado en vacantes de Senior Full-Stack Engineer (Python y React)

## Programación

- HTML, CSS y HTTP `clave` `#desarrollo-web`
  Maquetar páginas semánticas con CSS y explicar el intercambio HTTP.
  - ref: https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works
  - ref: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content
  - ref: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout
  - ref: https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Overview
- JavaScript `clave` `#javascript`
  Manipular el DOM, responder a eventos y consumir APIs mediante operaciones asíncronas.
  - ref: https://es.javascript.info/dom-nodes
  - ref: https://es.javascript.info/introduction-browser-events
  - ref: https://es.javascript.info/async-await
  - ref: https://es.javascript.info/fetch
  - ejercicio: leetcode-counter
  - ejercicio: leetcode-apply-transform-over-each-element-in-array
  - ejercicio: leetcode-filter-elements-from-array
  - ejercicio: leetcode-array-reduce-transformation
  - ejercicio: leetcode-promise-time-limit
- Git `#control-de-versiones`
  Revisar cambios con ramas y pull requests desde la terminal.
  - ref: https://missing.csail.mit.edu/2026/course-shell/
  - ref: https://missing.csail.mit.edu/2026/version-control/
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo
  - ejercicio: github-skills-introduction-to-github
- Accesibilidad y diseño adaptable `clave` `#desarrollo-web`
  usa HTML semántico, navegación por teclado y pruebas en pantallas pequeñas
  - ref: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_forms
  - ref: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML
  - ref: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design

## Interfaz

- TypeScript `clave` `#typescript`
  Modelar datos y contratos con tipos estáticos para detectar errores antes de ejecutar.
  - ref: https://www.typescriptlang.org/docs/handbook/2/basic-types.html
  - ref: https://www.typescriptlang.org/docs/handbook/2/narrowing.html
  - ref: https://fullstackopen.com/es/part9/
- React `clave` `#react`
  Construir interfaces reutilizables con componentes, props y hooks para gestionar interacciones.
  - ref: https://es.react.dev/learn/describing-the-ui
  - ref: https://es.react.dev/learn/adding-interactivity
  - ref: https://es.react.dev/learn/synchronizing-with-effects
  - ejercicio: full-stack-open-react
  - ejercicio: full-stack-open-formularios
- Estado, rutas y formularios `clave` `#react`
  conecta formularios y rutas a la API y representa carga, errores y resultados
  - ref: https://es.react.dev/learn/managing-state
  - ref: https://reactrouter.com/start/declarative/routing
  - ref: https://fullstackopen.com/es/part2/formularios/
  - ref: https://fullstackopen.com/es/part2/obteniendo_datos_del_servidor/
  - ejercicio: full-stack-open-formularios
- Rendimiento web `opcional` `#desarrollo-web`
  mide tiempos de carga y reduce dependencias y repintados que afecten a los usuarios
  - ref: https://web.dev/learn/performance
  - ref: https://react.dev/reference/react/Profiler

## Servidor

- Python para servicios `clave` `#programación`
  organiza módulos, tipos, dependencias y manejo de errores para el backend
  - ref: https://programming-25.mooc.fi/
  - ref: https://packaging.python.org/en/latest/tutorials/packaging-projects/
  - ref: https://fastapi.tiangolo.com/async/
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: hackerrank-write-a-function
- Diseño de APIs REST `clave` `#apis-rest`
  modelar recursos, acordar contratos HTTP y definir respuestas de error consistentes
  - ref: https://learn.microsoft.com/es-es/azure/architecture/best-practices/api-design
  - ref: https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Overview
  - ref: https://fastapi.tiangolo.com/tutorial/handling-errors/
  - ejercicio: tutorials-center-fastapi-todo

- FastAPI `clave` `#servicios-web`
  Crear APIs con validación, respuestas de error y documentación automática.
  - ref: https://fastapi.tiangolo.com/tutorial/body/
  - ref: https://fastapi.tiangolo.com/tutorial/response-model/
  - ref: https://pydantic.dev/docs/validation/latest/concepts/models/
  - ref: https://fastapi.tiangolo.com/tutorial/handling-errors/
  - ejercicio: tutorials-center-fastapi-todo
- Capas de aplicación `clave` `#servicios-web`
  separa rutas, reglas de negocio y persistencia para facilitar cambios y pruebas
  - ref: https://fastapi.tiangolo.com/tutorial/bigger-applications/
  - ref: https://fastapi.tiangolo.com/tutorial/dependencies/
  - ref: https://docs.sqlalchemy.org/en/20/tutorial/orm_data_manipulation.html

## Persistencia

- PostgreSQL `clave` `#bases-de-datos`
  Modelar relaciones en PostgreSQL y persistir datos con consultas, índices y un ORM.
  - ref: https://cs50.harvard.edu/sql/weeks/1/
  - ref: https://www.postgresql.org/docs/current/tutorial.html
  - ref: https://docs.sqlalchemy.org/en/20/tutorial/orm_data_manipulation.html
  - ejercicio: leetcode-combine-two-tables
  - ejercicio: leetcode-customers-who-never-order
  - ejercicio: datalemur-sql-histogram-tweets
  - ejercicio: datalemur-sql-page-with-no-likes
- Transacciones y concurrencia `clave` `#bases-de-datos`
  protege consistencia con transacciones y reconoce bloqueos y fallos de concurrencia
  - ref: https://www.postgresql.org/docs/current/tutorial-transactions.html
  - ref: https://www.postgresql.org/docs/current/transaction-iso.html
  - ref: https://docs.sqlalchemy.org/en/20/tutorial/dbapi_transactions.html
- Migraciones e integridad `clave` `#bases-de-datos`
  versiona cambios de esquema y usa restricciones, índices y pruebas de migración
  - ref: https://alembic.sqlalchemy.org/en/latest/tutorial.html
  - ref: https://www.postgresql.org/docs/current/ddl-constraints.html
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/backend/README.md
  - ref: https://www.postgresql.org/docs/current/indexes-intro.html

## APIs

- Contratos y compatibilidad `clave` `#apis-rest`
  define entradas y respuestas con OpenAPI y evoluciona el contrato sin romper clientes
  - ref: https://fastapi.tiangolo.com/tutorial/response-model/
  - ref: https://pydantic.dev/docs/validation/latest/concepts/models/
  - ref: https://learn.microsoft.com/es-es/azure/architecture/best-practices/api-design
  - ejercicio: tutorials-center-fastapi-todo
- Paginación e idempotencia `clave` `#apis-rest`
  diseña listados, reintentos y operaciones repetibles con códigos de estado adecuados
  - ref: https://learn.microsoft.com/es-es/azure/architecture/best-practices/api-design
  - ref: https://fastapi.tiangolo.com/tutorial/testing/
  - ref: https://www.rfc-editor.org/rfc/rfc9110.html
  - ejercicio: tutorials-center-fastapi-todo

## Seguridad

- Autenticación `clave` `#autenticación-y-seguridad`
  Verificar identidades con contraseñas protegidas, sesiones y flujos de autenticación adecuados.
  - ref: https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/
  - ref: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
  - ref: https://www.rfc-editor.org/rfc/rfc9700.html
- Autorización y permisos `clave` `#autenticación-y-seguridad`
  verifica roles y propiedad de recursos en el servidor con privilegios mínimos
  - ref: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/backend/README.md
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/frontend/tests/items.spec.ts
- Sesiones, secretos y datos `clave` `#autenticación-y-seguridad`
  protege cookies, credenciales y datos personales y evita exponerlos en los registros
  - ref: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
  - ref: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
  - ref: https://fastapi.tiangolo.com/advanced/settings/
  - ref: https://fastapi.tiangolo.com/deployment/https/

## Testing

- Tests `clave` `#pruebas-de-software`
  Automatizar pruebas unitarias de Python y comprobar componentes desde la perspectiva del usuario.
  - ref: https://docs.pytest.org/en/stable/getting-started.html
  - ref: https://fullstackopen.com/es/part5/probando_aplicaciones_react/
  - ref: https://testing-library.com/docs/react-testing-library/example-intro/
  - ejercicio: cs50p-back-to-the-bank
- Pruebas de integración `clave` `#pruebas-de-software`
  prueba API, base de datos y transacciones con datos de ejemplo aislados
  - ref: https://fastapi.tiangolo.com/tutorial/sql-databases/
  - ref: https://fastapi.tiangolo.com/tutorial/testing/
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/backend/README.md
  - ejercicio: full-stack-open-pruebas
  - ejercicio: tutorials-center-fastapi-todo
- Pruebas de recorrido `clave` `#pruebas-de-software`
  verifica navegación, formularios y errores de usuario en el navegador con Playwright
  - ref: https://playwright.dev/docs/writing-tests
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/frontend/tests/items.spec.ts

## Despliegue

- Docker y CI/CD `clave` `#entrega-de-software`
  Empaquetar aplicaciones y automatizar pruebas y publicación reproducible de versiones.
  - ref: https://docs.docker.com/learn/paths/get-started-with-docker-containers/
  - ref: https://docs.docker.com/compose/gettingstarted/
  - ref: https://docs.github.com/es/actions/tutorials/build-and-test-code/python
  - ref: https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs
  - ejercicio: docker-compose
- Nube `alternativa` `#ingeniería-de-datos`
  Conectar servicios en contenedores con bases administradas y configurar su operación en nube.
  - ref: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/getting-started-fargate.html
  - ref: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.PostgreSQL.html
- Operación y reversión `clave` `#entrega-de-software`
  configura comprobaciones de salud, registros y reversión de una publicación fallida
  - ref: https://docs.docker.com/compose/how-tos/production/
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/deployment-docker-compose.md
  - ref: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html

## Inteligencia artificial

- APIs de LLMs `opcional` `#aplicaciones-de-ia`
  Integrar respuestas progresivas desde APIs de modelos y gestionar su consumo en la interfaz.
  - ref: https://developers.openai.com/api/docs/guides/streaming-responses
  - ref: https://fastapi.tiangolo.com/advanced/settings/
- Asistentes de código `opcional`
  Revisar cambios sugeridos por asistentes y verificar su comportamiento mediante pruebas.
  - ref: https://github.com/skills/getting-started-with-github-copilot
  - ref: https://docs.github.com/en/copilot/responsible-use/inline-suggestions
- Validación e integración de IA `opcional` `#aplicaciones-de-ia`
  valida las salidas, controla latencia y costo y conserva una alternativa cuando falla el proveedor
  - ref: https://developers.openai.com/api/docs/guides/evaluation-best-practices
  - ref: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html

## Proyecto

- Aplicación CRUD accesible `clave` `#servicios-web`
  Entregar un CRUD accesible con React, FastAPI, PostgreSQL, migraciones, pruebas y guía.
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/development.md
  - ref: https://alembic.sqlalchemy.org/en/latest/tutorial.html
  - ref: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_forms
  - ref: https://fullstackopen.com/es/part2/obteniendo_datos_del_servidor/
- Aplicación multiusuario desplegada `clave` `#entrega-de-software`
  Desplegar una aplicación con roles, pruebas web, CI/CD y reversión documentada.
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/development.md
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/frontend/tests/items.spec.ts
  - ref: https://github.com/fastapi/full-stack-fastapi-template/blob/master/deployment-docker-compose.md
  - ref: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- App con IA `opcional` `#servicios-web`
  Añadir respuestas progresivas con evaluación, control de costos y una alternativa ante fallos.
  - ref: https://developers.openai.com/api/docs/guides/streaming-responses
  - ref: https://developers.openai.com/api/docs/guides/evaluation-best-practices
  - ref: https://fastapi.tiangolo.com/tutorial/handling-errors/

## A postularse

- Entrevistas `opcional`
  Demuestra una funcionalidad de extremo a extremo y defiende el contrato, la persistencia y las pruebas.
  - linkedin: Full Stack Engineer Python React
  - ensayo: **Presentación.** En cinco minutos, muestra un flujo de tu aplicación desde React hasta la base de datos. Explica una decisión de diseño, tu contribución y una prueba que te dio confianza.
  - ensayo: **Caso técnico.** Diseña un formulario que crea una reserva con una API. Describe los estados en la interfaz, el contrato de errores y cómo evitas reservas duplicadas cuando el cliente reintenta.
  - ensayo: **Repregunta.** La petición se procesó, pero se perdió la respuesta. Explica qué verá el usuario, cómo confirmas el estado y qué prueba escribirías para reproducir el caso.
  - ref: https://learn.microsoft.com/es-es/azure/architecture/best-practices/api-design
  - ref: https://fastapi.tiangolo.com/tutorial/testing/
  - ref: https://github.com/yangshun/tech-interview-handbook
