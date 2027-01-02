---
title: "Position Representations"
sources: [cs224n-6, cs224na-3, cs188-24, cs231n-14]
requires: [ai/sequence-models/self-attention]
aliases: [ai/natural-language-processing/position-representations]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N, Self-Attention and Transformers note (Winter 2023 draft, section 2.2) and Assignment 3 part 2, in our own wording; the theorems on sinusoidal encodings, their proofs and the numeric check are our own. -->

<!-- Edited 2026-12-25 (learning path, AI stage 5): the sinusoidal encoding and its figure moved here from ai/sequence-models/attention-and-transformers (block ids unchanged; from CS188 Lecture 24 and CS231n notes); the slowest period corrected; ALiBi written with the scaling and mask of the self-attention definition. -->

Self-attention without a mask cannot tell "the oven cooked the bread" from "the bread cooked the oven": the output for a token is unchanged when the others are permuted (@prp-attention-permutation). Order must therefore enter through the inputs or through the attention scores. The oldest choice adds to each embedding a vector that depends only on the position, built from waves of different speeds.

::: {#def-sinusoidal-positional-encoding .definition name="Sinusoidal positional encoding"}

For position $p=0,1,\dots$ and even model width $d$, the *sinusoidal positional encoding* $\mathbf{e}_p\in\mathbb{R}^d$ has entries

$$
e_{p,2i}=\sin\bigl(p/10000^{2i/d}\bigr),\qquad e_{p,2i+1}=\cos\bigl(p/10000^{2i/d}\bigr),\qquad i=0,\dots,d/2-1,
$$

and is added to the embedding of the token at position $p$.

:::

::: {#fig-attention-and-transformers-5}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (6.6,0) node[lab, right] {position};
\draw[faint] (0,2.6) -- (6.3,2.6);
\draw[hl, domain=0:6.3, samples=120, smooth, variable=\x] plot ({\x}, {2.6+0.35*sin(deg(1.0*\x*2))});
\node[tick, left] at (0,2.6) {dim $0$};
\draw[faint] (0,1.6) -- (6.3,1.6);
\draw[emph, domain=0:6.3, samples=120, smooth, variable=\x] plot ({\x}, {1.6+0.35*sin(deg(0.45*\x*2))});
\node[tick, left] at (0,1.6) {dim $2$};
\draw[faint] (0,0.6) -- (6.3,0.6);
\draw[emph, domain=0:6.3, samples=120, smooth, variable=\x] plot ({\x}, {0.6+0.35*sin(deg(0.2*\x*2))});
\node[tick, left] at (0,0.6) {dim $4$};
\end{tikzpicture}
\end{center}
```

Sinusoidal positional encoding: each pair of dimensions is a sine and cosine of the position at its own frequency, from fast (top) to slow (bottom), so every position gets a distinct pattern

:::

Write $\omega_i=10000^{-2i/d}$, so that coordinates $2i$ and $2i+1$ of the encoding $\Phi(t)=\mathbf e_t$ of position $t$ are $\sin(\omega_it)$ and $\cos(\omega_it)$. Each pair is a point on a circle. The first pair turns once every $2\pi$ positions, the last once every $2\pi\cdot10000^{(d-2)/d}$ positions, approaching $2\pi\cdot10^4$ for large $d$. So moving by $k$ positions rotates every pair by a fixed angle:

::: {#thm-sinusoidal-shift .theorem name="Relative position is a rotation"}

For every offset $k$ and every frequency index $i$,
$$
\begin{pmatrix}\sin\omega_i(t+k)\\ \cos\omega_i(t+k)\end{pmatrix}
=\begin{pmatrix}\cos\omega_ik&\sin\omega_ik\\ -\sin\omega_ik&\cos\omega_ik\end{pmatrix}
\begin{pmatrix}\sin\omega_it\\ \cos\omega_it\end{pmatrix},
$$
so $\Phi(t+k)=R_k\Phi(t)$ for a block-diagonal rotation matrix $R_k$ that does not depend on $t$. Moreover
$$
\Phi(t)^\top\Phi(s)=\sum_{i=0}^{d/2-1}\cos\bigl(\omega_i(t-s)\bigr),
$$
which depends on the two positions only through $t-s$.

:::

::: {.proof}

1. By the addition formulas, $\sin(a+b)=\sin a\cos b+\cos a\sin b$ and $\cos(a+b)=\cos a\cos b-\sin a\sin b$. With $a=\omega_it$ and $b=\omega_ik$ these are the two rows of the matrix identity.

2. The pairs for different $i$ do not interact, so the matrices for all $i$ combine into a block-diagonal $R_k$.

3. For one pair, $\sin a\sin b+\cos a\cos b=\cos(a-b)$. Summing over the $d/2$ pairs gives the second formula.

:::

A linear layer can therefore learn to attend to "the token $k$ positions back" using only $R_k$, and the similarity of two encodings falls and oscillates with their distance rather than with their absolute positions. For $d=4$ the sum has two terms, $\cos(t-s)+\cos((t-s)/100)$, which equals $2$ at distance $0$ and $\cos1+\cos0.01\approx1.540$ at distance $1$.

::: {#prp-sinusoidal-distinct .proposition name="Different positions get different encodings"}

If $t\ne s$ are integers, then $\Phi(t)\ne\Phi(s)$.

:::

::: {.proof}

1. The first pair of coordinates is $(\sin t,\cos t)$ since $\omega_0=1$. If $\Phi(t)=\Phi(s)$ then $(\sin t,\cos t)=(\sin s,\cos s)$.

2. Two angles with the same sine and cosine differ by an integer multiple of $2\pi$, so $t-s=2\pi m$ for an integer $m$.

3. Since $\pi$ is irrational, a nonzero integer cannot equal $2\pi m$, so $m=0$ and $t=s$.

:::

::: {#fig-position-representations-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \y/\c in {0/{$\Phi(t)$},1.6/{$\Phi(t+k)$}} {\node[lab] at (-1.3,\y) {\c};}
\draw[faint] (0,0) circle (0.9);
\draw[faint] (0,1.6) circle (0.9);
\draw[emph, ->] (0,0) -- (0.78,0.45);
\draw[hl, ->] (0,1.6) -- (0.1,2.5);
\draw[map] (1.3,0.3) to[bend right=20] node[lab, right] {rotate by $\omega_ik$} (1.3,1.3);
\end{tikzpicture}
\end{center}
```

One frequency pair of the encoding is a point on a circle; shifting the position by $k$ rotates it by the angle $\omega_ik$

:::

Instead of fixing these vectors one can learn them.

::: {#def-learned-position-embedding .definition name="Learned position embeddings"}

Let $N$ be the longest sequence the model will see. A parameter matrix $P\in\mathbb{R}^{N\times d}$ is trained with the model, and the input at position $i$ is $\mathbf{x}_i=E_{t_i}+P_i$: row $t_i$ of the embedding matrix $E\in\mathbb{R}^{V\times d}$, where $t_i$ is the token at position $i$, plus row $i$ of $P$. Positions beyond $N$ have no embedding.

:::

A different idea changes the attention scores rather than the inputs.

::: {#def-alibi .definition name="Linear attention biases (ALiBi)"}

For a head with slope $m>0$, add the bias $-m\,\lvert i-j\rvert$ to the scaled score of query $i$ and key $j$ before the softmax:
$$
a_{i\cdot}=\operatorname{softmax}_j\Bigl(\frac{\mathbf{q}_i^\top\mathbf{k}_j}{\sqrt{d_k}}-m\lvert i-j\rvert\Bigr).
$$
The causal mask of @def-self-attention stays as it is: with it, $j$ runs over $1,\dots,i$ only. The CS224N note uses $m=1$; the method of Press et al. uses a different fixed slope for each head.

:::

::: {#prp-alibi-locality .proposition name="The bias prefers nearby tokens"}

If two keys $j,j'$ give the same content score $\mathbf{q}_i^\top\mathbf{k}_j=\mathbf{q}_i^\top\mathbf{k}_{j'}$, then $a_{ij}/a_{ij'}=e^{-m(\lvert i-j\rvert-\lvert i-j'\rvert)}$, so the nearer token gets the larger weight.

:::

::: {.proof}

1. The softmax weight is proportional to $\exp(\text{score})$, and the common normaliser cancels in the ratio.

2. The content scores cancel by assumption, leaving $\exp(-m\lvert i-j\rvert)/\exp(-m\lvert i-j'\rvert)$.

:::

The designs differ in cost and reach. Learned embeddings are flexible but fixed to length $N$; the sinusoidal encoding is defined for every position (though a model may not generalise to lengths it never saw); the bias adds no parameters to the input at all and builds a preference for locality into every head.
