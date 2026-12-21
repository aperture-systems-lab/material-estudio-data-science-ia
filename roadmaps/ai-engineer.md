# AI Engineer
<!-- color: #33c9d6 -->
<!-- robot: audifonos | robotito -->
<!-- recursos: seleccionados -->

Construye productos con modelos de lenguaje y los lleva a producción

> basado en vacantes de Senior AI Engineer remotas para LATAM

## Programación

- Python `clave` `#programación`
  Escribir componentes reutilizables en Python con clases y tipos explícitos.
  - ref: https://www.youtube.com/watch?v=Kp4Mvapo5kc
  - ref: https://cs50.harvard.edu/python/
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: hackerrank-write-a-function
  - ejercicio: cs50p-fuel-gauge
  - ejercicio: cs50p-cookie-jar
- FastAPI `clave` `#servicios-web`
  Exponer aplicaciones mediante endpoints asíncronos y verificar sus contratos HTTP.
  - ref: https://www.youtube.com/watch?v=_y9qQZXE24A
  - ref: https://fastapi.tiangolo.com/tutorial/testing/
  - ejercicio: tutorials-center-fastapi-todo
- Git `clave` `#control-de-versiones`
  Organizar cambios en ramas y revisarlos antes de integrarlos.
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo
  - ref: https://missing.csail.mit.edu/2026/version-control/
  - ejercicio: github-skills-introduction-to-github
  - ejercicio: github-skills-review-pull-requests

## Modelos de lenguaje

- Cómo funciona un LLM `clave` `#modelos-de-lenguaje`
  Relacionar arquitectura, tokens y contexto con las capacidades de un LLM.
  - ref: https://ml-eafit.github.io/llms-done-right/
  - ref: https://huggingface.co/learn/llm-course/chapter1/6
  - ejercicio: deep-ml-948
  - ejercicio: deep-ml-107
  - ejercicio: deep-ml-2275
- Prompting `clave` `#aplicaciones-de-ia`
  Diseñar instrucciones y ejemplos que produzcan respuestas coherentes con la tarea.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/01-agentic-rag
- Tool use `clave` `#aplicaciones-de-ia`
  Conectar modelos a funciones mediante argumentos validados y respuestas interpretables.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/01-agentic-rag
- Salidas estructuradas `clave` `#modelos-de-lenguaje`
  Valida respuestas contra un esquema y registra salidas inválidas de forma reproducible.
  - ref: https://fastapi.tiangolo.com/tutorial/response-model/
  - ejercicio: cs50p-cookie-jar

## Búsqueda

- Chunking `clave` `#aplicaciones-de-ia`
  Segmentar documentos y ajustar el solapamiento para conservar contexto útil.
  - ref: https://huggingface.co/learn/cookbook/en/advanced_rag

- Embeddings `clave` `#aplicaciones-de-ia`
  Representar textos con vectores para recuperar documentos por similitud semántica.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/02-vector-search
  - ejercicio: deep-ml-2159
  - ejercicio: deep-ml-775
  - ejercicio: deep-ml-1583
- Búsqueda vectorial `clave` `id:base-vectorial` `#aplicaciones-de-ia`
  Indexar vectores y aplicar filtros para recuperar documentos relevantes con baja latencia.
  - ref: https://www.deeplearning.ai/short-courses/vector-databases-embeddings-applications/
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/02-vector-search
  - ejercicio: deep-ml-2159
  - ejercicio: dtc-llm-vector-search
- Recuperación híbrida `opcional` `#aplicaciones-de-ia`
  Compara búsqueda léxica, semántica e híbrida con consultas representativas.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/06-best-practices

## RAG

- Ingesta y metadatos `clave` `#aplicaciones-de-ia`
  Prepara documentos con identificadores, vigencia, permisos y referencias a la fuente.
  - ref: https://learn.microsoft.com/es-es/azure/search/retrieval-augmented-generation-overview
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/01-agentic-rag
  - ejercicio: dtc-llm-intro
- Reordenación y contexto `clave` `#aplicaciones-de-ia`
  Ordena pasajes, limita tokens y comprueba que el contexto cubra la consulta.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/06-best-practices
  - ejercicio: deep-ml-2191
  - ejercicio: deep-ml-1408
- Citas y abstención `clave` `#aplicaciones-de-ia`
  Exige evidencias trazables y define cuándo responder que la información es insuficiente.
  - ref: https://learn.microsoft.com/es-es/azure/search/retrieval-augmented-generation-overview
  - ref: https://huggingface.co/learn/cookbook/en/rag_evaluation

## Agentes

- Patrones de agentes `clave` `#aplicaciones-de-ia`
  Diseñar flujos con enrutamiento, herramientas y coordinación para resolver tareas complejas.
  - ref: https://github.com/eslopezag/demo-rag-agentico
  - ref: https://github.com/HandsOnLLM/An-Illustrated-Guide-To-AI-Agents
  - ejercicio: dtc-llm-agents
- MCP `clave` `#aplicaciones-de-ia`
  Conectar aplicaciones y herramientas mediante contratos interoperables con MCP.
  - ref: https://huggingface.co/learn/mcp-course/unit1/introduction
- LangGraph `alternativa` `#aplicaciones-de-ia`
  Modelar agentes con estado persistente y transiciones controladas.
  - ref: https://academy.langchain.com/courses/intro-to-langgraph
- Estado y controles `clave` `#aplicaciones-de-ia`
  Acota herramientas, pasos y reintentos, y solicita aprobación antes de acciones con efectos.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/03-orchestration

## Seguridad

- Guardrails `clave` `#autenticación-y-seguridad`
  Valida entradas, contexto y salidas, y define el manejo de errores y contenido sensible.
  - ref: https://fastapi.tiangolo.com/tutorial/body/
  - ejercicio: github-skills-secure-code-game
- Permisos y privacidad `clave` `#autenticación-y-seguridad`
  Limita permisos de herramientas, protege secretos y minimiza los datos registrados.
  - ref: https://modelcontextprotocol.io/docs/develop/build-server
- Contenido externo no confiable `clave` `#aplicaciones-de-ia`
  Separa instrucciones de datos recuperados y exige autorización para operaciones sensibles.
  - ref: https://fastapi.tiangolo.com/tutorial/testing/

## Evaluación

- Evals `clave` `#aplicaciones-de-ia`
  Diseñar evaluaciones reproducibles para medir calidad, fiabilidad y regresiones.
  - ref: https://learn.microsoft.com/es-es/training/modules/evaluate-generative-ai-apps/
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/04-evaluation
  - ejercicio: dtc-llm-eval
  - ejercicio: deep-ml-1583
- Métricas de recuperación y respuesta `clave` `#aplicaciones-de-ia`
  Mide cobertura de pasajes, fidelidad a las citas y resolución de tareas por separado.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/04-evaluation
  - ejercicio: deep-ml-2191
  - ejercicio: deep-ml-1583
  - ejercicio: deep-ml-1408
- Evaluación de herramientas `clave` `#aplicaciones-de-ia`
  Prueba secuencias esperadas, errores y recuperación en un entorno de pruebas controlado.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/04-evaluation

## Despliegue

- Docker y CI/CD `clave` `#entrega-de-software`
  Empaquetar aplicaciones y automatizar su despliegue tras pruebas y evaluaciones.
  - ref: https://docs.github.com/es/actions/tutorials/build-and-test-code/python
  - ref: https://fastapi.tiangolo.com/deployment/docker/
  - ejercicio: docker-compose
  - ejercicio: github-skills-hello-github-actions
- Observabilidad y presupuesto `clave` `#operaciones-de-aprendizaje-automático`
  Registra latencia, errores, tokens y costo por solicitud sin guardar datos sensibles.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/05-monitoring
- Versionado y reversión `clave` `#entrega-de-software`
  Versiona modelos, prompts e índices, y condiciona el despliegue a pruebas de regresión.
  - ref: https://madewithml.com/courses/mlops/versioning/

## Proyecto

- Asistente con RAG `clave` `#aplicaciones-de-ia`
  Construir un asistente con citas, abstención y evaluación reproducible sobre datos públicos.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/blob/main/project.md
  - ref: https://huggingface.co/learn/cookbook/en/rag_evaluation
  - ref: https://www.datos.gov.co/browse
- Agente con MCP `clave`
  Probar un agente MCP con permisos, aprobación y métricas de calidad, latencia y costo.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/blob/main/project.md
  - ref: https://modelcontextprotocol.io/docs/develop/build-server
  - ref: https://modelcontextprotocol.io/docs/tutorials/security/authorization

## A postularse

- Entrevistas `opcional`
  Presenta una aplicación con modelos de lenguaje y demuestra cómo evalúas su calidad, costo y latencia.
  - linkedin: AI Engineer LLM RAG
  - ensayo: **Presentación.** En cinco minutos, muestra una aplicación RAG. Explica qué necesitaba el usuario, qué implementaste tú y cómo cambió una métrica frente a una referencia sencilla.
  - ensayo: **Caso técnico.** Diseña un asistente que conteste sobre documentos que cambian cada semana. Dibuja ingesta, recuperación y generación, y propone pruebas para distinguir un fallo de búsqueda de uno de respuesta.
  - ensayo: **Repregunta.** La respuesta tarda el doble y sigue citando mal. Explica qué medirías primero, qué cambio probarías y en qué casos harías que el asistente se abstenga.
  - ref: https://huyenchip.com/ml-interviews-book/
  - [AI & ML Interviews Guide — Alireza Dirafzoon](https://github.com/alirezadir/AIMLInterviews) `Repo` - `Inglés`
