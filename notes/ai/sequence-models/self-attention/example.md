<!-- Added 2026-12-25 (learning path, AI stage 5): a run with numbers of our own, computed by a script and checked by finite differences. -->

::: {#exm-self-attention-backward .example name="Forward and backward with a causal mask" level="medium"}

*Problem:* Self-attention (@def-self-attention) with a causal mask has $n=3$, $d=d_k=d_v=2$ and

$$
\begin{gathered}
X=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix},\quad
W_Q=\begin{pmatrix}1&0\\1&1\end{pmatrix},\\
W_K=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
W_V=\begin{pmatrix}1&2\\0&1\end{pmatrix}.
\end{gathered}
$$

The loss is $L=\sum_{ij}(G_O)_{ij}O_{ij}$ with rows $(1,0)$, $(0,1)$, $(1,-1)$ of $G_O$, so that $\partial L/\partial O=G_O$. Compute the output and all gradients of @prp-attention-backward.

*Solution:* numbers are rounded to 4 significant digits.

1. Projections, one row per position:

$$
\begin{gathered}
Q=\begin{pmatrix}1&0\\1&1\\2&1\end{pmatrix},\ 
K=\begin{pmatrix}0&1\\1&0\\1&1\end{pmatrix},\\
V=\begin{pmatrix}1&2\\0&1\\1&3\end{pmatrix}.
\end{gathered}
$$

2. Scores $S=QK^{\top}/\sqrt2$ with the mask, weights $A$ (row softmax) and output $O=AV$:

| $i$ | row of $S$ | row of $A$ | row of $O$ |
|---|---|---|---|
| 1 | 0, $-\infty$, $-\infty$ | 1, 0, 0 | 1, 2 |
| 2 | 0.7071, 0.7071, $-\infty$ | 0.5, 0.5, 0 | 0.5, 1.5 |
| 3 | 0.7071, 1.414, 2.121 | 0.1400, 0.2840, 0.5760 | 0.7160, 2.292 |

The loss is $L=0.9240$.

3. Back through $O=AV$, with $G_V=A^{\top}G_O$ and $D=G_OV^{\top}$:

$$
\begin{gathered}
G_V=\begin{pmatrix}1.140&0.3600\\0.2840&0.2160\\0.5760&-0.5760\end{pmatrix},\\
D=\begin{pmatrix}1&0&1\\2&1&3\\-1&-1&-2\end{pmatrix}.
\end{gathered}
$$

4. Back through the softmax: $r_i=\sum_jA_{ij}D_{ij}$, then $(G_S)_{ij}=A_{ij}(D_{ij}-r_i)$.

| $i$ | $r_i$ | row of $G_S$ |
|---|---|---|
| 1 | 1 | 0, 0, 0 |
| 2 | 1.5 | 0.25, $-0.25$, 0 |
| 3 | $-1.576$ | 0.08065, 0.1636, $-0.2442$ |

Position $1$ sees only itself, so its weight is $1$ whatever the score: no gradient.

5. Back through $S=QK^{\top}/\sqrt2$:

$$
\begin{gathered}
G_Q=\begin{pmatrix}0&0\\-0.1768&0.1768\\-0.05703&-0.1157\end{pmatrix},\\
G_K=\begin{pmatrix}0.2908&0.2338\\0.05455&-0.06111\\-0.3454&-0.1727\end{pmatrix}.
\end{gathered}
$$

6. Weights and inputs:

$$
\begin{gathered}
G_{W_Q}=\begin{pmatrix}-0.05703&-0.1157\\-0.2338&0.06111\end{pmatrix},\\
G_{W_K}=\begin{pmatrix}-0.05455&0.06111\\-0.2908&-0.2338\end{pmatrix},\\
G_{W_V}=\begin{pmatrix}1.716&-0.2160\\0.8600&-0.3600\end{pmatrix},\\
G_X=\begin{pmatrix}2.094&0.6508\\0.4781&0.2706\\-0.8057&-1.094\end{pmatrix}.
\end{gathered}
$$

:::
