<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18650f16-10-q3" status="draft"}
1. $\Sigma=E[(X-\mu)(X-\mu)']$ with $\mu=E[X]$; it is $p\times p$, with entries $\operatorname{Cov}(X_j,X_k)$ (@def-covariance-matrix).

2. $\hat\Sigma=\frac1n\sum_{i=1}^n(X^i-\bar X)(X^i-\bar X)'$ with $\bar X=\frac1n\sum_iX^i$ (some texts divide by $n-1$; nothing below changes).

3. For $u\in\mathbb{R}^p$, $u'\Sigma u=E[(u'(X-\mu))^2]\ge0$; $\Sigma$ is symmetric by definition.

4. $u'\hat\Sigma u=\frac1n\sum_i\bigl(u'(X^i-\bar X)\bigr)^2\ge0$, and $\hat\Sigma$ is symmetric.

5. a) $E[AX]=A\mu$ and $(AX-A\mu)(AX-A\mu)'=A(X-\mu)(X-\mu)'A'$. Taking expectations, which commute with the fixed matrices $A$ and $A'$ by linearity, $\operatorname{Cov}(AX)=A\Sigma A'$.

   b) No. $\operatorname{rank}(A\Sigma A')\le\operatorname{rank}A\le p<q$, so the $q\times q$ matrix $A\Sigma A'$ is singular. (The vector $AX$ lies in the column space of $A$, of dimension at most $p$, so it is degenerate.)

   c) Take $A=u'$ ($q=1$): $\operatorname{Var}(u'X)=u'\Sigma u$.

6. a) The sample mean of the $BX^i$ is $B\bar X$, and $(BX^i-B\bar X)(BX^i-B\bar X)'=B(X^i-\bar X)(X^i-\bar X)'B'$; averaging gives $B\hat\Sigma B'$.

   b) $u'\hat\Sigma u$ (take $B=u'$), as in @prp-directional-variance.

7. Let $Z=AX$, with mean $A\mu$ and covariance $A\Sigma A'$ by 5(a). Then
$$E[X'A'AX]=E\|Z\|^2=\sum_{j=1}^kE[Z_j^2]=\sum_{j=1}^k\bigl(\operatorname{Var}(Z_j)+(E[Z_j])^2\bigr)=\operatorname{Tr}(A\Sigma A')+\|A\mu\|_2^2 .$$
:::

::: {.solution for="prob-mit18s096finps-7-q1" status="draft"}
(a) The characteristic polynomial is $\lambda^2-(\sigma_1^2+\sigma_2^2)\lambda+(1-\rho^2)\sigma_1^2\sigma_2^2$, so
$$\lambda_{1,2}=\frac{\sigma_1^2+\sigma_2^2\pm\sqrt{(\sigma_1^2-\sigma_2^2)^2+4\rho^2\sigma_1^2\sigma_2^2}}2 .$$
Both are $\ge0$ since their product $(1-\rho^2)\sigma_1^2\sigma_2^2$ and sum are $\ge0$.

(b) If $\rho\ne0$, the first row of $(\Sigma-\lambda_iI)\gamma=0$ gives $\gamma\propto(\rho\sigma_1\sigma_2,\ \lambda_i-\sigma_1^2)$, so
$$\gamma_i=\frac{(\rho\sigma_1\sigma_2,\ \lambda_i-\sigma_1^2)}{\sqrt{\rho^2\sigma_1^2\sigma_2^2+(\lambda_i-\sigma_1^2)^2}}.$$
They are orthogonal, as eigenvectors of a symmetric matrix for distinct eigenvalues (here $\lambda_1>\lambda_2$ because the discriminant is positive). If $\rho=0$, $\Sigma$ is diagonal and the $\gamma_i$ are the coordinate vectors, ordered by the larger variance.

(c) With $\Gamma=(\gamma_1\ \gamma_2)$ orthogonal and $\Lambda=\operatorname{diag}(\lambda_1,\lambda_2)$, $\Sigma\Gamma=\Gamma\Lambda$, so $\Sigma=\Gamma\Lambda\Gamma'=\sum_{i=1}^2\lambda_i\gamma_i\gamma_i'$ ($m=2$).

(d) $E[p_i]=\gamma_i'(E X-\alpha)=0$. $Var(p_i)=\gamma_i'\Sigma\gamma_i=\lambda_i\gamma_i'\gamma_i=\lambda_i$. $Cov(p_1,p_2)=\gamma_1'\Sigma\gamma_2=\lambda_2\gamma_1'\gamma_2=0$.

(e) Not unique. Each $\gamma_i$ can be replaced by $-\gamma_i$, which changes the sign of $p_i$ and nothing else. If $\lambda_1=\lambda_2$ (that is $\sigma_1=\sigma_2$ and $\rho=0$, $\Sigma=\sigma^2I$), every orthonormal pair is a solution: $\Gamma$ may be replaced by $\Gamma G$ for any orthogonal $G$. When $\lambda_1>\lambda_2$ these sign changes are the only freedom, since each eigenspace is a line.
:::

::: {.solution for="prob-mit18s096finps-7-q2" status="draft"}
(a) $Var(\phi^TX)=\phi^T\Sigma\phi$. Write $\phi=c_1\gamma_1+c_2\gamma_2$ with $c_1^2+c_2^2=1$ (the $\gamma_i$ of problem 1 form an orthonormal basis). Then $\phi^T\Sigma\phi=\lambda_1c_1^2+\lambda_2c_2^2\le\lambda_1$, with equality at $c_1=\pm1$ (only there if $\lambda_1>\lambda_2$). So $\phi_1=\pm\gamma_1$ and the maximum is $\lambda_1$.

(b) In the same way $\lambda_1c_1^2+\lambda_2c_2^2\ge\lambda_2$, with equality at $\phi_2=\pm\gamma_2$; the minimum is $\lambda_2$. It is orthogonal to $\phi_1$, so $\Phi=[\phi_1:\phi_2]$ is orthogonal.

(c) PCA is the distance-preserving affine change of coordinates $T(X)=\Phi^T(X-\mu)$ with $\mu=E[X]$ (so the new coordinates have mean $0$) and $\Phi$ chosen so that the new coordinates are uncorrelated, $Cov(T(X))=\Phi^T\Sigma\Phi$ diagonal, with variances in decreasing order. Equivalently, the first new coordinate has the largest variance among all unit-length projections, and each next one the largest variance among unit projections orthogonal to the previous ones.
:::
