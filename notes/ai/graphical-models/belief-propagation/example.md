<!-- Added 2026-12-25 (learning path, AI stage 4): a run with numbers of our own, computed by a script. -->

::: {#exm-belief-propagation-tree .example name="A tree with a branch" level="medium"}

*Problem:* The variables $x_1,\dots,x_5$ are bits on the tree with edges $1$–$2$, $2$–$3$, $2$–$4$, $4$–$5$. The unary tables, for the values $0,1$, are $\phi_1=(1,3)$, $\phi_2=(1,1)$, $\phi_3=(2,1)$, $\phi_4=(1,1)$, $\phi_5=(1,4)$. The pairwise tables, rows for the first index, are

$$
\begin{gathered}
\phi_{12}=\begin{pmatrix}2&1\\1&2\end{pmatrix},\ \phi_{23}=\begin{pmatrix}3&1\\1&2\end{pmatrix},\\
\phi_{24}=\begin{pmatrix}1&4\\2&1\end{pmatrix},\ \phi_{45}=\begin{pmatrix}3&1\\1&1\end{pmatrix}.
\end{gathered}
$$

With root $1$, compute all marginals by sum-product, then a maximiser by max-product.

*Solution:*

1. Towards the root, then back. Each row is one message as the pair of its values for $0,1$; the last column is the same message when no message is ever divided by its sum.

| message | divided by its sum | not divided |
|---|---|---|
| $5\to4$ | 0.5833, 0.4167 | 7, 5 |
| $4\to2$ | 0.5870, 0.4130 | 27, 19 |
| $3\to2$ | 0.6364, 0.3636 | 7, 4 |
| $2\to1$ | 0.5711, 0.4289 | 454, 341 |
| $1\to2$ | 0.4167, 0.5833 | 5, 7 |
| $2\to3$ | 0.5729, 0.4271 | 538, 401 |
| $2\to4$ | 0.3514, 0.6486 | 91, 168 |
| $4\to5$ | 0.6300, 0.3700 | 441, 259 |

2. The message $4\to2$ uses $\phi_{24}$ transposed, since $4$ is its second index.
3. Beliefs from the undivided messages; each sums to $Z=1477$.

| node | $b_i(0),b_i(1)$ | $p(x_i=1)$ |
|---|---|---|
| 1 | 454, 1023 | 0.6926 |
| 2 | 945, 532 | 0.3602 |
| 3 | 1076, 401 | 0.2715 |
| 4 | 637, 840 | 0.5687 |
| 5 | 441, 1036 | 0.7014 |

4. Max-product towards the root:

| message | values | back-pointer for receiver $0,1$ |
|---|---|---|
| $5\to4$ | 4, 4 | 1, 1 |
| $4\to2$ | 16, 8 | 1, 0 |
| $3\to2$ | 6, 2 | 0, 0 |
| $2\to1$ | 192, 96 | 0, 0 |

5. At the root $\phi_1\,m_{2\to1}=(192,288)$, so $x_1=1$ and $\max\tilde p=288$. Following the back-pointers outwards gives $x_2=0$, $x_3=0$, $x_4=1$, $x_5=1$.

:::
