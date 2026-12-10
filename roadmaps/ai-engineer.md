# AI Engineer
<!-- color: #33c9d6 -->
<!-- robot: audifonos | robotito -->

Construye productos con modelos de lenguaje y los lleva a producción

> basado en vacantes de Senior AI Engineer remotas para LATAM

## Programación

- Python `clave` `#programación`
  tipos, clases y async
- FastAPI `clave` `#servicios-web`
  tu app como API
  - [Curso de Python para backend con FastAPI — MoureDev](https://www.youtube.com/watch?v=_y9qQZXE24A) `Video` - `Español`
- Git `#control-de-versiones`
  cambios pequeños y revisados

## Modelos de lenguaje

- Cómo funciona un LLM `clave` `#modelos-de-lenguaje`
  tokens, contexto y costo
  - ref: https://github.com/eslopezag/estud-ia-labs
- Prompting `clave`
  instrucciones claras y con ejemplos
  - [Prompt Engineering Interactive Tutorial — Anthropic](https://github.com/anthropics/prompt-eng-interactive-tutorial) `Curso` - `Inglés`
- Tool use `clave`
  el modelo llama funciones y devuelve JSON
  - [Cursos de Anthropic (API y tool use)](https://github.com/anthropics/courses) `Curso` - `Inglés`
- Salidas estructuradas `clave` `#modelos-de-lenguaje`
  valida respuestas contra un esquema y registra salidas inválidas de forma reproducible

## Búsqueda

- Embeddings `clave` `#aplicaciones-de-ia`
  texto convertido en vectores
  - [The Illustrated Word2vec — Jay Alammar](https://jalammar.github.io/illustrated-word2vec/) `Sitio` - `Inglés`
- Base vectorial `clave`
  pgvector en el Postgres que ya tienes
  - [Vector Databases: from Embeddings to Applications — DeepLearning.AI](https://www.deeplearning.ai/short-courses/vector-databases-embeddings-applications/) `Curso` - `Inglés`
- Chunking `clave` `#aplicaciones-de-ia`
  partir documentos en trozos útiles
  - [Pinecone — Chunking Strategies for LLM Applications](https://www.pinecone.io/learn/chunking-strategies/) `Sitio` - `Inglés`
- Recuperación híbrida `opcional` `#aplicaciones-de-ia`
  compara búsqueda léxica, semántica e híbrida con consultas representativas

## RAG

- Ingesta y metadatos `clave` `#aplicaciones-de-ia`
  prepara documentos con identificadores, vigencia, permisos y referencias a la fuente
- Reordenación y contexto `clave` `#aplicaciones-de-ia`
  ordena pasajes, limita tokens y comprueba que el contexto cubra la consulta
- Citas y abstención `clave` `#aplicaciones-de-ia`
  exige evidencias trazables y define cuándo responder que la información es insuficiente

## Agentes

- Patrones de agentes `clave` `#aplicaciones-de-ia`
  cadena, router y orquestador
  - [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) `Sitio` - `Inglés`
  - [An Illustrated Guide to AI Agents (código del libro)](https://github.com/HandsOnLLM/An-Illustrated-Guide-To-AI-Agents) `Repo` - `Inglés`
  - ref: https://github.com/eslopezag/demo-rag-agentico
- MCP `clave` `#aplicaciones-de-ia`
  herramientas que cualquier agente usa
  - [MCP Course — Hugging Face](https://huggingface.co/learn/mcp-course) `Curso` - `Inglés`
- LangGraph `alternativa`
  agentes con estado
  - [Introduction to LangGraph — LangChain Academy](https://academy.langchain.com/courses/intro-to-langgraph) `Curso` - `Inglés`
- Estado y controles `clave` `#aplicaciones-de-ia`
  acota herramientas, pasos y reintentos, y solicita aprobación antes de acciones con efectos

## Evaluación

- Evals `clave` `#aplicaciones-de-ia`
  medir antes de cambiar un prompt
  - [Your AI Product Needs Evals — Hamel Husain](https://hamel.dev/blog/posts/evals/) `Sitio` - `Inglés`
- Métricas de recuperación y respuesta `clave` `#aplicaciones-de-ia`
  mide cobertura de pasajes, fidelidad a las citas y resolución de tareas por separado
- Evaluación de herramientas `clave` `#aplicaciones-de-ia`
  prueba secuencias esperadas, errores y recuperación en un entorno de pruebas controlado

## Seguridad

- Guardrails `clave`
  valida entradas, contexto y salidas, y define el manejo de errores y contenido sensible
  - [OWASP Top 10 para aplicaciones LLM](https://genai.owasp.org/llm-top-10/) `Sitio` - `Inglés`
- Permisos y privacidad `clave` `#autenticación-y-seguridad`
  limita permisos de herramientas, protege secretos y minimiza los datos registrados
- Contenido externo no confiable `clave` `#aplicaciones-de-ia`
  separa instrucciones de datos recuperados y exige autorización para operaciones sensibles

## Despliegue

- Docker y CI/CD `clave` `#entrega-de-software`
  desplegar con tests y evals
  - [Docker de novato a pro — Pelado Nerd](https://www.youtube.com/watch?v=CV_Uf3Dq-EU) `Video` - `Español`
- Observabilidad y presupuesto `clave` `#operaciones-de-aprendizaje-automático`
  registra latencia, errores, tokens y costo por solicitud sin guardar datos sensibles
- Versionado y reversión `clave` `#entrega-de-software`
  versiona modelos, prompts e índices, y condiciona el despliegue a pruebas de regresión

## Proyecto

- Asistente con RAG `clave` `#aplicaciones-de-ia`
  Inicial. Responde sobre un corpus público, incluye citas y abstención y publica un conjunto de evaluación reproducible.
  - [Datos Abiertos Colombia](https://www.datos.gov.co/browse?sortBy=newest&page=1&pageSize=20) `Sitio` - `Español`
- Agente con MCP `clave`
  Integrador. Construye un agente con herramientas de alcance limitado. Demuestra permisos, aprobación de cambios y evaluación de tareas, latencia y costo.
  - ref: https://modelcontextprotocol.io/docs/learn/architecture
  - ref: https://developers.openai.com/api/docs/guides/evaluation-best-practices

## A postularse

- Entrevistas `opcional`
  código y diseño de sistemas
  - [Tech Interview Handbook](https://www.techinterviewhandbook.org/) `Sitio` - `Inglés`
