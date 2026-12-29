<!-- Added 2026-12-28: our own numbers, computed by a script (numpy, generator seed 0). -->

::: {#exm-ica-step .example name="One step by hand"}

*Problem:* do one step of ICA from $W=I$ with $\mathbf x=(1,0.5)^{\mathsf T}$ and $\alpha=0.1$.

*Solution:*

1. $W\mathbf x=(1,0.5)$, $g(1)\approx0.731$ and $g(0.5)\approx0.622$. So $\mathbf 1-2g(W\mathbf x)\approx(-0.462,-0.245)$.

2. The gradient is
$$
\begin{pmatrix}-0.462\\-0.245\end{pmatrix}\begin{pmatrix}1&0.5\end{pmatrix}+I=\begin{pmatrix}0.538&-0.231\\-0.245&0.878\end{pmatrix}.
$$

3. $W=I+0.1\cdot$ gradient $=\begin{pmatrix}1.054&-0.023\\-0.024&1.088\end{pmatrix}$.

:::

::: {#exm-ica-experiment .example name="Heavy and light tails"}

*Problem:* mix two independent sources with $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$, run ICA on $2000$ observations, and judge the result.

*Solution:*

1. *How to judge.* If $W$ unmixes, $W\mathbf x=WA\mathbf s$ is $\mathbf s$ up to order and scale. So $WA$ must have one large entry in every row and column. Divide each row by its largest entry.

2. *Sources with the density* $\frac12e^{-\lvert s\rvert}$ (heavy tails), after $20$ passes with $B=1$:
$$
WA\sim\begin{pmatrix}1&0.02\\0.01&1\end{pmatrix}.
$$
The sources are recovered. (The last digits depend on the random order.)

3. *Sources uniform on* $[-\sqrt3,\sqrt3]$ (light tails), after full convergence:
$$
WA\sim\begin{pmatrix}1&1.00\\-0.96&1\end{pmatrix}.
$$
Each output is an equal mixture of both sources. More steps do not help: the mean log-likelihood of this $W$ is $-2.903$, and the best multiple of the true $A^{-1}$ has only $-2.945$. Here the maximum of the likelihood is the wrong answer, because the model density does not fit.

:::
