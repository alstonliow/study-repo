<!-- Added 2026-12-24: a run of back substitution with all intermediate numbers; numbers are our own, computed with exact fractions in Python. -->

::: {#exm-triangular-systems-back-substitution .example name="Back substitution on three equations"}

*Problem:* Solve $R\mathbf x=\mathbf b$ by back substitution (@def-back-substitution) for
$$\begin{gathered}
R=\begin{bmatrix}2&-1&3\\0&4&2\\0&0&5\end{bmatrix},\\
\mathbf b=\begin{bmatrix}14\\2\\15\end{bmatrix}.
\end{gathered}$$

*Solution:* For $j=3,2,1$ start with $s=b_j$, subtract $r_{jk}x_k$ for the unknowns already found, and divide by $r_{jj}$.

| $j$ | $s=b_j-\sum_{k>j}r_{jk}x_k$ | $x_j=s/r_{jj}$ |
|---|---|---|
| 3 | 15 | 3 |
| 2 | 2−2·3=−4 | −1 |
| 1 | 14−(−1)(−1)−3·3=4 | 2 |

So $\mathbf x=(2,-1,3)$. Check the first equation: $2\cdot2-1\cdot(-1)+3\cdot3=14$.

:::
