# AI Engineer
<!-- color: #33c9d6 -->
<!-- robot: audifonos | robotito -->
<!-- recursos: seleccionados -->

Construye productos con modelos de lenguaje y los lleva a producción

> basado en vacantes de Senior AI Engineer remotas para LATAM

## Programación

- Python `clave` `#programación`
  Escribir componentes reutilizables en Python con clases y tipos explícitos.
  - ref: https://programming-25.mooc.fi/
  - ejercicio: hackerrank-list-comprehensions
  - ejercicio: hackerrank-write-a-function
- FastAPI `clave` `#servicios-web`
  Exponer aplicaciones mediante endpoints asíncronos y verificar sus contratos HTTP.
  - ref: https://www.youtube.com/watch?v=_y9qQZXE24A
  - ref: https://fastapi.tiangolo.com/tutorial/testing/
  - ejercicio: tutorials-center-fastapi-todo
- Git `#control-de-versiones`
  Organizar cambios en ramas y revisarlos antes de integrarlos.
  - ref: https://docs.github.com/es/get-started/using-github/hello-world
  - ref: https://www.youtube.com/watch?v=Ovxdwatt9bo
  - ejercicio: github-skills-introduction-to-github

## Modelos de lenguaje

- Cómo funciona un LLM `clave` `#modelos-de-lenguaje`
  Relacionar arquitectura, tokens y contexto con las capacidades de un LLM.
  - ref: https://huggingface.co/learn/llm-course/chapter1/6
  - ref: https://huggingface.co/learn/llm-course/es/chapter6/5
  - ref: https://ml-eafit.github.io/llms-done-right/
  - ejercicio: deep-ml-948
  - ejercicio: deep-ml-107
  - ejercicio: deep-ml-2275
- Prompting `clave`
  Diseñar instrucciones y ejemplos que produzcan respuestas coherentes con la tarea.
  - ref: https://github.com/anthropics/prompt-eng-interactive-tutorial
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/01-agentic-rag
- Tool use `clave`
  Conectar modelos a funciones mediante argumentos validados y respuestas interpretables.
  - ref: https://developers.openai.com/api/docs/quickstart
  - ref: https://developers.openai.com/api/docs/guides/function-calling
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/01-agentic-rag
- Salidas estructuradas `clave` `#modelos-de-lenguaje`
  valida respuestas contra un esquema y registra salidas inválidas de forma reproducible
  - ref: https://fastapi.tiangolo.com/tutorial/response-model/
  - ref: https://developers.openai.com/api/docs/guides/structured-outputs
  - ref: https://pydantic.dev/docs/validation/latest/concepts/models/

## Búsqueda

- Chunking `clave` `#aplicaciones-de-ia`
  Segmentar documentos y ajustar el solapamiento para conservar contexto útil.
  - ref: https://huggingface.co/learn/cookbook/en/advanced_rag

- Embeddings `clave` `#aplicaciones-de-ia`
  Representar textos con vectores para recuperar documentos por similitud semántica.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/02-vector-search
  - ref: https://sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html
  - ejercicio: deep-ml-2159
  - ejercicio: deep-ml-775
  - ejercicio: deep-ml-1583
- Base vectorial `clave`
  Indexar vectores y aplicar filtros para recuperar documentos relevantes con baja latencia.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/02-vector-search
  - ref: https://www.deeplearning.ai/short-courses/vector-databases-embeddings-applications/
  - ejercicio: deep-ml-2159
- Recuperación híbrida `opcional` `#aplicaciones-de-ia`
  compara búsqueda léxica, semántica e híbrida con consultas representativas
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/06-best-practices

## RAG

- Ingesta y metadatos `clave` `#aplicaciones-de-ia`
  prepara documentos con identificadores, vigencia, permisos y referencias a la fuente
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/01-agentic-rag
  - ref: https://huggingface.co/learn/cookbook/en/advanced_rag
  - ref: https://learn.microsoft.com/es-es/azure/search/retrieval-augmented-generation-overview
- Reordenación y contexto `clave` `#aplicaciones-de-ia`
  ordena pasajes, limita tokens y comprueba que el contexto cubra la consulta
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/06-best-practices
  - ref: https://sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html
- Citas y abstención `clave` `#aplicaciones-de-ia`
  exige evidencias trazables y define cuándo responder que la información es insuficiente
  - ref: https://learn.microsoft.com/es-es/azure/search/retrieval-augmented-generation-overview
  - ref: https://huggingface.co/learn/cookbook/en/rag_evaluation
  - ref: https://developers.openai.com/api/docs/guides/evaluation-best-practices

## Seguridad

- Guardrails `clave`
  valida entradas, contexto y salidas, y define el manejo de errores y contenido sensible
  - ref: https://fastapi.tiangolo.com/tutorial/body/
  - ref: https://fastapi.tiangolo.com/tutorial/response-model/
  - ref: https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html
- Permisos y privacidad `clave` `#autenticación-y-seguridad`
  limita permisos de herramientas, protege secretos y minimiza los datos registrados
  - ref: https://modelcontextprotocol.io/docs/develop/build-server
  - ref: https://modelcontextprotocol.io/docs/tutorials/security/authorization
  - ref: https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html
- Contenido externo no confiable `clave` `#aplicaciones-de-ia`
  separa instrucciones de datos recuperados y exige autorización para operaciones sensibles
  - ref: https://genai.owasp.org/llmrisk/llm01-prompt-injection/
  - ref: https://fastapi.tiangolo.com/tutorial/testing/
  - ref: https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html

## Agentes

- Patrones de agentes `clave` `#aplicaciones-de-ia`
  Diseñar flujos con enrutamiento, herramientas y coordinación para resolver tareas complejas.
  - ref: https://huggingface.co/learn/agents-course/es/unit1/introduction
  - ref: https://github.com/HandsOnLLM/An-Illustrated-Guide-To-AI-Agents
  - ref: https://github.com/eslopezag/demo-rag-agentico
- MCP `clave` `#aplicaciones-de-ia`
  Conectar aplicaciones y herramientas mediante contratos interoperables con MCP.
  - ref: https://huggingface.co/learn/mcp-course/unit1/introduction
  - ref: https://modelcontextprotocol.io/docs/develop/build-server
- LangGraph `alternativa`
  Modelar agentes con estado persistente y transiciones controladas.
  - ref: https://academy.langchain.com/courses/intro-to-langgraph
- Estado y controles `clave` `#aplicaciones-de-ia`
  acota herramientas, pasos y reintentos, y solicita aprobación antes de acciones con efectos
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/03-orchestration
  - ref: https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html

## Evaluación

- Evals `clave` `#aplicaciones-de-ia`
  Diseñar evaluaciones reproducibles para medir calidad, fiabilidad y regresiones.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/04-evaluation
  - ref: https://huggingface.co/learn/cookbook/en/rag_evaluation
  - ref: https://learn.microsoft.com/es-es/training/modules/evaluate-generative-ai-apps/
- Métricas de recuperación y respuesta `clave` `#aplicaciones-de-ia`
  mide cobertura de pasajes, fidelidad a las citas y resolución de tareas por separado
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/04-evaluation
  - ref: https://huggingface.co/learn/cookbook/en/rag_evaluation
  - ejercicio: deep-ml-2191
  - ejercicio: deep-ml-1583
  - ejercicio: deep-ml-1408
- Evaluación de herramientas `clave` `#aplicaciones-de-ia`
  prueba secuencias esperadas, errores y recuperación en un entorno de pruebas controlado
  - ref: https://developers.openai.com/api/docs/guides/evaluation-best-practices
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/04-evaluation

## Despliegue

- Docker y CI/CD `clave` `#entrega-de-software`
  Empaquetar aplicaciones y automatizar su despliegue tras pruebas y evaluaciones.
  - ref: https://fastapi.tiangolo.com/deployment/docker/
  - ref: https://docs.github.com/es/actions/tutorials/build-and-test-code/python
  - ref: https://fullstackdeeplearning.com/course/2022/lecture-3-troubleshooting-and-testing/
  - ejercicio: docker-compose
- Observabilidad y presupuesto `clave` `#operaciones-de-aprendizaje-automático`
  registra latencia, errores, tokens y costo por solicitud sin guardar datos sensibles
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/tree/main/05-monitoring
  - ref: https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-metrics/
- Versionado y reversión `clave` `#entrega-de-software`
  versiona modelos, prompts e índices, y condiciona el despliegue a pruebas de regresión
  - ref: https://madewithml.com/courses/mlops/versioning/
  - ref: https://docs.aws.amazon.com/prescriptive-guidance/latest/ml-operations-planning/deployment.html

## Proyecto

- Asistente con RAG `clave` `#aplicaciones-de-ia`
  Construir un asistente con citas, abstención y evaluación reproducible sobre datos públicos.
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/blob/main/project.md
  - ref: https://huggingface.co/learn/cookbook/en/rag_evaluation
  - ref: https://www.datos.gov.co/browse
- Agente con MCP `clave`
  Probar un agente MCP con permisos, aprobación y métricas de calidad, latencia y costo.
  - ref: https://modelcontextprotocol.io/docs/develop/build-server
  - ref: https://modelcontextprotocol.io/docs/tutorials/security/authorization
  - ref: https://developers.openai.com/api/docs/guides/evaluation-best-practices
  - ref: https://github.com/DataTalksClub/llm-zoomcamp/blob/main/project.md

## A postularse

- Entrevistas `opcional`
  Presenta una aplicación con modelos de lenguaje y demuestra cómo evalúas su calidad, costo y latencia.
  - linkedin: AI Engineer LLM RAG
  - ensayo: **Presentación.** En cinco minutos, muestra una aplicación RAG. Explica qué necesitaba el usuario, qué implementaste tú y cómo cambió una métrica frente a una referencia sencilla.
  - ensayo: **Caso técnico.** Diseña un asistente que conteste sobre documentos que cambian cada semana. Dibuja ingesta, recuperación y generación, y propone pruebas para distinguir un fallo de búsqueda de uno de respuesta.
  - ensayo: **Repregunta.** La respuesta tarda el doble y sigue citando mal. Explica qué medirías primero, qué cambio probarías y en qué casos harías que el asistente se abstenga.
  - ref: https://developers.openai.com/api/docs/guides/evaluation-best-practices
  - ref: https://github.com/yangshun/tech-interview-handbook
