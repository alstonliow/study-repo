<!-- Added 2026-12-25 (learning path, AI stage 5): a run with numbers of our own, computed by a script. -->

::: {#exm-encoder-decoder-attention .example name="One step of additive attention" level="easy"}

*Problem:* In @def-rnn-attention take three input positions, $m=1$ and $p=2$, previous state $s_{i-1}=0.5$, annotations $\mathbf{h}_1=(1,0)$, $\mathbf{h}_2=(0,1)$, $\mathbf{h}_3=(1,1)$, and

$$
W_a=\begin{pmatrix}1\\-1\end{pmatrix},\quad U_a=\begin{pmatrix}1&0\\0&2\end{pmatrix},\quad\mathbf{v}_a=\begin{pmatrix}2\\1\end{pmatrix}.
$$

Find the weights and the context vector.

*Solution:*

1. $W_as_{i-1}=(0.5,-0.5)$ is the same for every position. Add $U_a\mathbf{h}_j$, apply $\tanh$ to each entry, and take the product with $\mathbf{v}_a$.

| $j$ | $W_as_{i-1}+U_a\mathbf{h}_j$ | $\tanh$ | $e_{ij}$ | $e^{e_{ij}}$ | $\alpha_{ij}$ |
|---|---|---|---|---|---|
| 1 | $(1.5,-0.5)$ | $(0.9051,-0.4621)$ | $1.348$ | $3.850$ | $0.1528$ |
| 2 | $(0.5,1.5)$ | $(0.4621,0.9051)$ | $1.829$ | $6.230$ | $0.2473$ |
| 3 | $(1.5,1.5)$ | $(0.9051,0.9051)$ | $2.715$ | $15.11$ | $0.5999$ |

2. The sum of the fifth column is $25.19$; each $\alpha_{ij}$ is its entry divided by this sum.
3. The context is $\mathbf{c}_i=\sum_j\alpha_{ij}\mathbf{h}_j=(\alpha_{i1}+\alpha_{i3},\ \alpha_{i2}+\alpha_{i3})\approx(0.7527,0.8472)$. It leans towards $\mathbf{h}_3$, the position with the highest score.

:::
