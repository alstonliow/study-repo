---
title: "Transformer LM Resource Accounting: Parameters, FLOPs and Memory"
sources: [cs336-2, cs336a-1]
requires: [ai/language-models/transformer-lm-components, ai/dl-training/momentum-and-adaptive-methods]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 2 (resource accounting: FLOPs of matrix multiplication, forward and backward cost, memory of parameters, gradients and optimizer state, model FLOPs utilization) and the Assignment 1 handout (transformer accounting problem, GPT-2 XL configuration), in our own wording; the per-layer formulas and every number below were recomputed by a short program. -->

Training a language model is limited by compute and memory, so one learns to count both before running anything. All counts are for the architecture of @def-transformer-block with the components of @def-rmsnorm, @def-swiglu and @def-rope, no biases.

::: {#def-flop .definition name="FLOP, FLOP/s and model FLOPs utilization"}

A *FLOP* is one floating-point addition or multiplication; *FLOPs* counts operations done. *FLOP/s* measures the speed of hardware. The *model FLOPs utilization* (MFU) of a run is
$$
\operatorname{MFU}=\frac{\text{actual FLOP/s}}{\text{promised peak FLOP/s}},
$$
ignoring communication and overhead; $\operatorname{MFU}\ge0.5$ is considered good. The peak depends on the hardware and the number format: an A100 promises $312$ teraFLOP/s in bfloat16.

:::

::: {#prp-matmul-flops .proposition name="Cost of a matrix product"}

Multiplying $A\in\mathbb R^{m\times n}$ by $B\in\mathbb R^{n\times p}$ takes $2mnp$ FLOPs. Elementwise operations on an $m\times n$ matrix take $O(mn)$ and are negligible next to a large matrix product.

:::

::: {.proof}

1. Each of the $mp$ entries $\sum_{j=1}^nA_{ij}B_{jk}$ needs $n$ multiplications and $n$ additions (up to one).

2. This gives $2n$ FLOPs per entry, $2mnp$ in all.

:::

::: {#prp-training-flops .proposition name="Forward and backward cost: 2, 4 and 6 per parameter and token"}

For a chain of matrix products $h_\ell=h_{\ell-1}W_\ell$ with $B$ rows (data points or tokens) and $P$ parameters in all, the forward pass costs $2BP$ FLOPs, the backward pass $4BP$, and one training step $6BP$. This holds to first order for a transformer, counting only its matrix products with parameters.

:::

::: {.proof}

1. Forward, a layer with $W_\ell\in\mathbb R^{a\times b}$ costs $2Bab$ by @prp-matmul-flops; summed over layers this is $2BP$.

2. Backward, for each layer two products are needed: the gradient of the weights, $\partial L/\partial W_\ell=h_{\ell-1}^{\mathsf T}\,\partial L/\partial h_\ell$, of shape $a\times b$ with inner dimension $B$, and the gradient of the input, $\partial L/\partial h_{\ell-1}=\partial L/\partial h_\ell\,W_\ell^{\mathsf T}$, of shape $B\times a$ with inner dimension $b$. Each costs $2Bab$.

3. The input gradient is not needed for the first layer, a negligible saving. Summed over layers the backward pass costs $4BP$, and forward plus backward $6BP$.

:::

::: {#prp-transformer-flops .proposition name="Forward FLOPs of a transformer language model"}

Let a model have $L$ layers, model dimension $d$, feed-forward width $d_{\text{ff}}$, vocabulary size $V$ and context length $T$ (one sequence of $T$ tokens). Its parameter count, with separate input embedding and output projection, is
$$
N=2Vd+d+L\bigl(4d^2+3d\,d_{\text{ff}}+2d\bigr),
$$
counting per layer the four attention projections $W_Q,W_K,W_V,W_O$ of $d\times d$, the three matrices of SwiGLU and two RMSNorm gains, and a final RMSNorm. The matrix products of one forward pass cost
$$
F=\underbrace{8LTd^2}_{\text{Q,K,V,O projections}}+\underbrace{4LT^2d}_{QK^{\mathsf T}\text{ and attention}\times V}+\underbrace{6LT\,d\,d_{\text{ff}}}_{\text{SwiGLU}}+\underbrace{2TdV}_{\text{output projection}}.
$$

:::

::: {.proof}

1. Each of the four projections multiplies a $T\times d$ matrix by $d\times d$: $2Td^2$ each, $8Td^2$ per layer.

2. Over all heads together, $QK^{\mathsf T}$ is a $T\times d$ times $d\times T$ product, $2T^2d$, and the attention weights times $V$ is a $T\times T$ times $T\times d$ product, again $2T^2d$: $4T^2d$ per layer.

3. SwiGLU has three products of $T\times d$ with $d\times d_{\text{ff}}$ (or the transpose): $6Td\,d_{\text{ff}}$ per layer.

4. The output projection is $T\times d$ times $d\times V$: $2TdV$. The embedding is a table lookup, with no FLOPs.

5. Summing over $L$ layers gives $F$. Normalizations, softmax and activations are elementwise and left out.

:::

The first and third terms are $2T$ times the layer parameters, so for moderate $T$ the forward cost is close to $2T$ times the parameter count, as @prp-training-flops predicts; the attention term $4LT^2d$ is the part that grows quadratically with the context length.

::: {#exm-gpt2-xl-accounting .example name="GPT-2 XL"}

Take $V=50{,}257$, $T=1024$, $L=48$, $d=1600$, $d_{\text{ff}}=4288$ (25 heads, which do not enter the counts). Each layer has $4\cdot1600^2+3\cdot1600\cdot4288+2\cdot1600=30{,}825{,}600$ parameters, so $N=1{,}640{,}452{,}800$, about $1.64$ billion. In float32 (4 bytes each) these take $6.56$ GB to load.

A forward pass costs $F=3.52$ teraFLOPs, of which the projections take $28.6\%$, the attention products $9.2\%$, SwiGLU $57.5\%$ and the output projection $4.7\%$. The feed-forward networks dominate.

Across the GPT-2 sizes, the share of the SwiGLU grows with $d$ and that of the attention products and the output projection shrinks: for $d=768$ (12 layers) the shares of projections, attention products, SwiGLU and output are $19.9\%,13.3\%,39.8\%,27.1\%$; for $d=1600$ they are $28.6\%,9.2\%,57.5\%,4.7\%$, because the $T^2d$ and $dV$ terms are linear in $d$ while the others are quadratic.

With the context raised to $T=16{,}384$ the forward pass costs $134$ teraFLOPs, $38$ times more; the attention products, quadratic in $T$, now take $61.7\%$ and SwiGLU $24.2\%$.

:::

::: {#fig-transformer-resource-accounting-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[lab, anchor=east] at (-0.2,0.0) {$d=768$};
\draw[cell frame] (0,-0.2) rectangle (1.99,0.2);
\draw[hl cell] (1.99,-0.2) rectangle (3.32,0.2);
\draw[cell frame] (3.32,-0.2) rectangle (7.3,0.2);
\draw[hl cell] (7.3,-0.2) rectangle (10.0,0.2);
\node[lab, anchor=east] at (-0.2,-0.8) {$d=1600$};
\draw[cell frame] (0,-1.0) rectangle (2.86,-0.6);
\draw[hl cell] (2.86,-1.0) rectangle (3.78,-0.6);
\draw[cell frame] (3.78,-1.0) rectangle (9.53,-0.6);
\draw[hl cell] (9.53,-1.0) rectangle (10.0,-0.6);
\node[tick] at (1.0,0.55) {proj.};
\node[tick] at (2.65,0.55) {attn};
\node[tick] at (5.3,0.55) {SwiGLU};
\node[tick] at (8.65,0.55) {output};
\end{tikzpicture}
\end{center}
```

Shares of the forward FLOPs ($T=1024$) of the four matrix-product groups for $d=768$ and $d=1600$ (GPT-2 small and XL widths), as segments of a bar of width $10$: from left, projections, attention products, SwiGLU, output projection; the feed-forward share grows with the model

:::

::: {#prp-training-memory .proposition name="Memory of training with Adam"}

Training with AdamW (@def-adamw) in float32 stores, for each parameter, the parameter, its gradient and the two moment estimates of the optimizer: four numbers, $16$ bytes. For $N$ parameters this is $16N$ bytes, plus the activations kept for the backward pass, which grow with the batch size and the number of layers.

:::

For GPT-2 XL this is $16\cdot1.64\times10^{9}=26.2$ GB before activations, four times the memory needed to load the model. The same count in bfloat16 for the parameters and gradients is smaller, which is one reason for mixed-precision training.
