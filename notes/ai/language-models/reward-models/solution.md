<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs234hw-3-q2" status="draft"}
**(a)** Put
$$z_\theta=\sum_{t=0}^T\hat r_\theta(o_t^1,a_t^1)-\sum_{t=0}^T\hat r_\theta(o_t^2,a_t^2).$$

1. Dividing numerator and denominator of $\hat P$ by $\exp\sum_t\hat r_\theta(o_t^1,a_t^1)$ shows $\hat P=\sigma(z_\theta)=1/(1+e^{-z_\theta})$.

2. Since $\sigma'=\sigma(1-\sigma)$, $\nabla_\theta\log\sigma(z_\theta)=(1-\hat P)\,\nabla_\theta z_\theta$. So
$$\nabla_\theta\log\hat P=(1-\hat P)\sum_{t=0}^T\big(\nabla_\theta\hat r_\theta(o_t^1,a_t^1)-\nabla_\theta\hat r_\theta(o_t^2,a_t^2)\big).$$

**(b)**

1. As $1-\sigma(z)=\sigma(-z)$, also $\nabla_\theta\log(1-\hat P)=-\hat P\,\nabla_\theta z_\theta$.

2. Each pair therefore contributes $-\big(\mu(1-\hat P)-(1-\mu)\hat P\big)\nabla_\theta z_\theta=(\hat P-\mu)\,\nabla_\theta z_\theta$, and
$$\nabla_\theta L=\sum_{(\sigma^1,\sigma^2,\mu)\in\mathcal D}\big(\hat P[\sigma^1\succ\sigma^2]-\mu\big)\sum_{t=0}^T\big(\nabla_\theta\hat r_\theta(o_t^1,a_t^1)-\nabla_\theta\hat r_\theta(o_t^2,a_t^2)\big).$$

**(f)** Not exactly. The preference probabilities depend only on differences of the summed rewards of two trajectories. Enough pairs determine these differences (the logistic function fixes even their scale), but adding a constant $c$ to every reward adds $(T+1)c$ to both sums and changes no probability. More generally, any change of the reward that shifts the total of every possible trajectory by the same amount is invisible. So at best the reward is recovered up to such changes, which leaves the preferred behaviour the same.
:::
