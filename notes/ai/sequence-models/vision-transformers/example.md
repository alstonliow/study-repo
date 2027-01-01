<!-- Added 2027-01-01: a run with numbers of our own, computed by a script. -->

::: {#exm-vision-transformers-forward .example name="A forward pass on a four-by-four image" level="easy"}

*Problem:* A grey image ($C=1$) with $H=W=4$ and patch size $P=2$ is

$$
\begin{pmatrix}1&2&0&1\\0&1&3&1\\2&0&1&1\\1&1&0&2\end{pmatrix}.
$$

The patch embedding (@def-patch-embedding) has $d=2$, bias $(0,1)$ and

$$
E=\begin{pmatrix}1&0&0&1\\0&1&-1&0\end{pmatrix}.
$$

Positions $p=0,\dots,3$ get the sinusoidal encoding $(\sin p,\cos p)$ (@def-sinusoidal-positional-encoding). To keep the numbers small, the network is one attention head with $W_Q=W_K=W_V=W_O=I$ and a residual connection, without layer norms and MLP. Then the tokens are averaged and a linear head with rows $(1,-1)$ and $(0,1)$, no bias, gives two class scores. The correct class is the first. Compute the probabilities and the loss.

*Solution:* Numbers are rounded to 4 significant digits only when written; the computation keeps all digits.

1. Cut the image into patches, row by row, and flatten each row by row.
2. Each token is $E\cdot\text{patch}+(0,1)$, and the input row is $X_p$ = token $+(\sin p,\cos p)$.

| $p$ | patch | token | $X_p$ |
|---|---|---|---|
| 0 | (1,2,0,1) | (2, 3) | (2, 4) |
| 1 | (0,1,3,1) | (1, −1) | (1.841, −0.4597) |
| 2 | (2,0,1,1) | (3, 0) | (3.909, −0.4161) |
| 3 | (1,1,0,2) | (3, 2) | (3.141, 1.01) |

3. The scores are $XX^{\mathsf T}/\sqrt2$ (here $d_k=2$). The matrix is symmetric.

| $p$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| 0 | 14.14 | 1.304 | 4.352 | 7.299 |
| 1 | 1.304 | 2.547 | 5.226 | 3.762 |
| 2 | 4.352 | 5.226 | 10.93 | 8.386 |
| 3 | 7.299 | 3.762 | 8.386 | 7.698 |

4. A softmax of each row gives the weights $A$.

| $p$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| 0 | 0.9989 | 0.000003 | 0.000056 | 0.001065 |
| 1 | 0.01501 | 0.05203 | 0.7577 | 0.1753 |
| 2 | 0.001284 | 0.003078 | 0.9231 | 0.07257 |
| 3 | 0.1823 | 0.005305 | 0.5406 | 0.2718 |

5. The attention output is $O=AX$, and the residual connection gives $Y=X+O$.

| $p$ | $O_p$ | $Y_p$ |
|---|---|---|
| 0 | (2.001, 3.997) | (4.001, 7.997) |
| 1 | (3.638, −0.1021) | (5.48, −0.5618) |
| 2 | (3.845, −0.3071) | (7.754, −0.7233) |
| 3 | (3.341, 0.7764) | (6.483, 1.786) |

6. Average pooling gives $\bar{\mathbf y}=(5.929,\,2.124)$.
7. The head gives the scores $(\bar y_1-\bar y_2,\ \bar y_2)=(3.805,\,2.124)$.
8. The softmax is $(0.843,\,0.157)$, and the loss is $-\log0.843=0.1708$.

:::
