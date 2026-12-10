# AI Researcher
<!-- color: #c79bff -->
<!-- robot: lupa birrete | papers -->

Entrena y estudia modelos, casi todo con cursos de Stanford gratis en YouTube

> basado en vacantes de Research Scientist en LLMs y post-entrenamiento

## Matemáticas

- Álgebra lineal y cálculo `clave` `#matemáticas-y-estadística`
  matrices, gradientes y descenso
- Probabilidad `clave`
  verosimilitud, entropía y KL
  - [StatQuest — Josh Starmer](https://www.youtube.com/@statquest) `Video` - `Inglés`
- Inferencia y simulación `clave` `#matemáticas-y-estadística`
  cuantifica variabilidad, usa simulaciones para contrastar hipótesis y revisa supuestos de inferencia

## Aprendizaje automático

- CS229 Machine Learning `clave` `#aprendizaje-automático`
  el clásico de Andrew Ng
  - [Stanford CS229: Machine Learning (Autumn 2018, Andrew Ng)](https://www.youtube.com/playlist?list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU) `Video` - `Inglés`
  - [CS229 Cheatsheets — Shervine Amidi](https://stanford.edu/~shervine/teaching/cs-229/) `Sitio` - `Inglés`
- Generalización y regularización `clave` `#aprendizaje-automático`
  relaciona complejidad, tamaño de muestra y regularización con el desempeño fuera de muestra
- Referencias y selección de modelos `clave` `#evaluación-y-despliegue-de-modelos`
  define baselines comparables y separa selección, validación y prueba

## Optimización

- Gradientes y diferenciación automática `clave` `#redes-neuronales`
  verifica derivadas, escalas de gradiente y propagación en modelos pequeños
- Optimizadores y estabilidad `clave` `#redes-neuronales`
  compara SGD y Adam, tasas de aprendizaje y estabilidad a través de semillas
- Diagnóstico de entrenamiento `clave` `#redes-neuronales`
  interpreta curvas, gradientes, saturación y fallos numéricos antes de cambiar la arquitectura

## Arquitecturas

- PyTorch `clave` `#redes-neuronales`
  tu propio bucle de entrenamiento
  - [Learn PyTorch for Deep Learning — Daniel Bourke](https://www.learnpytorch.io/) `Curso` - `Inglés`
  - ref: https://github.com/eslopezag/estud-ia-labs
- Zero to Hero `clave` `#modelos-de-lenguaje`
  de backprop a GPT con Karpathy
- Familias de arquitecturas `clave` `#redes-neuronales`
  compara redes convolucionales, recurrentes y atención según sus sesgos inductivos
- Más cursos de Stanford `opcional`
  elige según tu área
  - [Stanford CS230: Deep Learning (Autumn 2025)](https://www.youtube.com/playlist?list=PLoROMvodv4rNRRGdS0rBbXOUGA0wjdh1X) `Video` - `Inglés`
  - [Stanford CS231N: Deep Learning for Computer Vision (2025)](https://www.youtube.com/playlist?list=PLoROMvodv4rOmsNzYBMe0gJY2XS8AQg16) `Video` - `Inglés`
  - [Stanford CME295: Transformers and Large Language Models (Autumn 2025)](https://www.youtube.com/playlist?list=PLoROMvodv4rOCXd21gf0CF4xr35yINeOy) `Video` - `Inglés`
  - [Stanford CS25: Transformers United](https://www.youtube.com/playlist?list=PLoROMvodv4rNiJRchCzutFw5ItR_Z27CM) `Video` - `Inglés`
  - [Stanford CS224R: Deep Reinforcement Learning](https://www.youtube.com/playlist?list=PLoROMvodv4rPwxE0ONYRa_itZFdaKCylL) `Video` - `Inglés`
  - [Stanford CS329H: Machine Learning from Human Preferences (2024)](https://www.youtube.com/playlist?list=PLoROMvodv4rNm525zyAObP4al43WAifZz) `Video` - `Inglés`
  - [Stanford CME296: Diffusion & Large Vision Models](https://www.youtube.com/playlist?list=PLoROMvodv4rNdy8rt2rZ4T2xM0OjADnfu) `Video` - `Inglés`
  - [Stanford CS224W: Machine Learning with Graphs](https://www.youtube.com/playlist?list=PLoROMvodv4rPLKxIpqhjhPgdQy7imNkDn) `Video` - `Inglés`

## Modelos de lenguaje

- CS224N NLP `clave` `#procesamiento-de-lenguaje-natural`
  el curso de NLP de referencia
  - [Stanford CS224N: NLP with Deep Learning (2023)](https://www.youtube.com/playlist?list=PLoROMvodv4rMFqRtEuo6SGjY4XbRIVRd4) `Video` - `Inglés`
- CS336 LLM desde cero `clave` `#modelos-de-lenguaje`
  tokenizador, modelo y escala
  - [Stanford CS336: Language Modeling from Scratch (Spring 2026)](https://www.youtube.com/playlist?list=PLoROMvodv4rMqXOcazWaTUHhq-yembLCV) `Video` - `Inglés`
  - [karpathy/nanoGPT](https://github.com/karpathy/nanoGPT) `Repo` - `Inglés`
- Datos y escalamiento `clave` `#modelos-de-lenguaje`
  controla filtrado y deduplicación y compara el efecto de tokens, parámetros y cómputo

## Sistemas de entrenamiento

- Entrenamiento distribuido `opcional`
  muchas GPUs a la vez
  - [The Ultra-Scale Playbook — Hugging Face](https://huggingface.co/spaces/nanotron/ultrascale-playbook) `Libro` - `Inglés`
- Perfilado y memoria `clave` `#evaluación-y-despliegue-de-modelos`
  mide cuellos de cómputo y memoria y registra el rendimiento de cada configuración
- Presupuesto experimental `clave` `#investigación`
  planifica semillas, corridas y comparaciones dentro de límites de tiempo y cómputo

## Post-entrenamiento

- Fine-tuning `clave` `#modelos-de-lenguaje`
  enseñar a seguir instrucciones
  - [Hugging Face — LLM Course](https://huggingface.co/learn/llm-course) `Curso` - `Inglés`
- RL y RLHF `clave`
  aprender de recompensas y preferencias
  - [Stanford CS234: Reinforcement Learning (Spring 2024, Emma Brunskill)](https://www.youtube.com/playlist?list=PLoROMvodv4rN4wG6Nk6sNpTEbuOSosZdX) `Video` - `Inglés`
  - [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155) `Paper` - `Inglés`
- Diseño de preferencias `opcional` `#modelos-de-lenguaje`
  define criterios de evaluación y comprueba la calidad y concordancia de las anotaciones

## Investigación

- Leer papers `clave` `#investigación`
  en tres pasadas
- Evaluar bien `clave` `#aplicaciones-de-ia`
  semillas, ablations y benchmarks
  - [lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) `Repo` - `Inglés`
- Hipótesis y ablaciones `clave` `#investigación`
  formula una hipótesis falsable y aísla el aporte de datos, componentes y parámetros
- Validez y límites `clave` `#investigación`
  separa errores de medición de diferencias reales y documenta supuestos y riesgos de sesgo

## Reproducibilidad

- Artefactos y trazabilidad `clave` `#investigación`
  publica código, configuraciones, dependencias, datos y licencias o instrucciones para obtenerlos
- Comparaciones y variabilidad `clave` `#evaluación-y-despliegue-de-modelos`
  repite con varias semillas y reporta dispersión, costo y casos donde falla la hipótesis
- Comunicación científica `clave` `#investigación`
  redacta métodos, resultados negativos y limitaciones en un informe con tablas replicables

## Proyecto

- Reproducción de una línea base `clave` `#investigación`
  Inicial. Replica una referencia pequeña, publica el protocolo, las semillas y una tabla comparada con el resultado original.
- Reproducir un paper `clave` `#investigación`
  Integrador. Reproduce un resultado central y realiza una ablación con varias semillas, código ejecutable y discusión de discrepancias.
  - [The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/) `Sitio` - `Inglés`
- Post-entrenar un modelo pequeño `opcional`
  Avanzado. Compara dos estrategias de ajuste con presupuesto fijo y publica evaluación, configuraciones y análisis de fallos.
  - [smol-course (post-entrenar modelos pequeños)](https://github.com/huggingface/smol-course) `Curso` - `Inglés`

## A postularse

- Entrevistas `opcional`
  teoría de ML y papers
  - [Machine Learning Interviews — Chip Huyen](https://huyenchip.com/ml-interviews-book/) `Libro` - `Inglés`
