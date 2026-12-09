# Investigación — Material adicional

- [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155) `Paper` - `Inglés`

  Ouyang et al., 2022. **InstructGPT** y RLHF: un modelo de 1,3 B alineado se prefiere sobre GPT-3 de 175 B.

- [FlashAttention](https://arxiv.org/abs/2205.14135) `Paper` - `Inglés`

  Dao et al., 2022. Atención exacta calculada por bloques en la memoria rápida de la GPU. El cuello de botella era la memoria, no los FLOPs.

- [DeepSeek-R1](https://arxiv.org/abs/2501.12948) `Paper` - `Inglés`

  DeepSeek-AI, 2025. RL con recompensas verificables (GRPO) sobre el modelo base, y el razonamiento emerge.

- [Understanding deep learning requires rethinking generalization](https://arxiv.org/abs/1611.03530) `Paper` - `Inglés`

  Zhang, Bengio, Hardt, Recht y Vinyals, 2017. Una red memoriza etiquetas aleatorias al 100 %: la capacidad sobra, lo que importa es el sesgo.

- [RoFormer: Rotary Position Embedding](https://arxiv.org/abs/2104.09864) `Paper` - `Inglés`

  Su et al., 2021. **RoPE**: rotar en vez de sumar, para que la posición relativa salga del producto punto.

- [GQA: Training Generalized Multi-Query Transformer Models](https://arxiv.org/abs/2305.13245) `Paper` - `Inglés`

  Ainslie et al., 2023. Compartir claves y valores entre grupos de cabezas: menos KV cache con la misma calidad.

- [DeepSeek-V2](https://arxiv.org/abs/2405.04434) `Paper` - `Inglés`

  DeepSeek-AI, 2024. Multi-head Latent Attention comprime la cache en un vector latente, con 93 % menos memoria por token.

- [Decoupled Weight Decay Regularization](https://arxiv.org/abs/1711.05101) `Paper` - `Inglés`

  Loshchilov y Hutter, 2019. **AdamW**: el decaimiento de pesos va fuera del preacondicionador.

- [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361) `Paper` - `Inglés`

  Kaplan et al., 2020. La pérdida cae como ley de potencia en parámetros, datos y cómputo.

- [Direct Preference Optimization](https://arxiv.org/abs/2305.18290) `Paper` - `Inglés`

  Rafailov et al., 2023. **DPO**: RLHF sin modelo de recompensa ni RL, porque la recompensa óptima tiene forma cerrada.

- [Efficient Memory Management for LLM Serving with PagedAttention](https://arxiv.org/abs/2309.06180) `Paper` - `Inglés`

  Kwon et al., 2023. **vLLM**: la KV cache en páginas, como la memoria virtual, para servir de 2 a 4 veces más rápido.

- [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685) `Paper` - `Inglés`

  Zheng et al., 2023. Un LLM como juez coincide con humanos más del 80 % de las veces, y tiene sesgos medibles.

[Volver al README](../README.md#investigación)
