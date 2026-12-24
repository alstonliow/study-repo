---
title: "Self-Attention"
sources: [cs188-24, cs231n-13, cs231na-3]
requires: [ai/linear-models/softmax-regression, ai/linear-models/text-representation, ai/deep-learning/backpropagation]
status: draft
---


<!-- Split off 2026-12-25 (learning path, AI stage 5) from ai/sequence-models/attention-and-transformers, block ids unchanged. Definitions, toy example and permutation property from UC Berkeley CS188 (Fall 2025), Lecture 24, in our own wording (attention numbers computed with NumPy; the property and its proof are our addition); cross-attention from Stanford CS231n notes and Assignment 3; the variance proposition is our own. The backward pass, its proof and the pseudocode are our own wording, no course source, checked by finite differences. -->

The vector of the token "it" says little until it has taken in something from the earlier words it stands for. How can each position of a sequence collect information from the others, with weights that depend on what the sequence says? The idea of *attention*: every position takes a weighted average of vectors offered by all positions, and the weights come from comparing learnt projections of the inputs. It needs a vector for each token first.

::: {#def-word-embedding .definition name="Embedding"}

For a vocabulary of $V$ tokens, an *embedding* is a matrix $E\in\mathbb R^{V\times d}$ whose row $E_t$ is the vector of token $t$. Embedding a sequence $t_1,\dots,t_n$ gives the matrix $X\in\mathbb R^{n\times d}$ with rows $E_{t_1},\dots,E_{t_n}$; equivalently $X=OE$, where $O$ stacks the one-hot vectors (@def-one-hot) of the tokens. The entries of $E$ are parameters, learnt with the rest of the model.

:::

One-hot vectors make all tokens equally different. Learnt embeddings can place tokens used in similar contexts near each other, so that what is learnt about one carries over to the others.

::: {#def-self-attention .definition name="Self-attention"}

Given inputs $X\in\mathbb R^{n\times d}$ (one row per position) and weight matrices $W_Q,W_K\in\mathbb R^{d\times d_k}$, $W_V\in\mathbb R^{d\times d_v}$, form the *queries*, *keys* and *values* $Q=XW_Q$, $K=XW_K$, $V=XW_V$. *Self-attention* outputs
$$
\operatorname{Attention}(X)=\operatorname{softmax}\Bigl(\frac{QK^{\top}}{\sqrt{d_k}}\Bigr)V,
$$
where the softmax (@def-softmax) is applied to each row. Row $i$ of the output is a weighted average of the value vectors, with weights $a_{ij}\propto\exp(\mathbf q_i\cdot\mathbf k_j/\sqrt{d_k})$ summing to $1$ over $j$. With a *causal mask*, the scores with $j>i$ are set to $-\infty$ before the softmax, so position $i$ attends only to positions $1,\dots,i$.

:::

::: {#fig-attention-and-transformers-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (x) at (0,0) {$X$};
\node[box] (q) at (2,1) {$Q=XW_Q$};
\node[box] (k) at (2,0) {$K=XW_K$};
\node[box] (v) at (2,-1) {$V=XW_V$};
\node[hl box] (s) at (5.2,0.5) {$\operatorname{softmax}\bigl(QK^\top/\sqrt{d_k}\bigr)$};
\node[box] (o) at (8.4,0) {output};
\draw[map] (x) -- (q.west);
\draw[map] (x) -- (k.west);
\draw[map] (x) -- (v.west);
\draw[map] (q.east) -- (s);
\draw[map] (k.east) -- (s);
\draw[map] (s) -- (o);
\draw[map] (v.east) -- (o);
\end{tikzpicture}
\end{center}
```

Self-attention: queries and keys give the attention weights, row by row, and each output row is the weighted average of the values

:::

Each position asks a question (its *query*), every position offers a description of itself (its *key*), and the answer mixes the offered contents (*values*) in proportion to how well key matches query. Every position reaches every other in one step, and all rows are computed in parallel. The causal mask is what a model needs when it predicts the next token: position $i$ must not see the token it is to predict. A small case with identity weights:

::: {#exm-self-attention-toy .example name="Three positions"}

Take $d=d_k=d_v=2$, $W_Q=W_K=W_V=I$ and rows $\mathbf x_1=(1,0)$, $\mathbf x_2=(0,1)$, $\mathbf x_3=(1,1)$. The scores $\mathbf x_i\cdot\mathbf x_j/\sqrt2$ are $0.707$ for $(1,1)$, $(1,3)$, $(2,2)$, $(2,3)$, $1.414$ for $(3,3)$ and $0$ for $(1,2)$. Row-wise softmax gives the weights $(0.401,0.198,0.401)$ for position $1$, $(0.198,0.401,0.401)$ for position $2$ and $(0.248,0.248,0.503)$ for position $3$, so the outputs are $(0.802,0.599)$, $(0.599,0.802)$ and $(0.752,0.752)$. With a causal mask, position $1$ sees only itself (output $(1,0)$) and position $2$ has weights $(0.330,0.670)$ on positions $1,2$ (output $(0.330,0.670)$); position $3$ is unchanged.

:::

::: {#fig-attention-and-transformers-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm, y=1cm]
\node[lab] at (1.12,2.15) {unmasked};
\draw[hl cell] (0.000,1.100) rectangle (0.750,1.850);
\node[lab] at (0.375,1.475) {$0.40$};
\draw[cell frame] (0.750,1.100) rectangle (1.500,1.850);
\node[lab] at (1.125,1.475) {$0.20$};
\draw[hl cell] (1.500,1.100) rectangle (2.250,1.850);
\node[lab] at (1.875,1.475) {$0.40$};
\node[lab, anchor=east] at (-0.100,1.475) {$i=1$};
\draw[cell frame] (0.000,0.350) rectangle (0.750,1.100);
\node[lab] at (0.375,0.725) {$0.20$};
\draw[hl cell] (0.750,0.350) rectangle (1.500,1.100);
\node[lab] at (1.125,0.725) {$0.40$};
\draw[hl cell] (1.500,0.350) rectangle (2.250,1.100);
\node[lab] at (1.875,0.725) {$0.40$};
\node[lab, anchor=east] at (-0.100,0.725) {$i=2$};
\draw[cell frame] (0.000,-0.400) rectangle (0.750,0.350);
\node[lab] at (0.375,-0.025) {$0.25$};
\draw[cell frame] (0.750,-0.400) rectangle (1.500,0.350);
\node[lab] at (1.125,-0.025) {$0.25$};
\draw[hl cell] (1.500,-0.400) rectangle (2.250,0.350);
\node[lab] at (1.875,-0.025) {$0.50$};
\node[lab, anchor=east] at (-0.100,-0.025) {$i=3$};
\node[lab] at (4.53,2.15) {causal mask};
\draw[hl cell] (3.400,1.100) rectangle (4.150,1.850);
\node[lab] at (3.775,1.475) {$1.00$};
\draw[cell frame] (4.150,1.100) rectangle (4.900,1.850);
\draw[cell frame] (4.900,1.100) rectangle (5.650,1.850);
\draw[cell frame] (3.400,0.350) rectangle (4.150,1.100);
\node[lab] at (3.775,0.725) {$0.33$};
\draw[hl cell] (4.150,0.350) rectangle (4.900,1.100);
\node[lab] at (4.525,0.725) {$0.67$};
\draw[cell frame] (4.900,0.350) rectangle (5.650,1.100);
\draw[cell frame] (3.400,-0.400) rectangle (4.150,0.350);
\node[lab] at (3.775,-0.025) {$0.25$};
\draw[cell frame] (4.150,-0.400) rectangle (4.900,0.350);
\node[lab] at (4.525,-0.025) {$0.25$};
\draw[hl cell] (4.900,-0.400) rectangle (5.650,0.350);
\node[lab] at (5.275,-0.025) {$0.50$};
\end{tikzpicture}
\end{center}
```

Attention weights $a_{ij}$ in @exm-self-attention-toy, row $i$ attending to column $j$, the largest weight of each row highlighted. With the causal mask the weights above the diagonal are $0$.

:::

The division by $\sqrt{d_k}$ in the definition keeps the scores from growing with the key size:

::: {#prp-attention-score-variance .proposition name="Why scale by the square root of the key size" related="def-self-attention"}

Let $\mathbf q,\mathbf k\in\mathbb{R}^{d_k}$ have independent entries with mean $0$ and variance $1$. Then $\mathbf q\cdot\mathbf k$ has mean $0$ and variance $d_k$, so $\mathbf q\cdot\mathbf k/\sqrt{d_k}$ has variance $1$.

:::

::: {.proof}

1. Each term $q_ik_i$ has mean $\mathbb E[q_i]\,\mathbb E[k_i]=0$ and variance $\mathbb E[q_i^2]\,\mathbb E[k_i^2]=1$, by independence.
2. The $d_k$ terms are independent, so the variances add to $d_k$; dividing by $\sqrt{d_k}$ divides the variance by $d_k$.

:::

Without the scaling, scores of size about $\sqrt{d_k}$ make the softmax nearly one-hot, and its gradient nearly zero, once $d_k$ is in the hundreds.

What attention does not see is the order of the positions:

::: {#prp-attention-permutation .proposition name="Attention ignores order"}

Without a mask, self-attention is permutation-equivariant: if $P$ is a permutation matrix, $\operatorname{Attention}(PX)=P\operatorname{Attention}(X)$.

:::

::: {.proof}

1. Replacing $X$ by $PX$ replaces $Q,K,V$ by $PQ,PK,PV$.
2. The scores become $PQK^{\top}P^{\top}$: the same entries with rows and columns permuted in the same way.
3. Row-wise softmax commutes with permuting rows, and permuting the columns of each row permutes the weights together with the entries they multiply, so $\operatorname{softmax}(PSP^{\top})=P\operatorname{softmax}(S)P^{\top}$ for $S=QK^{\top}/\sqrt{d_k}$.
4. Hence the output is $P\operatorname{softmax}(S)P^{\top}PV=P\operatorname{softmax}(S)V$, since $P^{\top}P=I$.

:::

So without a mask attention treats a sentence as a bag of words, and the order has to be put into the inputs or into the scores (@sec-ai-sequence-models-position-representations).

## Backward pass

Training needs the gradient of a loss $L$ with respect to the weights and, because other layers sit below, to $X$. Attention receives $G_O=\partial L/\partial O$ from the layer above, where $O=AV$ is its output and $A$ the matrix of weights. Write $G_M=\partial L/\partial M$ for every matrix $M$.

::: {#prp-attention-backward .proposition name="Backward pass of self-attention" related="def-self-attention"}

Let $S=QK^{\top}/\sqrt{d_k}$, let $A$ be its row-wise softmax (with or without the causal mask) and $O=AV$. With $D=G_OV^{\top}$ and $r_i=\sum_jA_{ij}D_{ij}$,
$$
\begin{aligned}
G_V&=A^{\top}G_O,\\
(G_S)_{ij}&=A_{ij}\,(D_{ij}-r_i),\\
G_Q&=G_SK/\sqrt{d_k},\\
G_K&=G_S^{\top}Q/\sqrt{d_k},\\
G_{W_Q}&=X^{\top}G_Q,\qquad G_{W_K}=X^{\top}G_K,\\
G_{W_V}&=X^{\top}G_V,\\
G_X&=G_QW_Q^{\top}+G_KW_K^{\top}+G_VW_V^{\top}.
\end{aligned}
$$

:::

::: {.proof}

The idea is to go back through $O=AV$, the softmax and the three products, one at a time.

1. $O=AV$ is a matrix product, so by @prp-matrix-product-gradient, $G_V=A^{\top}G_O$ and $\partial L/\partial A=G_OV^{\top}=D$.

2. Row $i$ of $S$ changes only row $i$ of $A$. Differentiating $A_{ik}=e^{S_{ik}}/\sum_le^{S_{il}}$ gives $\partial A_{ik}/\partial S_{ij}=A_{ik}(\delta_{kj}-A_{ij})$, where $\delta_{kj}$ is $1$ if $k=j$ and $0$ otherwise.

3. Hence $(G_S)_{ij}=\sum_kD_{ik}A_{ik}(\delta_{kj}-A_{ij})=A_{ij}D_{ij}-A_{ij}r_i$. A masked score is a constant and has $A_{ij}=0$, so the formula gives $0$ there too.

4. $S$ is the product of $Q$ and $K^{\top}$, divided by $\sqrt{d_k}$. The same proposition gives $G_Q$, and the gradient $Q^{\top}G_S/\sqrt{d_k}$ for $K^{\top}$, whose transpose is $G_K$.

5. $Q=XW_Q$, $K=XW_K$ and $V=XW_V$ are products again. $X$ enters all three, so its three contributions add.

:::

Here $r_i$ is the dot product of row $i$ of $G_O$ with output $i$. So $D_{ij}-r_i$ compares value $j$ with the average that position $i$ took, measured along that gradient, and every row of $G_S$ sums to $0$. The causal mask changes only $A$: no formula changes, and value $j$ receives gradient only from the outputs $i\ge j$.

```{=latex}
\begin{algorithm}
\caption{Self-attention, forward}
\begin{algorithmic}
\INPUT $X$, $W_Q$, $W_K$, $W_V$, flag \textit{causal}
\OUTPUT $O$ and the values kept for backward
\STATE $Q\gets XW_Q$; $K\gets XW_K$; $V\gets XW_V$
\STATE $S\gets QK^{\top}/\sqrt{d_k}$
\IF{\textit{causal}}
    \STATE $S_{ij}\gets-\infty$ for all $j>i$
\ENDIF
\FOR{each row $i$}
    \STATE $e_j\gets\exp(S_{ij}-\max_lS_{il})$ for all $j$
    \STATE $A_{ij}\gets e_j/\sum_le_l$ for all $j$
\ENDFOR
\RETURN $O=AV$ and $Q,K,V,A$
\end{algorithmic}
\end{algorithm}
```

```{=latex}
\begin{algorithm}
\caption{Self-attention, backward}
\begin{algorithmic}
\INPUT $X$, the weights, $Q,K,V,A$, and $G_O$
\OUTPUT $G_{W_Q}$, $G_{W_K}$, $G_{W_V}$, $G_X$
\STATE $G_V\gets A^{\top}G_O$; $D\gets G_OV^{\top}$
\STATE $r_i\gets\sum_jA_{ij}D_{ij}$ for all $i$
\STATE $(G_S)_{ij}\gets A_{ij}(D_{ij}-r_i)$ for all $i,j$
\STATE $G_Q\gets G_SK/\sqrt{d_k}$; $G_K\gets G_S^{\top}Q/\sqrt{d_k}$
\STATE $G_{W_Q}\gets X^{\top}G_Q$; $G_{W_K}\gets X^{\top}G_K$
\STATE $G_{W_V}\gets X^{\top}G_V$
\STATE $G_X\gets G_QW_Q^{\top}+G_KW_K^{\top}+G_VW_V^{\top}$
\RETURN the four gradients
\end{algorithmic}
\end{algorithm}
```

Subtracting the row maximum leaves the softmax unchanged (@prp-softmax-shift) and avoids overflow. Both passes with all their matrices are worked out in @exm-self-attention-backward.

## Cross-attention

The attention of @sec-ai-sequence-models-encoder-decoder, where a decoder state looks at the encoder states, fits the same pattern with queries from one sequence and keys and values from another.

::: {#def-cross-attention .definition name="Cross-attention"}

*Cross-attention* takes its queries from one sequence $X\in\mathbb{R}^{n\times d}$ and its keys and values from another, $Z\in\mathbb{R}^{m\times d'}$: with $Q=XW_Q$, $K=ZW_K$, $V=ZW_V$, it outputs $\operatorname{softmax}(QK^{\mathsf T}/\sqrt{d_k})V\in\mathbb{R}^{n\times d_v}$. Each of the $n$ query positions mixes the $m$ value vectors of $Z$. Self-attention (@def-self-attention) is the case $Z=X$.

:::
