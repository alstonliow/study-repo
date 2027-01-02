<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs229hw-2-q1" status="draft"}
**(a)** Let $X$ have rows $x^{(i)T}$ and let $\vec y$ collect the targets.

1. $J(\theta)=\frac12\lVert X\theta-\vec y\rVert^2+\frac\lambda2\lVert\theta\rVert^2$, with gradient
$$\nabla J(\theta)=X^T(X\theta-\vec y)+\lambda\theta .$$

2. $X^TX+\lambda I$ is positive definite, since $v^T(X^TX+\lambda I)v=\lVert Xv\rVert^2+\lambda\lVert v\rVert^2>0$ for $v\ne0$. So $J$ is strictly convex and the matrix is invertible.

3. Setting the gradient to zero,
$$\theta=(X^TX+\lambda I)^{-1}X^T\vec y .$$

**(b)**

1. Let $K_{ij}=\phi(x^{(i)})^T\phi(x^{(j)})=K(x^{(i)},x^{(j)})$, and put $\theta=\sum_i\alpha_i\phi(x^{(i)})$. Then $\theta^T\phi(x^{(i)})=(K\alpha)_i$ and $\lVert\theta\rVert^2=\alpha^TK\alpha$, so
$$J(\alpha)=\frac12\lVert K\alpha-\vec y\rVert^2+\frac\lambda2\,\alpha^TK\alpha .$$

2. $K$ is symmetric and positive semidefinite (@thm-kernel-psd), so $J$ is convex in $\alpha$, with
$$\nabla_\alpha J=K(K\alpha-\vec y)+\lambda K\alpha=K\big((K+\lambda I)\alpha-\vec y\big).$$

3. $K+\lambda I$ is positive definite, so $\alpha=(K+\lambda I)^{-1}\vec y$ exists and makes the gradient zero: it is a minimiser. (If $K$ is singular, other minimisers differ by vectors of its nullspace and give the same $\theta$.)

4. With $k\in\mathbb{R}^m$, $k_i=K(x^{(i)},x_{\rm new})$,
$$\theta^T\phi(x_{\rm new})=\sum_{i=1}^{m}\alpha_iK(x^{(i)},x_{\rm new})=\vec y^{\,T}(K+\lambda I)^{-1}k .$$

Only kernel values appear; $\phi$ is never computed.

For a finite-dimensional $\phi$ the identity of the hint gives the same result without the assumption on $\theta$: with $\Phi$ the matrix of rows $\phi(x^{(i)})^T$, part (a) and $B=\Phi^T$, $A=\Phi$ give $\theta=(\lambda I+\Phi^T\Phi)^{-1}\Phi^T\vec y=\Phi^T(\lambda I+\Phi\Phi^T)^{-1}\vec y$. The identity itself follows from $(\lambda I+BA)B=B(\lambda I+AB)$ by multiplying with the two inverses.
:::
