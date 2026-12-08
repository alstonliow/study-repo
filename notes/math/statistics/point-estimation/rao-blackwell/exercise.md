::: {.problem #prob-camib-sts-1-q4 origin="external" source="camib-sts-1-q4"}
For some $n\ge2$ let $X_1,\dots,X_n\overset{\text{iid}}{\sim}\mathrm{Unif}(\theta,2\theta)$ for some $\theta>0$. Show that $\tilde\theta=2X_1/3$ is an unbiased estimator of $\theta$. Use the Rao–Blackwell theorem to find an unbiased estimator $\hat\theta$ which is a function of a minimal sufficient statistic and which satisfies $\mathrm{Var}(\hat\theta)<\mathrm{Var}(\tilde\theta)$ for all $\theta>0$.
:::

::: {.problem #prob-camib-sts-1-q12 origin="external" source="camib-sts-1-q12"}
(Harder) Let $\hat\theta$ be an unbiased estimator of $\theta\in\Theta=\mathbb R$ satisfying $E_\theta(\hat\theta^2)<\infty$ for all $\theta\in\Theta$. We say that $\hat\theta$ is a uniform minimum variance unbiased (UMVU) estimator if $\mathrm{Var}_\theta(\hat\theta)\le\mathrm{Var}_\theta(\tilde\theta)$ for all $\theta\in\Theta$ and any other unbiased estimator $\tilde\theta$. Prove that a necessary and sufficient condition for $\hat\theta$ to be a UMVU estimator is that $E_\theta(\hat\theta U)=0$ for all $\theta\in\Theta$ and all estimators $U$ with $E_\theta(U)=0$ and $E_\theta(U^2)<\infty$ (i.e. '$\hat\theta$ is uncorrelated with every unbiased estimator of $0$'). Is the estimator $\hat\theta$ in Question 4 a UMVU estimator?
:::

::: {.problem #prob-cmu36705hw-5-q3 origin="external" source="cmu36705hw-5-q3"}
Suppose that we have $X_1,\dots,X_n\sim N(\mu,\sigma^2)$. Let $\hat\theta=X_1$, and consider the sufficient statistic $T(X_1,\dots,X_n)=\sum_{i=1}^nX_i$.

(a) Compute the Rao-Blackwellized estimator. Hint: Use the fact that $(X_1,\sum_{i=1}^nX_i)$ has a joint Gaussian distribution. Compute its mean and covariance.

(b) Compute the risk of $\hat\theta$ and compare it to the risk of the Rao-Blackwellized estimator.

(c) Suppose you instead tried to use the estimator $E[X_1\mid X_2]$. What is wrong with this estimator?
:::
