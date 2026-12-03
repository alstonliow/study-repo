<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-6-q3" status="draft"}
(3a) $Var(R_w)=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2w_1w_2\rho\sigma_1\sigma_2\le(w_1\sigma_1+w_2\sigma_2)^2$, using $\rho\le1$ and $w_1w_2\ge0$. With $w_1,w_2\ge0$ summing to $1$, $w_1\sigma_1+w_2\sigma_2\le\max(\sigma_1,\sigma_2)$. Square.

(3b) With $\sigma_1=\sigma_2=\sigma$, $\rho=0$: $Var=\sigma^2(w_1^2+(1-w_1)^2)$, minimised at $w_1=\frac12$. So $w^*=(\frac12,\frac12)$ and $Var(R_{w^*})=\sigma^2/2$.

(3c) $Var=\sigma^2\big(w_1^2+w_2^2+2\rho w_1w_2\big)=\sigma^2\big(1-2(1-\rho)w_1w_2\big)$ using $(w_1+w_2)^2=1$. For $\rho<1$ this is minimised by maximising $w_1w_2$, at $w^*=(\frac12,\frac12)$; for $\rho=1$ every portfolio has variance $\sigma^2$. Then
$$Var(R_{w^*})=\sigma^2\,\frac{1+\rho}2 .$$
As a function of $\rho$ the graph is a straight line from $0$ at $\rho=-1$ (a riskless combination) to $\sigma^2$ at $\rho=1$ (no diversification), passing through $\sigma^2/2$ at $\rho=0$.
:::

::: {.solution for="prob-mit18s096finps-6-q4" status="draft"}
(4a) $Var(R_w)=\sum_{i,j}w_iw_j\rho_{i,j}\sigma_i\sigma_j\le\big(\sum_jw_j\sigma_j\big)^2\le\max_j\sigma_j^2$, since $\rho_{i,j}\le1$, $w_iw_j\ge0$, and a convex combination of the $\sigma_j$ is at most their maximum.

(4b) $Var(R_w)=\sigma^2\sum_jw_j^2$. By Cauchy–Schwarz, $1=(\sum_jw_j)^2\le m\sum_jw_j^2$, with equality iff all $w_j$ are equal. So $w^*=\frac1m\mathbf 1$, $Var(R_{w^*})=\sigma^2/m\to0$ as $m\to\infty$.

(4c) 1. $\Sigma=\sigma^2\big((1-\rho)I+\rho\mathbf 1\mathbf 1^{\mathsf T}\big)$, so $\Sigma\mathbf 1=\sigma^2(1+(m-1)\rho)\mathbf 1$. A covariance matrix is positive semidefinite, so this eigenvalue is $\ge0$: $\rho\ge-\frac1{m-1}$. (The other eigenvalues, $\sigma^2(1-\rho)$ on $\mathbf 1^\perp$, need $\rho\le1$.)

2. For $\sum_jw_j=1$: $Var(R_w)=\sigma^2\big((1-\rho)\sum_jw_j^2+\rho\big)$. As $1-\rho\ge0$, this is minimised by minimising $\sum_jw_j^2$, so again $w^*=\frac1m\mathbf 1$ (for $\rho=1$ all portfolios tie).

3. $Var(R_{w^*})=\sigma^2\Big(\rho+\frac{1-\rho}m\Big)=\sigma^2\,\frac{1+(m-1)\rho}m$. As a function of $\rho$ it is a straight line from $0$ at $\rho=-\frac1{m-1}$ to $\sigma^2$ at $\rho=1$.

4. As $m\to\infty$, $Var(R_{w^*})\to\rho\sigma^2$ (for $\rho\ge0$; negative $\rho$ is impossible in the limit by step 1).

5. In (b) diversification removes all risk; with a common correlation $\rho>0$ only the specific part $(1-\rho)\sigma^2/m$ disappears, and the common (systematic) part $\rho\sigma^2$ cannot be diversified away by adding assets.
:::

::: {.solution for="prob-mit18s096finps-6-q5" status="draft"}
We first solve without the no-short-sale constraint; in (a) and (b) the solution has positive weights, so it is also the constrained optimum.

(5a) Minimise $w_1^2\sigma_1^2+(1-w_1)^2\sigma_2^2$: the derivative vanishes at
$$w_1^*=\frac{\sigma_2^2}{\sigma_1^2+\sigma_2^2},\quad w_2^*=\frac{\sigma_1^2}{\sigma_1^2+\sigma_2^2},\qquad Var(R_{w^*})=\frac{\sigma_1^2\sigma_2^2}{\sigma_1^2+\sigma_2^2}=\Big(\frac1{\sigma_1^2}+\frac1{\sigma_2^2}\Big)^{-1}.$$

(5b) Lagrange: minimise $\sum_jw_j^2\sigma_j^2$ subject to $\sum_jw_j=1$; $2w_j\sigma_j^2=\lambda$ gives $w_j\propto\sigma_j^{-2}$:
$$w_j^*=\frac{\sigma_j^{-2}}{\sum_k\sigma_k^{-2}},\qquad Var(R_{w^*})=\frac1{\sum_k\sigma_k^{-2}}=\frac{\tilde\sigma^2}m,$$
where $\tilde\sigma^2$ is the harmonic mean of the variances. The objective is strictly convex, so this is the unique minimum.

(5c) Minimise $w^{\mathsf T}\Sigma w$ subject to $\mathbf 1^{\mathsf T}w=1$. The Lagrange condition $2\Sigma w=\lambda\mathbf 1$ gives $w\propto\Sigma^{-1}\mathbf 1$, so
$$w^*=\frac{\Sigma^{-1}\mathbf 1}{\mathbf 1^{\mathsf T}\Sigma^{-1}\mathbf 1},\qquad Var(R_{w^*})=\frac1{\mathbf 1^{\mathsf T}\Sigma^{-1}\mathbf 1}.$$
This is the global minimum-variance portfolio of @thm-markowitz-frontier. If some entry of $\Sigma^{-1}\mathbf 1$ is negative, the no-short-sale constraint binds and the constrained minimum must be found by quadratic programming (it is a convex problem, @prp-constrained-portfolio-convex); it then has some zero weights.
:::
