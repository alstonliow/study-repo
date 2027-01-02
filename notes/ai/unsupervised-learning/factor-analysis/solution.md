<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs229hw-4-q2" status="draft"}
**(a)**

1. $z$ and $x=Uz+\varepsilon$, with $\varepsilon\sim\mathcal N(0,\sigma^2I)$ independent of $z$, are jointly Gaussian with mean $0$, and
$$\begin{bmatrix}z\\x\end{bmatrix}\sim\mathcal N\left(0,\begin{bmatrix}1&U^T\\U&UU^T+\sigma^2I\end{bmatrix}\right).$$

2. By the conditioning rule (@thm-jointly-gaussian-conditional), $z\mid x$ is Gaussian with mean $U^T(UU^T+\sigma^2I)^{-1}x$ and variance $1-U^T(UU^T+\sigma^2I)^{-1}U$.

3. The identity with $B=U^T$, $A=U$ reads $(\sigma^2+U^TU)^{-1}U^T=U^T(\sigma^2I+UU^T)^{-1}$. So
$$\mu_{z\mid x}=\frac{U^Tx}{U^TU+\sigma^2},\qquad\Sigma_{z\mid x}=1-\frac{U^TU}{U^TU+\sigma^2}=\frac{\sigma^2}{U^TU+\sigma^2}.$$

**(b)**

1. **E-step.** For each $i$ set $Q_i=\mathcal N(\mu_i,s^2)$ with
$$\mu_i=\frac{U^Tx^{(i)}}{U^TU+\sigma^2},\qquad s^2=\frac{\sigma^2}{U^TU+\sigma^2}.$$

2. **M-step.** Only $\log p(x^{(i)}\mid z^{(i)})$ depends on $U$, so maximise
$$-\frac{1}{2\sigma^2}\sum_i\mathbb E_{Q_i}\lVert x^{(i)}-Uz\rVert^2=-\frac{1}{2\sigma^2}\sum_i\Big(\lVert x^{(i)}\rVert^2-2\mu_iU^Tx^{(i)}+(\mu_i^2+s^2)\,U^TU\Big).$$

3. Setting the gradient with respect to $U$ to zero, $\sum_i\big(\mu_ix^{(i)}-(\mu_i^2+s^2)U\big)=0$, so
$$U=\frac{\sum_i\mu_ix^{(i)}}{\sum_i(\mu_i^2+s^2)} .$$

**(c)** Let $X$ have rows $x^{(i)T}$ and assume $U^\star\ne0$ and $w\ne0$.

1. As $\sigma^2\to0$ we get $s^2\to0$ and $\mu_i\to U^Tx^{(i)}/(U^TU)$, so the two steps become
$$w=\frac{XU}{U^TU},\qquad U=\frac{X^Tw}{w^Tw}.$$

2. At a fixed point $U^\star$ substitute the first into the second:
$$U^\star\,(w^Tw)=X^Tw=\frac{X^TXU^\star}{U^{\star T}U^\star}.$$

3. With $\Sigma=\frac1mX^TX$ this says
$$\Sigma U^\star=\lambda U^\star,\qquad\lambda=\frac{(w^Tw)(U^{\star T}U^\star)}{m}.$$
So $U^\star$ is an eigenvector of the sample covariance matrix: EM for probabilistic PCA finds a principal axis.
:::
