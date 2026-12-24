<!-- Added 2026-12-24: our own run; numbers computed with a script, shown to 4 significant digits. -->

::: {#exm-kernels-regression .example name="Fitting a parabola with a kernel"}

*Problem:* inputs $x=(-1,0,1)$, outputs $y=(1,0,1)$, kernel $K(x,z)=(xz+1)^2$, whose features are $\phi(x)=(1,\sqrt2\,x,x^2)$. Run the kernelized updates $\boldsymbol\beta\gets\boldsymbol\beta+\alpha\,(\mathbf y-K\boldsymbol\beta)$ from $\boldsymbol\beta=\mathbf 0$.

*Solution:*

1. The kernel matrix is $K=\begin{bmatrix}4&1&0\\1&1&1\\0&1&4\end{bmatrix}$. Its eigenvalues are $0.4384$, $4$ and $4.562$, so the step size must be below $2/4.562=0.4384$. The largest row sum is $5$.

2. With $\alpha=0.3$ (the residual $\mathbf r$ is the one computed from the $\boldsymbol\beta$ of the same row):

| $t$ | $\beta_1$ | $\beta_2$ | $\beta_3$ | $r_1$ | $r_2$ | $r_3$ |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 0 | 1 |
| 1 | 0.3 | 0 | 0.3 | −0.2 | −0.6 | −0.2 |
| 2 | 0.24 | −0.18 | 0.24 | 0.22 | −0.3 | 0.22 |
| 3 | 0.306 | −0.27 | 0.306 | 0.046 | −0.342 | 0.046 |
| 4 | 0.3198 | −0.3726 | 0.3198 | 0.0934 | −0.267 | 0.0934 |

After $93$ steps $\max_i\lvert r_i\rvert<10^{-6}$, with $\boldsymbol\beta=(0.5,-1,0.5)$.

3. The fitted function is $\sum_i\beta_iK(x_i,x)=\tfrac12(1-x)^2-1+\tfrac12(1+x)^2=x^2$.

4. With $\alpha=0.45$, just above the limit, the largest residual is $1$, $0.9$, $1.045$, $0.9373$, $1.117$, $1.071$, $1.212$ for $t=0,\dots,6$: it grows without end. The safe choice $\alpha=1/5$ needs $143$ steps to reach $10^{-6}$.

:::
