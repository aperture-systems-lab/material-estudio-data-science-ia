# AI Researcher
<!-- color: #c79bff -->
<!-- robot: lupa birrete | papers -->
<!-- recursos: seleccionados -->

Entrena modelos de IA y contrasta hipótesis con experimentos reproducibles.

> basado en vacantes de Research Scientist en LLMs y post-entrenamiento

## Matemáticas

- Álgebra lineal y cálculo `clave` `#matemáticas-y-estadística`
  Aplicar matrices, derivadas parciales y gradientes para formular y ajustar modelos.
  - ref: https://mml-book.github.io/
  - ref: https://www.deeplearningbook.org/contents/linear_algebra.html
  - ref: https://www.deeplearningbook.org/contents/numerical.html
  - ejercicio: deep-ml-1
  - ejercicio: deep-ml-6
  - ejercicio: deep-ml-9
  - ejercicio: deep-ml-25
  - ejercicio: deep-ml-28
- Probabilidad `clave`
  Usar verosimilitud, entropía y divergencia KL para comparar modelos probabilísticos.
  - ref: https://d2l.ai/chapter_preliminaries/probability.html
  - ref: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/36624c2682b346b07cab3da416b752a7_MIT18_650F16_Maximum_LE.pdf
  - ejercicio: deep-ml-336
  - ejercicio: deep-ml-79
- Inferencia y simulación `clave` `#matemáticas-y-estadística`
  cuantifica variabilidad, usa simulaciones para contrastar hipótesis y revisa supuestos de inferencia
  - ref: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/335fd85c0a2ecffc49c781502b3d9b95_MIT18_650F16_Parametric_Inf.pdf
  - ref: https://inferentialthinking.com/chapters/11/testing-hypotheses/index.html
  - ejercicio: mit-1805-intervalos-confianza

## Aprendizaje automático

- CS229 Machine Learning `clave` `#aprendizaje-automático`
  Derivar modelos supervisados y no supervisados a partir de objetivos de aprendizaje.
  - ref: https://cs229.stanford.edu/main_notes.pdf
  - ref: https://www.youtube.com/playlist?list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU
  - ref: https://stanford.edu/~shervine/teaching/cs-229/
  - ejercicio: deep-ml-14
  - ejercicio: deep-ml-104
  - ejercicio: deep-ml-17
- Referencias y selección de modelos `clave` `#evaluación-y-despliegue-de-modelos`
  define baselines comparables y separa selección, validación y prueba
  - ref: https://scikit-learn.org/stable/auto_examples/model_selection/plot_nested_cross_validation_iris.html
  - ref: https://github.com/google-research/tuning_playbook
  - ejercicio: deep-ml-1058
  - ejercicio: deep-ml-18

- Generalización y regularización `clave` `#aprendizaje-automático`
  relaciona complejidad, tamaño de muestra y regularización con el desempeño fuera de muestra
  - ref: https://cs229.stanford.edu/main_notes.pdf
  - ref: https://d2l.ai/chapter_linear-regression/weight-decay.html
  - ref: https://arxiv.org/abs/1611.03530
  - ejercicio: deep-ml-43
  - ejercicio: deep-ml-18
## Optimización

- Gradientes y diferenciación automática `clave` `#redes-neuronales`
  verifica derivadas, escalas de gradiente y propagación en modelos pequeños
  - ref: https://d2l.ai/chapter_multilayer-perceptrons/backprop.html
  - ref: https://github.com/karpathy/micrograd
  - ref: https://doi.org/10.1038/323533a0
  - ejercicio: deep-ml-15
  - ejercicio: deep-ml-25
  - ejercicio: deep-ml-26
- Optimizadores y estabilidad `clave` `#redes-neuronales`
  compara SGD y Adam, tasas de aprendizaje y estabilidad a través de semillas
  - ref: https://d2l.ai/chapter_optimization/sgd.html
  - ref: https://www.deeplearningbook.org/contents/optimization.html
  - ref: https://arxiv.org/abs/1711.05101
  - ejercicio: deep-ml-15
  - ejercicio: deep-ml-169
  - ejercicio: deep-ml-912
- Diagnóstico de entrenamiento `clave` `#redes-neuronales`
  interpreta curvas, gradientes, saturación y fallos numéricos antes de cambiar la arquitectura
  - ref: https://www.deeplearningbook.org/contents/numerical.html
  - ref: https://github.com/google-research/tuning_playbook
  - ref: https://deep-learning-alchemy.github.io/
  - ejercicio: deep-ml-2275

## Arquitecturas

- PyTorch `clave` `#redes-neuronales`
  Implementar bucles de entrenamiento y validación con PyTorch para controlar experimentos.
  - ref: https://www.learnpytorch.io/01_pytorch_workflow/
  - ref: https://github.com/eslopezag/estud-ia-labs
  - ejercicio: deep-ml-1220
  - ejercicio: deep-ml-912
  - ejercicio: deep-ml-25
  - ejercicio: deep-ml-26
- Zero to Hero `clave` `#modelos-de-lenguaje`
  Implementar retropropagación y modelos de lenguaje desde sus operaciones básicas.
  - ref: https://github.com/karpathy/nn-zero-to-hero
  - ref: https://github.com/karpathy/micrograd
  - ejercicio: deep-ml-24
  - ejercicio: deep-ml-26
  - ejercicio: deep-ml-2275
  - ejercicio: deep-ml-25
- Familias de arquitecturas `clave` `#redes-neuronales`
  compara redes convolucionales, recurrentes y atención según sus sesgos inductivos
  - ref: https://d2l.ai/chapter_convolutional-modern/resnet.html
  - ref: https://d2l.ai/chapter_recurrent-neural-networks/rnn.html
  - ref: https://d2l.ai/chapter_attention-mechanisms-and-transformers/transformer.html
  - ejercicio: deep-ml-1233
  - ejercicio: deep-ml-54
  - ejercicio: deep-ml-53
- Más cursos de Stanford `opcional`
  Analizar arquitecturas especializadas y sus supuestos para formular preguntas de investigación.
  - ref: https://cme295.stanford.edu/
  - ref: https://cs231n.stanford.edu/
  - ref: https://cs224r.stanford.edu/

## Modelos de lenguaje

- CS224N NLP `clave` `#procesamiento-de-lenguaje-natural`
  Modelar lenguaje con representaciones distribuidas y atención para predicción y análisis lingüístico.
  - ref: https://web.stanford.edu/class/cs224n/
  - ref: https://d2l.ai/chapter_attention-mechanisms-and-transformers/transformer.html
  - ref: https://nlp.seas.harvard.edu/annotated-transformer/
  - ref: https://arxiv.org/abs/1706.03762
  - ejercicio: deep-ml-60
  - ejercicio: deep-ml-53
  - ejercicio: deep-ml-107
  - ejercicio: deep-ml-54
- CS336 LLM desde cero `clave` `#modelos-de-lenguaje`
  Implementar tokenización, arquitectura y entrenamiento de un modelo autorregresivo desde cero.
  - ref: https://www.youtube.com/playlist?list=PLoROMvodv4rMqXOcazWaTUHhq-yembLCV
  - ref: https://github.com/stanford-cs336/assignment1-basics
  - ref: https://github.com/karpathy/nanoGPT
  - ejercicio: deep-ml-948
  - ejercicio: deep-ml-950
  - ejercicio: deep-ml-2275
  - ejercicio: deep-ml-107
  - ejercicio: deep-ml-53
- Datos y escalamiento `clave` `#modelos-de-lenguaje`
  controla filtrado y deduplicación y compara el efecto de tokens, parámetros y cómputo
  - ref: https://github.com/stanford-cs336/assignment3-scaling
  - ref: https://github.com/stanford-cs336/assignment4-data
  - ref: https://arxiv.org/abs/2203.15556
  - ref: https://arxiv.org/abs/2001.08361
  - ejercicio: deep-ml-775

## Sistemas de entrenamiento

- Perfilado y memoria `clave` `#evaluación-y-despliegue-de-modelos`
  mide cuellos de cómputo y memoria y registra el rendimiento de cada configuración
  - ref: https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html
  - ref: https://github.com/stanford-cs336/assignment2-systems
  - ref: https://arxiv.org/abs/2205.14135
  - ejercicio: deep-ml-2183
- Presupuesto experimental `clave` `#investigación`
  planifica semillas, corridas y comparaciones dentro de límites de tiempo y cómputo
  - ref: https://github.com/google-research/tuning_playbook
  - ref: https://github.com/stanford-cs336/assignment3-scaling

- Entrenamiento distribuido `opcional`
  Distribuir entrenamiento entre dispositivos y medir costos de comunicación y memoria.
  - ref: https://docs.pytorch.org/tutorials/intermediate/ddp_tutorial.html
  - ref: https://github.com/stanford-cs336/assignment2-systems
  - ref: https://huggingface.co/spaces/nanotron/ultrascale-playbook

## Post-entrenamiento

- Fine-tuning `clave` `#modelos-de-lenguaje`
  Ajustar modelos con supervisión o adaptadores y medir cambios frente a la línea base.
  - ref: https://huggingface.co/learn/llm-course/chapter3/3
  - ref: https://huggingface.co/docs/peft/en/quicktour
  - ref: https://github.com/huggingface/smol-course
  - ejercicio: deep-ml-1343
  - ejercicio: deep-ml-2183
- Diseño de preferencias `opcional` `#modelos-de-lenguaje`
  define criterios de evaluación y comprueba la calidad y concordancia de las anotaciones
  - ref: https://github.com/stanford-cs336/assignment5-alignment
  - ref: https://arxiv.org/abs/2305.18290

- RL y RLHF `clave`
  Optimizar políticas mediante recompensas y analizar su alineación con preferencias humanas.
  - ref: https://web.stanford.edu/class/cs234/
  - ref: https://cs224r.stanford.edu/
  - ref: https://github.com/stanford-cs336/assignment5-alignment
  - ref: https://arxiv.org/abs/2203.02155
## Investigación

- Leer papers `clave` `#investigación`
  Identificar hipótesis, evidencia y limitaciones para decidir qué resultados conviene reproducir.
  - ref: https://svr-sk818-web.cl.cam.ac.uk/keshav/papers/07/paper-reading.pdf
- Evaluar bien `clave` `#aplicaciones-de-ia`
  Medir desempeño y variabilidad con benchmarks comparables y controles experimentales.
  - ref: https://github.com/EleutherAI/lm-evaluation-harness
  - ref: https://github.com/google-research/tuning_playbook
  - ejercicio: deep-ml-1058
  - ejercicio: deep-ml-1359
  - ejercicio: deep-ml-18
- Hipótesis y ablaciones `clave` `#investigación`
  formula una hipótesis falsable y aísla el aporte de datos, componentes y parámetros
  - ref: https://github.com/google-research/tuning_playbook
  - ref: https://arxiv.org/abs/2003.12206
- Validez y límites `clave` `#investigación`
  separa errores de medición de diferencias reales y documenta supuestos y riesgos de sesgo
  - ref: https://arxiv.org/abs/2003.12206
  - ref: https://neurips.cc/public/guides/PaperChecklist

## Reproducibilidad

- Artefactos y trazabilidad `clave` `#investigación`
  publica código, configuraciones, dependencias, datos y licencias o instrucciones para obtenerlos
  - ref: https://neurips.cc/public/guides/PaperChecklist
  - ref: https://arxiv.org/abs/2003.12206
- Comparaciones y variabilidad `clave` `#evaluación-y-despliegue-de-modelos`
  repite con varias semillas y reporta dispersión, costo y casos donde falla la hipótesis
  - ref: https://cienciadedatos.net/documentos/pystats04-bootstrapping-python
  - ref: https://github.com/google-research/tuning_playbook
  - ref: https://arxiv.org/abs/2003.12206
- Comunicación científica `clave` `#investigación`
  redacta métodos, resultados negativos y limitaciones en un informe con tablas replicables
  - ref: https://neurips.cc/public/guides/PaperChecklist
  - ref: https://arxiv.org/abs/2003.12206

## Proyecto

- Reproducción de una línea base `clave` `#investigación`
  Replicar una línea base y publicar protocolo, semillas y comparación con el resultado original.
  - ref: https://github.com/google-research/tuning_playbook
  - ref: https://arxiv.org/abs/2003.12206
  - ref: https://islp.readthedocs.io/en/latest/labs/Ch05-resample-lab.html
- Reproducir un paper `clave` `#investigación`
  Reproducir un resultado con ablaciones, varias semillas, código ejecutable y análisis de discrepancias.
  - ref: https://nlp.seas.harvard.edu/annotated-transformer/
  - ref: https://arxiv.org/abs/1706.03762
  - ref: https://arxiv.org/abs/2003.12206
- Post-entrenar un modelo pequeño `opcional`
  Comparar dos ajustes con presupuesto fijo y publicar configuraciones, evaluación y análisis de fallos.
  - ref: https://github.com/huggingface/smol-course
  - ref: https://github.com/stanford-cs336/assignment5-alignment
  - ref: https://arxiv.org/abs/2305.18290

## A postularse

- Entrevistas `opcional`
  Defiende una hipótesis, tu aporte y la evidencia de un experimento de aprendizaje automático.
  - linkedin: AI Research Scientist LLM
  - ensayo: **Presentación.** En cinco minutos, presenta una hipótesis de investigación, tu aporte y una comparación con la línea base. Muestra una figura con variabilidad y explica qué conclusión permite.
  - ensayo: **Caso técnico.** Un ajuste mejora una prueba y empeora otra. Diseña una ablación que separe el efecto de los datos del método, con el mismo presupuesto y varias semillas.
  - ensayo: **Repregunta.** La diferencia desaparece al cambiar de semilla. Explica qué reportarías como resultado negativo y qué evidencia pedirías antes de sostener la mejora.
  - [Applied Scientist Interview Prep — Amazon](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/applied-scientist) `Sitio` - `Inglés`
  - ref: https://github.com/google-research/tuning_playbook
  - ref: https://huyenchip.com/ml-interviews-book/
