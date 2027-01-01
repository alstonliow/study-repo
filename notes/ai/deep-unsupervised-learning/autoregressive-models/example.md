<!-- Added 2027-01-01: own example, every number computed by script and the gradient checked by finite differences. -->

::: {#exm-autoregressive-models-nade .example name="One NADE step with three bits"}

*Problem:* Take a NADE (@def-nade) with $n=3$, $d=2$, $\mathbf c=\mathbf 0$, $b_i=0$, $\boldsymbol\alpha^{(i)}=(1,-1)$ for all $i$, and

$$
W=\begin{bmatrix}1&-1&0.5\\-1&1&0.5\end{bmatrix}.
$$

Compute the loss of $\mathbf x=(1,0,1)$ and its gradient, take one step with rate $0.1$, and draw a sample with the uniform numbers $u=(0.3,0.7,0.5)$.

*Solution:*

1. Forward pass. Here $p=\sigma(o)$ is the probability of a $1$, and the last column is $-\log p(x_i\mid\mathbf x_{<i})$ in nats.

| $i$ | $\mathbf a$ | $\mathbf h$ | $p$ | $x_i$ | $-\log$ |
|--|--|--|--|--|--|
| 1 | (0, 0) | (0.5, 0.5) | 0.5 | 1 | 0.6931 |
| 2 | (1, −1) | (0.7311, 0.2689) | 0.6135 | 0 | 0.9507 |
| 3 | (1, −1) | (0.7311, 0.2689) | 0.6135 | 1 | 0.4885 |

The loss is $L=2.132$.

2. Backward pass. Let $e_i=p_i-x_i$, the derivative of the $i$-th term in $o$. Then $\partial L/\partial b_i=e_i$, $\partial L/\partial\boldsymbol\alpha^{(i)}=e_i\mathbf h_i$, and the $i$-th term has the derivative $\boldsymbol\delta_i=e_i\,\boldsymbol\alpha^{(i)}\odot\mathbf h_i\odot(1-\mathbf h_i)$ in $\mathbf a_i$.

| $i$ | $e_i$ | $e_i\mathbf h_i$ | $\boldsymbol\delta_i$ |
|--|--|--|--|
| 1 | −0.5 | (−0.25, −0.25) | (−0.125, 0.125) |
| 2 | 0.6135 | (0.4485, 0.165) | (0.1206, −0.1206) |
| 3 | −0.3865 | (−0.2825, −0.1039) | (−0.076, 0.076) |

3. Every $\mathbf a_i$ contains $\mathbf c$, so $\partial L/\partial\mathbf c=\sum_i\boldsymbol\delta_i=(-0.0804,0.0804)$. Column $k$ of $W$ enters $\mathbf a_i$ for $i>k$, so $\partial L/\partial W_{\cdot,k}=x_k\sum_{i>k}\boldsymbol\delta_i$. Column $1$ gets $(0.0446,-0.0446)$. Column $2$ is zero because $x_2=0$, and column $3$ has no later $i$.

4. One gradient step with rate $0.1$ on all parameters lowers the loss of $\mathbf x$ from $2.132$ to $2.011$.

5. Sampling from the parameters before the step, with $x_i=1$ exactly when $u_i<p$:

| $i$ | $p$ | $u_i$ | $x_i$ |
|--|--|--|--|
| 1 | 0.5 | 0.3 | 1 |
| 2 | 0.6135 | 0.7 | 0 |
| 3 | 0.6135 | 0.5 | 1 |

6. Check: the probabilities $e^{-L(\mathbf x)}$ of the eight vectors in $\{0,1\}^3$ add up to $1$.

:::
