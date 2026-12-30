---
title: "Transformer LM Resource Accounting: Parameters, FLOPs and Memory"
sources: [cs336-2, cs336a-1]
requires: [ai/language-models/transformer-lm-components, ai/dl-training/momentum-and-adaptive-methods]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 2 (resource accounting: FLOPs of matrix multiplication, forward and backward cost, memory of parameters, gradients and optimizer state, model FLOPs utilization) and the Assignment 1 handout (transformer accounting problem), in our own wording; the per-layer formulas and every number below were recomputed by a short program. 2026-12-29: the counted model is our own, so that the exercises of the assignment stay open. -->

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

The first, third and fourth terms are $2T$ times the parameters of their matrices, as @prp-training-flops predicts. So $F\approx2T(N-Vd)+4LT^2d$: the $Vd$ parameters of the input embedding cost no FLOPs, and the attention term is the part that grows quadratically with the context length.

::: {#exm-gpt2-xl-accounting .example name="A small model, counted"}

Take $V=8000$, $T=512$, $L=6$, $d=384$ and $d_{\text{ff}}=\tfrac83d=1024$. The number of heads does not enter the counts.

1. *Parameters.* Each layer has $4\cdot384^2+3\cdot384\cdot1024+2\cdot384=1{,}770{,}240$ parameters. With the two matrices of size $8000\cdot384$ and the last RMSNorm this gives $N=16{,}765{,}824$. In float32 (4 bytes each) they take $67$ MB.

2. *One forward pass* costs $F=16.4$ gigaFLOPs:

    | products | gigaFLOPs | share |
    |---|---|---|
    | Q, K, V, O projections | $3.62$ | $22.1\%$ |
    | attention products | $2.42$ | $14.7\%$ |
    | SwiGLU | $7.25$ | $44.1\%$ |
    | output projection | $3.15$ | $19.1\%$ |

3. *The short formula* $2T(N-Vd)+4LT^2d$ gives $16.438$ gigaFLOPs, the exact sum is $16.433$. The difference is $2T$ times the $13\cdot384$ gains of the RMSNorms, which are in $N$ but not in a matrix product.

How the shares change with the size of the model and with the context length is the question of @prob-cs336a-1-q18.

:::

::: {#fig-transformer-resource-accounting-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0,-0.2) rectangle (2.21,0.2);
\draw[hl cell] (2.21,-0.2) rectangle (3.68,0.2);
\draw[cell frame] (3.68,-0.2) rectangle (8.09,0.2);
\draw[hl cell] (8.09,-0.2) rectangle (10.0,0.2);
\node[tick] at (1.1,-0.5) {$22\%$};
\node[tick] at (2.95,-0.5) {$15\%$};
\node[tick] at (5.9,-0.5) {$44\%$};
\node[tick] at (9.05,-0.5) {$19\%$};
\node[tick] at (1.1,0.55) {proj.};
\node[tick] at (2.95,0.55) {attention};
\node[tick] at (5.9,0.55) {SwiGLU};
\node[tick] at (9.05,0.55) {output};
\end{tikzpicture}
\end{center}
```

Shares of the forward FLOPs of the small model above

:::

::: {#prp-training-memory .proposition name="Memory of training with Adam"}

Training with AdamW (@def-adamw) in float32 stores, for each parameter, the parameter, its gradient and the two moment estimates of the optimizer: four numbers, $16$ bytes. For $N$ parameters this is $16N$ bytes, plus the activations kept for the backward pass, which grow with the batch size and the number of layers.

:::

For the small model above this is $16N=268$ MB before activations, four times the memory needed to load the model. An activation of shape $(B,T,d)$ that is kept for the backward pass takes another $4BTd$ bytes. Which ones are kept follows from what the backward step reads: a matrix product, for example, keeps its input. In a 16-bit format the kept activations take half as many bytes, which is one reason for mixed-precision training.
