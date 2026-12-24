<!-- Added 2026-12-25 (path stage 3): a run with numbers of our own, computed by a script. -->

::: {#exm-convolutional-layers-one-filter .example name="One filter, forward and backward" level="easy"}

*Problem:* One input channel, one filter, stride $S=2$, padding $P=1$, bias $b=1$ (@def-convolutional-layer), with

$$
\begin{aligned}
X&=\begin{pmatrix}1&2&0\\0&1&3\\2&0&1\end{pmatrix},\\
W&=\begin{pmatrix}1&0&-1\\0&2&0\\-1&0&1\end{pmatrix}.
\end{aligned}
$$

Compute $Y$. Then, with the gradient from above $G=\partial L/\partial Y=\begin{pmatrix}1&0\\-1&2\end{pmatrix}$, compute the gradients of $W$, $b$ and $X$.

*Solution:*

1. Pad $X$ with one ring of zeros, giving a $5\times5$ array. The output is $2\times2$; position $(i,j)$ reads the $3\times3$ window starting at row $2i$, column $2j$.

2. Each output is $b$ plus the sum of the window times $W$, entry by entry:

| position | rows of the window | $Y$ | $G$ |
|---|---|---|---|
| (0, 0) | 000, 012, 001 | 4 | 1 |
| (0, 1) | 000, 200, 130 | 0 | 0 |
| (1, 0) | 001, 020, 000 | 4 | −1 |
| (1, 1) | 130, 010, 000 | 4 | 2 |

3. $dW$ is the sum of the windows weighted by $G$, and $db$ is the sum of $G$:

$$
dW=\begin{pmatrix}2&6&-1\\0&1&2\\0&0&1\end{pmatrix},\qquad db=2.
$$

4. For the input, start with a $5\times5$ array of zeros and add $G_{i,j}W$ into the window of each position:

$$
d\tilde X=\begin{pmatrix}1&0&-1&0&0\\0&2&0&0&0\\-2&0&4&0&-2\\0&-2&0&4&0\\1&0&-3&0&2\end{pmatrix}.
$$

5. Removing the outer ring gives the gradient of $X$:

$$
dX=\begin{pmatrix}2&0&0\\0&4&0\\-2&0&4\end{pmatrix}.
$$

:::
