::: {.problem #prob-cs229hw-4-q2 origin="external" source="cs229hw-4-q2"}
**Factor Analysis and PCA**

In this problem we look at the relationship between two unsupervised learning algorithms we discussed in class: Factor Analysis and Principle Component Analysis.

Consider the following joint distribution over $(x,z)$ where $z\in\mathbb{R}^k$ is a latent random variable
$$
\begin{aligned}
z&\sim\mathcal{N}(0,I)\\
x|z&\sim\mathcal{N}(Uz,\sigma^2I).
\end{aligned}
$$
where $U\in\mathbb{R}^{n\times k}$ is a model parameters and $\sigma^2$ is assumed to be a known constant. This model is often called Probabilistic PCA. Note that this is nearly identical to the factor analysis model except we assume that the variance of $x|z$ is a known scaled identity matrix rather than the diagonal parameter matrix, $\Phi$, and we do not add an additional $\mu$ term to the mean (though this last difference is just for simplicity of presentation). However, as we will see, it turns out that as $\sigma^2\to0$, this model is equivalent to PCA.

For simplicity, you can assume for the remainder of the problem that $k=1$, i.e., that $U$ is a column vector in $\mathbb{R}^n$.

(a) Use the rules for manipulating Gaussian distributions to determine the joint distribution over $(x,z)$ and the conditional distribution of $z|x$. [Hint: for later parts of this problem, it will help significantly if you simplify your soluting for the conditional distribution using the identity we first mentioned in problem set #1: $(\lambda I+BA)^{-1}B=B(\lambda I+AB)^{-1}$.]

(b) Using these distributions, derive an EM algorithm for the model. Clearly state the E-step and the M-step of the algorithm.

(c) As $\sigma^2\to0$, show that if the EM algorithm convergences to a parameter vector $U^\star$ (and such convergence is guarenteed by the argument presented in class), then $U^\star$ must be an eigenvector of the sample covariance matrix $\Sigma=\frac1m\sum_{i=1}^{m}x^{(i)}x^{(i)T}$ — i.e., $U^\star$ must satisfy
$$
\lambda U^\star=\Sigma U^\star.
$$
[Hint: When $\sigma^2\to0$, $\Sigma_{z|x}\to0$, so the E step only needs to compute the means $\mu_{z|x}$ and not the variances. Let $w\in\mathbb{R}^m$ be a vector containing all these means, $w_i=\mu_{z^{(i)}|x^{(i)}}$, and show that the E step and M step can be expressed as
$$
w=\frac{XU}{U^TU},\quad U=\frac{X^Tw}{w^Tw}
$$
respectively. Finally, show that if $U$ doesn’t change after this update, it must satisfy the eigenvector equation shown above. ]
:::
