# Investigación — Material adicional

- [Deep Learning Tuning Playbook — Google Research](https://github.com/google-research/tuning_playbook) `Sitio` - `Inglés`

  Explica cómo fijar líneas base, controlar hiperparámetros, gestionar presupuestos y diseñar comparaciones que permitan interpretar el resultado de cada cambio.

- [Improving Reproducibility in Machine Learning Research — Pineau y colaboradores](https://arxiv.org/abs/2003.12206) `Paper` - `Inglés`

  Describe criterios y desafíos de reproducibilidad. Vincula código, datos, diseño experimental y evidencia con la capacidad de repetir resultados publicados.

- [Lista de verificación para artículos — NeurIPS](https://neurips.cc/public/guides/PaperChecklist) `Sitio` - `Inglés`

  Guía para declarar supuestos, alcance, artefactos, licencias, incertidumbre y requisitos de cómputo de los experimentos.

- [Language Model Evaluation Harness — EleutherAI](https://github.com/EleutherAI/lm-evaluation-harness) `Repo` - `Inglés`

  Banco de pruebas reproducible para modelos de lenguaje. Registra configuración, tareas y resultados. Compara versiones con la misma plantilla y las mismas particiones.

- [Learning representations by back-propagating errors](https://doi.org/10.1038/323533a0) `Paper` - `Inglés`

  Artículo de 1986 sobre el cálculo de gradientes por propagación inversa y el aprendizaje de representaciones internas. Se acompaña con la copia pública y una implementación didáctica en la ruta.

  - [Retropropagación, copia de lectura de la Universidad de Toronto](https://www.nature.com/articles/323533a0) `Paper` - `Inglés`

    Copia pública del artículo clásico alojada en la página de Geoffrey Hinton.

- [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) `Paper` - `Inglés`

  Compara asignaciones de datos y parámetros a cómputo fijo y estima un reparto óptimo en el régimen experimental del estudio.

- [DeepSeek-R1](https://arxiv.org/abs/2501.12948) `Paper` - `Inglés`

  Presenta experimentos de refuerzo para razonamiento, compara fases de entrenamiento y describe la destilación a modelos más pequeños.

- [Understanding deep learning requires rethinking generalization](https://arxiv.org/abs/1611.03530) `Paper` - `Inglés`

  Compara el ajuste de redes a etiquetas reales y aleatorias, y discute qué pueden explicar las medidas de capacidad sobre la generalización.

- [RoFormer: Rotary Position Embedding](https://arxiv.org/abs/2104.09864) `Paper` - `Inglés`

  Deriva la codificación posicional rotatoria que incorpora distancias relativas en la atención.

- [GQA: Training Generalized Multi-Query Transformer Models](https://arxiv.org/abs/2305.13245) `Paper` - `Inglés`

  Agrupa cabezas para compartir claves y valores. Compara memoria, latencia y calidad con atención multicabeza y multiquery.

- [DeepSeek-V2](https://arxiv.org/abs/2405.04434) `Paper` - `Inglés`

  Presenta atención latente para comprimir claves y valores y una arquitectura de mezcla de expertos. Las mejoras reportadas corresponden a sus configuraciones experimentales.

- [Decoupled Weight Decay Regularization](https://arxiv.org/abs/1711.05101) `Paper` - `Inglés`

  Distingue la penalización L2 del decaimiento desacoplado en optimizadores adaptativos y evalúa la propuesta AdamW.

- [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361) `Paper` - `Inglés`

  Estima relaciones empíricas entre pérdida, tamaño de modelo, datos y cómputo, con supuestos para extrapolar curvas de escalamiento.

- [Direct Preference Optimization](https://arxiv.org/abs/2305.18290) `Paper` - `Inglés`

  Formula el ajuste con pares de preferencias mediante un objetivo directo derivado de la regularización respecto de un modelo de referencia.

- [Efficient Memory Management for LLM Serving with PagedAttention](https://arxiv.org/abs/2309.06180) `Paper` - `Inglés`

  Organiza la caché de claves y valores en bloques para reducir desperdicio de memoria durante el servicio y mide el rendimiento en escenarios concretos.

- [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685) `Paper` - `Inglés`

  Estudia la concordancia entre evaluación humana y un modelo juez en MT-Bench y Chatbot Arena, y caracteriza sesgos de orden, extensión y autopreferencia.
