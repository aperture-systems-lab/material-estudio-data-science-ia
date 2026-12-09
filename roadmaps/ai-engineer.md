# AI Engineer
<!-- color: #33c9d6 -->
<!-- robot: audifonos | robotito -->

Construye productos con modelos de lenguaje y los lleva a producción

> basado en vacantes de Senior AI Engineer remotas para LATAM

## Base de ingeniería

- Python para backend `clave` `#python`
  tipos, clases y async
  - [Documentación oficial de Python (español)](https://docs.python.org/es/3/) `Sitio` - `Español`
- Git y Pull Requests `clave` `#git-y-github`
  cambios pequeños y revisados
- FastAPI `clave`
  endpoints con streaming
  - [FastAPI (documentación en español)](https://fastapi.tiangolo.com/es/) `Sitio` - `Español`
  - [Pydantic](https://docs.pydantic.dev/latest/) `Sitio` - `Inglés`
- PostgreSQL `#sql`
  guarda el estado de la app
- Docker
  corre igual en todos lados
  - [Docker — Get started](https://docs.docker.com/get-started/) `Sitio` - `Inglés`

## Cómo funciona un LLM

- Tokens y contexto `clave` `#llms`
  lo que cuesta y lo que cabe
- Transformers
  la intuición, no la matemática
  - [Stanford CME295: Transformers and Large Language Models (Autumn 2025)](https://www.youtube.com/playlist?list=PLoROMvodv4rOCXd21gf0CF4xr35yINeOy) `Video` - `Inglés`
  - [Neural Networks: Zero to Hero — Andrej Karpathy](https://youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ) `Video` - `Inglés`
- Elegir modelo
  calidad, costo y latencia

## Usar LLMs por API

- Prompting `clave`
  instrucciones claras y con ejemplos
  - [Claude — Prompt engineering](https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview) `Sitio` - `Inglés`
  - [Anthropic — Cursos (repositorio)](https://github.com/anthropics/courses) `Repo` - `Inglés`
- Salidas estructuradas `clave`
  JSON que cumple un esquema
- Tool use `clave`
  el modelo llama funciones
- Varios proveedores `alternativa`
  Claude, OpenAI o Gemini
  - [Claude — Documentación](https://docs.claude.com/) `Sitio` - `Inglés`
  - [OpenAI — Documentación](https://platform.openai.com/docs) `Sitio` - `Inglés`

## RAG

- Embeddings `clave`
  texto convertido en vectores
- Chunking
  partir documentos en trozos útiles
- Bases vectoriales `clave`
  Qdrant, Pinecone o pgvector
  - [Qdrant — Documentación](https://qdrant.tech/documentation/) `Sitio` - `Inglés`
  - [pgvector](https://github.com/pgvector/pgvector) `Repo` - `Inglés`
- Reranking
  reordenar lo que se encontró

## Agentes

- Patrones de agentes `clave`
  cadena, router y orquestador
  - [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) `Sitio` - `Inglés`
- LangGraph `clave`
  agentes con estado como grafos
  - [LangGraph — Documentación](https://langchain-ai.github.io/langgraph/) `Sitio` - `Inglés`
  - [LangChain Academy](https://academy.langchain.com/) `Curso` - `Inglés`
- MCP `clave`
  herramientas que cualquier agente usa
  - [Model Context Protocol](https://modelcontextprotocol.io/) `Sitio` - `Inglés`
- Humano en el bucle
  aprobar antes de actuar
- LangChain o CrewAI `alternativa`
  otros marcos para lo mismo
- Curso de agentes de Stanford `opcional`
  CS329Z completo en YouTube
  - [Stanford CS329Z: Engineering AI Agents (Autumn 2026)](https://www.youtube.com/playlist?list=PLPRcF5HR02_U) `Video` - `Inglés`

## Evals y seguridad

- Evals `clave`
  medir antes de cambiar un prompt
  - [Your AI Product Needs Evals — Hamel Husain](https://hamel.dev/blog/posts/evals/) `Sitio` - `Inglés`
- Trazas
  ver cada paso del agente
  - [Arize Phoenix](https://github.com/Arize-ai/phoenix) `Repo` - `Inglés`
  - [LangSmith — Documentación](https://docs.smith.langchain.com/) `Sitio` - `Inglés`
- Guardrails `clave`
  frenar prompt injection
  - [OWASP Top 10 para aplicaciones LLM](https://genai.owasp.org/llm-top-10/) `Sitio` - `Inglés`
- Datos personales
  no enviar lo que no se debe

## Nube

- AWS y Bedrock `clave`
  modelos y servicios en la nube
  - [Amazon Bedrock — Documentación](https://docs.aws.amazon.com/bedrock/) `Sitio` - `Inglés`
- CI/CD
  tests y evals en cada PR
  - [GitHub Actions (español)](https://docs.github.com/es/actions) `Sitio` - `Español`
- Kubernetes y Terraform `opcional`
  lo básico basta

## Trabajar con IA

- Asistentes de código `clave`
  Claude Code y Cursor
  - [Claude Code — Documentación](https://docs.claude.com/en/docs/claude-code/overview) `Sitio` - `Inglés`
- Specs y contexto
  primero la especificación, luego el código

## Proyecto

- Asistente con RAG `clave`
  sobre documentos reales y con evals
  - [Datos Abiertos Colombia](https://www.datos.gov.co/browse?sortBy=newest&page=1&pageSize=20) `Sitio` - `Español`
- Agente con MCP
  tu servidor, tu agente y una aprobación
