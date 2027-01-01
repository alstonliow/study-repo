---
title: "FlashAttention: Attention Without the Score Matrix"
sources: [cs336a-2]
requires: [ai/llm-systems/gpu-memory-and-arithmetic-intensity]
status: draft
---

<!-- 2027-01-01: after Stanford CS336, Assignment 2 handout (tiled forward pass with running maximum, backward pass with recomputation, activation checkpointing), in our own wording; invariants, proofs, figure and numbers are our own. -->
<!-- TODO: add sources for Dao et al. 2022, Dao 2023 and Milakov and Gimelshein 2018; none is in raw/. -->

Attention (@def-self-attention) forms a score for every pair of a query and a key, and a softmax over each row. For $16{,}384$ tokens that is $16384^2$ scores, $1$ GiB in float32 for one head of one sequence. Can the output be computed without ever storing this matrix?

The idea: softmax needs the largest score and two sums, and all three can be updated as the keys arrive. So the keys can be read in small blocks, called *tiles* (@prp-tiling), and each block of scores thrown away.

Notation: $Q$ is $N_q\times d$, $K$ and $V$ are $N_k\times d$, $S=QK^{\top}/\sqrt d$, $A$ is the row-wise softmax of $S$, $O=AV$, and $L_i=\log\sum_je^{S_{ij}}$. Below, $q_i,k_j,v_j$ are rows.

## Softmax on a stream

For two scores, $1$ and then $3$: after the first, the maximum is $1$ and the sum of $e^{s-1}$ is $1$. The second raises the maximum to $3$. The old sum shrinks by $e^{1-3}$ and the new term $e^{0}=1$ is added.

::: {#def-online-softmax-state .definition name="State of the online softmax"}

Let $J_t$ be the keys in the first $t$ key tiles. For query $i$ the *state* after $t$ tiles is
$$\begin{aligned}
m_t&=\max_{j\in J_t}S_{ij},\\
l_t&=\sum_{j\in J_t}e^{S_{ij}-m_t},\\
o_t&=\sum_{j\in J_t}e^{S_{ij}-m_t}\,v_j.
\end{aligned}$$

:::

::: {#thm-online-softmax .theorem name="Online softmax"}

Start with $m_0=-\infty$, $l_0=0$, $o_0=0$. For tile $t$ set
$$\begin{aligned}
m_t&=\max\bigl(m_{t-1},\ \max_{j}S_{ij}\bigr),\\
c&=e^{m_{t-1}-m_t},\qquad p_j=e^{S_{ij}-m_t},\\
l_t&=c\,l_{t-1}+\sum_jp_j,\\
o_t&=c\,o_{t-1}+\sum_jp_jv_j,
\end{aligned}$$
where $j$ runs over the keys of tile $t$. This keeps the state of @def-online-softmax-state, and after the last tile $T$ it gives $O_i=o_T/l_T$ and $L_i=m_T+\log l_T$.

:::

::: {.proof}

1. At $t=0$ the sums are empty, and $c=0$ in the first update.

2. An old term satisfies $e^{S_{ij}-m_t}=e^{m_{t-1}-m_t}\,e^{S_{ij}-m_{t-1}}$. So $c\,l_{t-1}$ and $c\,o_{t-1}$ are the sums over $J_{t-1}$ at the new maximum.

3. Adding the terms of tile $t$ gives the sums over $J_t$.

4. In $o_T/l_T$ the common factor $e^{-m_T}$ cancels, which leaves $\sum_je^{S_{ij}}v_j/\sum_je^{S_{ij}}=O_i$.

5. $\log\sum_je^{S_{ij}}=m_T+\log\sum_je^{S_{ij}-m_T}$.

:::

No exponent is positive, so nothing overflows. With a causal mask, masked scores are set to $-\infty$ (or a very negative constant). The first key tile holds key $1$, which no query masks, so $m_1$ is finite.

## The tiled forward pass

```{=latex}
\begin{algorithm}
\caption{Tiled attention, forward}
\begin{algorithmic}
\INPUT $Q,K,V$; tile sizes $B_q,B_k$; flag \textit{causal}
\OUTPUT $O$, $L$
\FOR{each query tile $I$}
    \STATE $m\gets-\infty$; $l\gets0$; $O_I\gets0$
    \FOR{each key tile $J$, in order}
        \STATE $S\gets Q_IK_J^{\top}/\sqrt d$
        \STATE if \textit{causal}, mask $S$
        \STATE $m'\gets\max(m,\text{rowmax}\,S)$
        \STATE $P\gets\exp(S-m')$; $c\gets\exp(m-m')$
        \STATE $l\gets c\,l+\text{rowsum}\,P$
        \STATE $O_I\gets c\,O_I+PV_J$; $m\gets m'$
    \ENDFOR
    \STATE $O_I\gets O_I/l$; $L_I\gets m+\log l$
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

$m,l,c$ are vectors with one entry per query of the tile, and they scale the rows of $O_I$.

::: {#fig-flash-attention-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.8cm,y=0.8cm]
\foreach \i in {0,1,2,3}{ \foreach \j in {0,1,2,3}{
  \draw[cell frame] (\j,-\i) rectangle (\j+1,-\i-1); }}
\node[lab] at (0.5,-1.5) {done};
\draw[hl cell] (1,-1) rectangle (2,-2);
\node[lab] at (1.5,-1.5) {$S$};
\draw[map] (0.2,0.35) -- (3.8,0.35);
\node[lab] at (2,0.75) {key tiles};
\node[lab, anchor=east] at (-0.2,-1.5) {query tile $I$};
\end{tikzpicture}
\end{center}
```

The score matrix cut into tiles. Query tile $I$ walks along its row; only the current tile $S$ exists in memory, here the second, the first being already folded into $m,l,O_I$.

:::

::: {#prp-tiled-attention-memory .proposition name="What tiling costs"}

The tiled pass stores no array of size $N_q\times N_k$. Besides the input tiles, a query tile needs $B_q\times B_k$ numbers for its scores and $B_q(d+2)$ for $O_I,l,m$. For the backward pass it keeps $Q,K,V,O,L$. Its matrix products cost the same as before: $2N_qN_kd$ FLOPs for $S$ and $2N_qN_kd$ for $PV$.

:::

::: {.proof}

1. Inside the loops only one tile of $S$ exists, and $P$ can overwrite it. The state is $O_I$, of size $B_q\times d$, and the two vectors $l,m$.

2. The tiles partition all pairs, so every entry of $S$ and every term of $PV$ is computed exactly once.

:::

## The tiled backward pass

Let $G_O=\partial L_{\text{train}}/\partial O$ come from the layer above, where $L_{\text{train}}$ is the training loss. The matrix $A$ was not stored, but $Q$, $K$ and $L$ give it back.

::: {#prp-tiled-attention-backward .proposition name="Backward by recomputation"}

Let $r_i=G_{O,i}\cdot O_i$ (row $i$ of each). Then, with $D=G_OV^{\top}$,
$$\begin{aligned}
A_{ij}&=e^{S_{ij}-L_i},\\
(G_S)_{ij}&=A_{ij}\,(D_{ij}-r_i),\\
G_V&=A^{\top}G_O,\\
G_Q&=G_SK/\sqrt d,\\
G_K&=G_S^{\top}Q/\sqrt d,
\end{aligned}$$
and all of it can be computed tile by tile.

:::

::: {.proof}

1. $e^{S_{ij}-L_i}=e^{S_{ij}}/\sum_ke^{S_{ik}}=A_{ij}$, with $A_{ij}=0$ for a masked pair.

2. The formulas for $G_V,G_S,G_Q,G_K$ are @prp-attention-backward, where $r_i=\sum_jA_{ij}D_{ij}$.

3. $\sum_jA_{ij}D_{ij}=\sum_kG_{O,ik}\sum_jA_{ij}V_{jk}=G_{O,i}\cdot O_i$. So $r$ needs only the saved $O$.

4. $G_V$ and $G_K$ are sums over query tiles, and $G_Q$ is a sum over key tiles, of products of tiles.

:::

The price is that $S$ is computed a second time.

```{=latex}
\begin{algorithm}
\caption{Tiled attention, backward}
\begin{algorithmic}
\INPUT $Q,K,V,O,L,G_O$; flag \textit{causal}
\OUTPUT $G_Q,G_K,G_V$
\STATE $r_i\gets G_{O,i}\cdot O_i$ for all $i$
\STATE $G_Q,G_K,G_V\gets0$
\FOR{each key tile $J$, each query tile $I$}
    \STATE $A\gets\exp(Q_IK_J^{\top}/\sqrt d-L_I)$
    \STATE if \textit{causal}, set masked $A_{ij}$ to $0$
    \STATE $G_S\gets A\odot(G_{O,I}V_J^{\top}-r_I)$
    \STATE $G_{V,J}\mathrel{+}=A^{\top}G_{O,I}$
    \STATE $G_{K,J}\mathrel{+}=G_S^{\top}Q_I/\sqrt d$
    \STATE $G_{Q,I}\mathrel{+}=G_SK_J/\sqrt d$
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

Both passes on four tokens with two tiles of keys, every number shown, are in @exm-flash-attention-two-tiles.

## Recompute instead of store

The same trade, computing twice to store less, works for whole layers.

::: {#def-activation-checkpointing .definition name="Activation checkpointing"}

Cut the layers into consecutive *segments*. In the forward pass keep only the input of each segment. In the backward pass take the segments from last to first: run the segment forward again, this time keeping its activations, go back through it, and discard them.

:::

::: {#prp-checkpoint-cost .proposition name="Cost of checkpointing"}

The extra work is at most one forward pass. The memory for activations is the saved segment inputs plus the activations of one segment at a time.

:::

::: {.proof}

1. Each segment is run again once, so the repeated work adds up to at most one forward pass.

2. The activations of a segment are made just before its backward pass and dropped right after it. So two segments never hold theirs at once.

:::
