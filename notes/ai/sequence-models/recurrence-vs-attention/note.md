---
title: "Recurrence versus Attention"
sources: [cs224n-6]
requires: [ai/sequence-models/recurrent-neural-networks, ai/sequence-models/attention-and-transformers]
aliases: [ai/natural-language-processing/recurrence-vs-attention]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N, Self-Attention and Transformers note (Winter 2023 draft, sections 1-2), in our own wording; the stacking proposition is our own formulation. -->

By 2017 a recurrent network was the default way to turn a sequence of word vectors into contextual representations. The CS224N note on self-attention names two structural reasons to leave it, both caused by the dependence of $\mathbf{h}_t$ on $\mathbf{h}_{t-1}$ (@def-vanilla-rnn).

::: {#prp-rnn-serial-operations .proposition name="Serial operations and interaction distance"}

For a sequence of length $n$:

1. A recurrent network cannot compute $\mathbf{h}_t$ before $\mathbf{h}_{t-1}$, so computing all states takes $n$ *serial* steps, however many processors are available.
2. The information of token $i$ reaches the state at position $j>i$ only through $j-i$ applications of the recurrence, so the number of nonlinear transformations between two tokens grows *linearly* with their distance.
3. In self-attention (@def-self-attention) all $n$ outputs are computed from the inputs by matrix products with $O(1)$ serial depth, and every position reads every other directly, so the interaction distance is $1$.

:::

::: {.proof}

1. Unrolling $\mathbf{h}_2=\sigma(W\mathbf{h}_1+U\mathbf{x}_2)=\sigma(W\sigma(W\mathbf{h}_0+U\mathbf{x}_1)+U\mathbf{x}_2)$ shows that each $\mathbf{h}_t$ is a composition of $t$ steps, and step $t$ needs the output of step $t-1$.

2. The same composition shows that $\mathbf{x}_i$ enters at step $i$ and passes through the steps $i+1,\dots,j$ before it reaches $\mathbf{h}_j$.

3. Attention computes $QK^\top$, a softmax and a product with $V$, all matrix operations over the whole sequence at once. The weight $a_{ji}$ connects $j$ to $i$ in one operation.

:::

::: {#fig-recurrence-vs-attention-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \w [count=\i from 1] in {Zuko,made,his,uncle,tea} {\node[box] (r\i) at (\i*1.5,0) {\w};}
\foreach \i/\j in {1/2,2/3,3/4,4/5} {\draw[map] (r\i) -- (r\j);}
\node[lab] at (4.5,0.75) {RNN: Zuko$\to$tea takes $4$ steps in sequence};
\foreach \w [count=\i from 1] in {Zuko,made,his,uncle,tea} {\node[box] (a\i) at (\i*1.5,-2) {\w};}
\draw[hl, ->] (a1.south) to[bend right=40] (a5.south);
\node[lab] at (4.5,-3.3) {attention: one step, all pairs in parallel};
\end{tikzpicture}
\end{center}
```

Interaction distance in a recurrent network and in self-attention

:::

The price of attention is a score matrix with $n^2$ entries per layer and head, against $O(n)$ memory of an RNN state sequence.

A second observation explains why attention is followed by a feed-forward layer.

::: {#prp-stacked-attention .proposition name="Stacked attention without nonlinearity"}

Let layer $\ell\in\{1,2\}$ map $x_1,\dots,x_n$ to $y^{(\ell)}_i=\sum_ja^{(\ell)}_{ij}V_\ell x_j$ with row-stochastic weights $A_\ell=(a^{(\ell)}_{ij})$. Then the two layers together give
$$
y^{(2)}_i=\sum_{k}b_{ik}\,V_2V_1x_k,\qquad B=A_2A_1,
$$
and $B$ is again row-stochastic: the output is a weighted average of a *single linear map* of the inputs, the form of one layer.

:::

::: {.proof}

1. Substituting $y^{(1)}_j=\sum_ka^{(1)}_{jk}V_1x_k$ gives $y^{(2)}_i=\sum_ja^{(2)}_{ij}V_2\sum_ka^{(1)}_{jk}V_1x_k$.

2. Exchanging the finite sums, $y^{(2)}_i=\sum_k\bigl(\sum_ja^{(2)}_{ij}a^{(1)}_{jk}\bigr)V_2V_1x_k$, and the inner sum is $(A_2A_1)_{ik}$.

3. A product of row-stochastic matrices has nonnegative entries and row sums $1$, since $\sum_kb_{ik}=\sum_ja^{(2)}_{ij}\sum_ka^{(1)}_{jk}=\sum_ja^{(2)}_{ij}=1$.

:::

Without elementwise nonlinearities between them, the value path of attention layers is therefore only linear, as for stacked linear layers (@prp-linear-network-collapse). The weights themselves still depend on the data through the softmax, so stacking is not useless, but the transformer block (@def-transformer-block) adds a position-wise feed-forward network $W_2\operatorname{ReLU}(W_1\mathbf{h}+\mathbf{b}_1)+\mathbf{b}_2$ after attention to supply the nonlinearity; its hidden width is usually several times the model width, because this is a cheap place to put parameters and computation on parallel hardware.
