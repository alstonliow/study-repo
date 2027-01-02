<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs229hw-1-q1" status="draft"}
**(a)**

1. By the chain rule,
$$\frac{\partial J}{\partial\theta_j}=\sum_{i=1}^{m}\big(\theta^Tx^{(i)}-y^{(i)}\big)\,x^{(i)}_j .$$

2. Differentiating again, only $\theta^Tx^{(i)}$ depends on $\theta$:
$$H_{jk}=\frac{\partial^2J}{\partial\theta_j\,\partial\theta_k}=\sum_{i=1}^{m}x^{(i)}_j\,x^{(i)}_k .$$

3. With $X$ the design matrix whose rows are $x^{(i)T}$, this is $H=X^TX$. It does not depend on $\theta$.

**(b)**

1. Step 1 of (a) in matrix form is $\nabla J(\theta)=X^T(X\theta-\vec y)=X^TX\theta-X^T\vec y$.

2. Assume that the columns of $X$ are independent. Then $X^TX$ is invertible, and positive definite, since $v^TX^TXv=\lVert Xv\rVert^2>0$ for $v\ne0$.

3. Newton's method moves by the Newton step (@def-newton-step) with full length. From any start $\theta^{(0)}$,
$$\begin{aligned}
\theta^{(1)}&=\theta^{(0)}-H^{-1}\nabla J(\theta^{(0)})\\
&=\theta^{(0)}-(X^TX)^{-1}\big(X^TX\theta^{(0)}-X^T\vec y\big)\\
&=(X^TX)^{-1}X^T\vec y .
\end{aligned}$$

4. $\nabla J(\theta^{(1)})=X^TX\theta^{(1)}-X^T\vec y=0$ and $J$ is convex, so $\theta^{(1)}=\theta^\star$ is the minimiser: one iteration is enough, wherever it starts. The reason is that $J$ is quadratic, so the second-order model that Newton's method minimises is $J$ itself.

5. The damped method of @def-damped-newton takes the same step: $J(\theta^{(1)})=J(\theta^{(0)})-\tfrac12\lambda^2$ with $\lambda$ the Newton decrement, which passes the backtracking test with $\alpha=0.25$ already at $t=1$.
:::
