---
title: "Training a Language Model"
sources: [cs336a-1]
requires: [ai/language-models/transformer-lm-components, ai/dl-training/momentum-and-adaptive-methods, ai/sequence-models/recurrent-neural-networks, ai/language-models/decoding-by-sampling]
status: draft
---

<!-- Added 2026-12-29 (path stage 7) after Stanford CS336, Assignment 1 handout (Spring 2026: cross-entropy, learning rate schedule, gradient clipping, data loader, checkpoints, training loop), in our own wording. The proposition, the figure, the two tests before a long run and all numbers are our own; the paragraph on mixed precision states common practice (TODO: add a source). -->

The model and the optimizer are known (@sec-ai-language-models-transformer-lm-components, @def-adamw). What else does a program need that turns a long text into a trained model? Six parts: batches, a loss that does not overflow, a learning rate for every step, clipping, checkpoints, and the loop around them.

## Batches

All documents are tokenized and written one after another into one long array $x_0,\dots,x_{n-1}$ of token ids, with an end-of-document token between them.

::: {#def-lm-batch .definition name="Batch for a language model"}

For batch size $B$ and context length $T$, draw $B$ starts $j$ uniformly from $\{0,\dots,n-T-1\}$. Each start gives
$$\begin{aligned}
\text{the input}\quad&(x_j,\,x_{j+1},\dots,x_{j+T-1}),\\
\text{the targets}\quad&(x_{j+1},\,x_{j+2},\dots,x_{j+T}).
\end{aligned}$$
Inputs and targets are two arrays of shape $(B,T)$.

:::

::: {#fig-language-model-training-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.75cm,y=0.75cm]
\foreach \i in {0,...,9} { \draw[cell frame] (\i,0) rectangle (\i+1,1); \node[lab] at (\i+0.5,0.5) {$x_{\i}$}; }
\foreach \i in {3,...,6} { \draw[hl cell] (\i,0) rectangle (\i+1,1); \node[lab] at (\i+0.5,0.5) {$x_{\i}$}; }
\draw[decorate,decoration={brace,amplitude=4pt}] (4,1.15) -- (8,1.15) node[lab,midway,above=5pt] {targets};
\draw[decorate,decoration={brace,amplitude=4pt,mirror}] (3,-0.15) -- (7,-0.15) node[lab,midway,below=5pt] {input};
\end{tikzpicture}
\end{center}
```

One row of a batch with $T=4$ and start $j=3$. The target of every position is the next token.

:::

One row trains $T$ predictions at once: because of the causal mask, position $i$ of the output depends only on the first $i$ tokens of the row. A file that is larger than the memory is *memory-mapped*: the program indexes it like an array, and the system reads only the parts that are used. The file must be opened with the same integer type with which it was written.

## A loss that does not overflow

The loss is the mean of the cross entropy (@def-perplexity) over all $BT$ positions. Computing the softmax first fails: $e^{1000}$ is already infinite.

::: {#prp-stable-cross-entropy .proposition name="Cross entropy from logits"}

For logits $z\in\mathbb R^V$ with largest entry $M$ and target $y$,
$$-\log\frac{e^{z_y}}{\sum_ke^{z_k}}=\log\sum_{k}e^{z_k-M}-(z_y-M).$$
On the right no exponent is positive, and the logarithm is taken of a number between $1$ and $V$.

:::

::: {.proof}

1. Divide the numerator and the denominator by $e^M$: the fraction is $e^{z_y-M}/\sum_ke^{z_k-M}$. Taking $-\log$ gives the right side.

2. All $z_k-M\le0$, so every term of the sum is at most $1$, and the term of the largest logit is exactly $1$.

:::

For $z=(1000,1001,999)$ and the first token as target the sum is $e^{-1}+1+e^{-2}=1.503$, and the loss is $0.4076+1=1.408$.

## The learning rate of each step

At the start the moments of AdamW rest on few gradients, and large steps can ruin the model. So the rate first grows, then falls slowly.

::: {#def-warmup-cosine .definition name="Warm-up and cosine schedule"}

Given a largest and a smallest rate $\eta_{\max}\ge\eta_{\min}$ and steps $t_w<t_c$, step $t$ uses
$$\eta_t=\begin{cases}
\dfrac t{t_w}\,\eta_{\max}&t<t_w,\\[2ex]
\eta_{\min}+\dfrac{1+\cos\varphi_t}2(\eta_{\max}-\eta_{\min})&t_w\le t\le t_c,\\[2ex]
\eta_{\min}&t>t_c,
\end{cases}\qquad\varphi_t=\pi\,\frac{t-t_w}{t_c-t_w}.$$

:::

The angle runs from $0$ to $\pi$, so the rate falls from $\eta_{\max}$ to $\eta_{\min}$, slowly at both ends. Count the steps from $1$: at $t=0$ the rate is $0$.

## One training step

*Clipping* (@def-gradient-clipping) treats the gradients of *all* parameters as one long vector $\mathbf g$. If its norm is larger than the threshold $c$, every gradient is multiplied by the same number $c/(\lVert\mathbf g\rVert+10^{-6})$. Clipping each matrix by its own norm would change the direction of the step.

```{=latex}
\begin{algorithm}
\caption{Training a language model}
\begin{algorithmic}
\INPUT Token arrays for training and validation, a model
\STATE set all moments of AdamW to $0$
\FOR{$t=1,2,\dots$}
    \STATE draw a batch of inputs and targets
    \STATE compute the logits and the mean loss
    \STATE compute all gradients by backpropagation
    \STATE clip the gradients
    \STATE make one AdamW step with the rate $\eta_t$
    \STATE set the gradients to $0$
    \IF{$t$ is a multiple of the report interval}
        \STATE compute the loss on validation batches
        \STATE save a checkpoint
    \ENDIF
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

The validation loss is computed without gradients. Its exponential is the perplexity. @exm-language-model-training-steps does four steps with all numbers. To write text with the trained model, sample one token at a time from the logits of the last position, with a temperature (@def-temperature-sampling) and top-p (@def-top-k-top-p).

*Checkpoints.* To continue a stopped run, save the parameters, the moments $\mathbf m$ and $\mathbf v$ of the optimizer, and the step number $t$. Without the moments AdamW would start again with empty averages, and without $t$ both the bias correction and the schedule would be wrong. For exactly the same run the batches must be the same too, so save the state of the random number generator that draws them.

*Two tests before a long run.* An untrained model gives all tokens about the same probability, so the first loss must be close to $\ln V$, for example $8.99$ for $V=8000$. And on one fixed batch, repeated for some hundred steps, the loss must fall almost to $0$. If either fails, there is a mistake in the program.

## Mixed precision

Numbers with 16 bits need half the memory and are multiplied faster. Two formats are in use. The largest number of *float16* is $65504$, so $300^2$ is already too large. *bfloat16* has almost the range of float32, but fewer digits: after $1$ its next number is $1.0078$.

A weight near $1$ would therefore not change at all by an update of $0.001$. So the parameters and the moments stay in float32, and only the matrix products of the forward and backward pass run in bfloat16. Normalizations, softmax and loss are computed in float32 too, because they contain sums of many terms.
