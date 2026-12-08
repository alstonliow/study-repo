::: {.problem #prob-camib-sts-1-q5 origin="external" source="camib-sts-1-q5"}
Let $X_1,\dots,X_n\overset{\text{iid}}{\sim}\mathrm{Unif}(0,\theta)$. Find the maximum likelihood estimator $\hat\theta$ of $\theta$. By considering the distribution of $\hat\theta/\theta$ and for $\alpha\in(0,1)$, find an appropriate, one-sided $100(1-\alpha)\%$ confidence interval for $\theta$ based on $\hat\theta$.
:::

::: {.problem #prob-camib-sts-1-q6 origin="external" source="camib-sts-1-q6"}
Suppose that $X_1\sim N(\theta_1,1)$ and $X_2\sim N(\theta_2,1)$ independently, where $\theta_1$ and $\theta_2$ are unknown. Show that both the square $S$ and the circle $C$ in $\mathbb R^2$ given by
$$S=\{(\theta_1,\theta_2):|\theta_1-X_1|\le2.236,\ |\theta_2-X_2|\le2.236\},$$
$$C=\{(\theta_1,\theta_2):(\theta_1-X_1)^2+(\theta_2-X_2)^2\le5.991\}$$
are $95\%$ confidence sets for $(\theta_1,\theta_2)$. Hint: $\Phi(2.236)=(1+\sqrt{0.95})/2$ where $\Phi$ is the distribution function of a $N(0,1)$ random variable. What might be a sensible criterion for choosing between $S$ and $C$?
:::

::: {.problem #prob-cmu36705hw-9-q4 origin="external" source="cmu36705hw-9-q4"}
Suppose that $X_1,\dots,X_n\sim\text{Exp}(\lambda)$ so the density is $$p(x;\lambda)=\frac1\lambda\exp(-x/\lambda).$$

(a) Show that $$Q(X_1,\dots,X_n,\lambda)=\frac{2\sum_{i=1}^nX_i}{\lambda}$$ is a valid pivot. You can use the fact that the sum of exponentials has a Gamma distribution. Use this pivot to construct a $(1-\alpha)$-confidence interval for $\lambda$.

(b) Construct the Wald confidence interval.

(c) Construct the asymptotic LRT confidence set.
:::

::: {.problem #prob-cmu36705hw-9-q5 origin="external" source="cmu36705hw-9-q5"}
A location family is a collection of shifted (mean 0) distributions, i.e. for some fixed distribution $F$ with mean 0, we define: $$\mathcal P_\theta=\{G:G(x)=F(x-\theta)\}.$$ Show that $\bar X-\theta$ is always a pivot for a location family.
:::
