::: {.problem #prob-mit18650f16-10-q3 origin="external" source="mit18650f16-10-q3"}
Covariance Matrices

1. Recall the definition of the covariance matrix of a $p$-dimensional random vector $X=(X_1,\dots,X_p)'$. What are its dimensions ?

2. Given a sample of $n$ random vectors $X^1,\dots,X^n$ of size $p$, recall the definition of the sample covariance matrix.

3. Prove that the covariance matrix of a random vector is positive semi-definite.

4. Prove that the sample covariance matrix of a sample of random vectors is positive semi-definite.

5. Let $X$ be a $p$-dimensional random vector and let $\Sigma$ be its covariance matrix. Let $A$ be a $q\times p$ matrix.

   a) What is the covariance matrix of the random vector $AX$ ? Prove your answer.

   b) If $q>p$, can the covariance matrix of $AX$ be invertible ? Why ?

   c) If $u\in\mathbb{R}^p$, what is the variance of $u'X$ ?

6. Let $X^1,\dots,X^n$ be $p$-dimensional random vectors and let $\hat\Sigma$ be the corresponding sample covariance matrix.

   a) Let $B$ be a $q\times p$ matrix. What is the sample covariance matrix of $BX^1,\dots,BX^n$ ? Prove your answer.

   b) If $u\in\mathbb{R}^p$, what is the sample covariance of $u'X^1,\dots,u'X^n$ ?

7. Let $X$ be a $d$-dimensional random vector with mean $\mu$ and covariance matrix $\Sigma$. Let $A\in\mathbb{R}^{k\times d}$. Prove that
$$E[X'A'AX]=\|A\mu\|_2^2+\operatorname{Tr}(A\Sigma A').$$
:::

::: {.problem #prob-mit18s096finps-7-q1 origin="external" source="mit18s096finps-7-q1"}
Consider a bivariate random variable:
$$X=\begin{pmatrix}X_1\\X_2\end{pmatrix}$$
with mean and covariance:
$$E[X]=\begin{pmatrix}\alpha_1\\\alpha_2\end{pmatrix},\ \text{and}\ Cov[X]=\Sigma=\begin{pmatrix}\Sigma_{1,1}&\Sigma_{1,2}\\\Sigma_{1,2}&\Sigma_{2,2}\end{pmatrix}=\begin{pmatrix}\sigma_1^2&\rho\sigma_1\sigma_2\\\rho\sigma_1\sigma_2&\sigma_2^2\end{pmatrix}$$
where $\sigma_1=\sqrt{\Sigma_{1,1}}$, $\sigma_2=\sqrt{\Sigma_{2,2}}$ and $\rho$ is the correlation between $X_1$ and $X_2$.

Conduct the Principal Components Analysis (PCA) of $X$:

1(a) Compute the eigenvalues $\Sigma$: $\lambda_1\ge\lambda_2\ge0$.

1(b) Compute the eigenvectors $\gamma_1,\gamma_2$:
$$\Sigma\gamma_i=\lambda_i\gamma_i,\ i=1,2\qquad\gamma_i'\gamma_i=1,\ i=1,2\qquad\gamma_1'\gamma_2=0,$$

1(c) Demonstrate that:
$$\Sigma=\sum_{i=1}^m\lambda_i\gamma_i\gamma_i'$$

1(d) Define the Principal Component Variables:
$$p_i=\gamma_i'(x-\alpha),\ i=1,2.$$
Prove that

- $E[p_i]=0$, $i=1,2$.
- $Var(p_i)=\lambda_i$, $i=1,2$.
- $Cov(p_1,p_2)=0$.

1(e) Are the eigenvectors in 1(b) unique? If so, explain why; if not, explain the relationship between different solutions.
:::

::: {.problem #prob-mit18s096finps-7-q2 origin="external" source="mit18s096finps-7-q2"}
Let $T:\mathbb R^2\to\mathbb R^2$ be an affine transformations of $X$ in 2-dimensional space that preserves distances between points. Then, for some orthogonal $(2\times2)$ matrix $\Phi$ with columns $\phi_1,\phi_2$ ($\Phi=[\phi_1:\phi_2]$, $\Phi^{-1}=\Phi^T$) and some 2-vector $\mu=(\mu_1,\mu_2)^T$,
$$T(X)=\Phi^T(X-\mu).$$
The transformation $T$ translates the origin to $\mu$ and rotates the coordinate axes by an angle specified by $\Phi$ (whose elements are cosines/sines of the new coordinate axes relative to the original ones).

2(a) Let $\phi_1$ be the orthonormal two-vector which maximizes $Var(\phi_1^TX)$

- Solve for $\phi_1$.
- Show that $Var(\phi_1^TX)=\lambda_1$ in problem 1(a).

2(b) Let $\phi_2$ be the orthonormal two-vector which minimizes $Var(\phi_2^TX)$

- Solve for $\phi_2$
- Show that $Var(\phi_2^TX)=\lambda_2$ in problem 1(a).

2(c) Provide an equivalent definition/specification of principal components analysis in terms of affine transformations of variables and their variances/expectations.
:::
