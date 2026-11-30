::: {.problem #prob-mit18226f22-3-q3 origin="external" source="mit18226f22-3-q3"}
*Poisson limit.* Let $X$ be the number of triangles in $G(n,c/n)$ for some fixed $c>0$.

(a) For every nonnegative integer $k$, determine the limit of $\mathbb E\binom Xk$ as $n\to\infty$.

(b) Let $Y\sim\mathrm{Binomial}(n,\lambda/n)$ for some fixed $\lambda>0$. For every nonnegative integer $k$, determine the limit of $\mathbb E\binom Yk$ as $n\to\infty$, and show that it agrees with the limit in (a) for some $\lambda=\lambda(c)$.

We know that $Y$ converges to the Poisson distribution with mean $\lambda$. Also, the Poisson distribution is determined by its moments.

(c) Compute, for fixed every nonnegative integer $t$, the limit of $\mathbb P(X=t)$ as $n\to\infty$.

(In particular, this gives the limit probability that $G(n,c/n)$ contains a triangle, i.e., $\lim_{n\to\infty}\mathbb P(X>0)$. This limit increases from $0$ to $1$ continuously when $c$ ranges from $0$ to $+\infty$, thereby showing that the property of containing a triangle has a coarse threshold.)
:::

::: {.problem #prob-mit18226f22-3-q4 origin="external" source="mit18226f22-3-q4"}
*Central limit theorem for triangle counts.* Find a real (non-random) sequence $a_n$ so that, letting $X$ be the number of triangles and $Y$ be the number of edges in the random graph $G(n,1/2)$, one has
$$\operatorname{Var}(X-a_nY)=o(\operatorname{Var}X).$$
Deduce that $X$ is asymptotically normal, that is, $(X-\mathbb EX)/\sqrt{\operatorname{Var}X}$ converges to the normal distribution.

(You can solve for the minimizing $a_n$ directly similar to ordinary least squares linear regression, or first write the edge indicator variables as $X_{ij}=(1+Y_{ij})/2$ and then expand. The latter approach likely yields a cleaner computation.)
:::

::: {.problem #prob-mit18226f22-3-q9 origin="external" source="mit18226f22-3-q9"}
*Permuted correlation.* Recall that the *correlation* of two non-constant random variables $X$ and $Y$ is defined to be $\operatorname{corr}(X,Y):=\operatorname{Cov}[X,Y]/\sqrt{(\operatorname{Var}X)(\operatorname{Var}Y)}$.

Let $f,g:[n]\to\mathbb R$ be two non-constant functions. Prove that there exist permutations $\pi$ and $\tau$ of $[n]$ such that, with $Z$ being a uniform random element of $[n]$,
$$\operatorname{corr}(f(\pi(Z)),g(Z))-\operatorname{corr}(f(\tau(Z)),g(Z))\ge\frac2{\sqrt{n-1}}.$$
Furthermore, show that equality can be achieved for even $n$.
:::

::: {.problem #prob-mit18226f22-3-q11 origin="external" source="mit18226f22-3-q11"}
Prove that there is an absolute constant $C>0$ so that the following holds. For every prime $p$ and every $A\subseteq\mathbb Z/p\mathbb Z$ with $|A|=k$, there exists an integer $x$ so that $\{xa:a\in A\}$ intersects every interval of length at least $Cp/\sqrt k$ in $\mathbb Z/p\mathbb Z$.
:::

::: {.problem #prob-mit18226f22-3-q12 origin="external" source="mit18226f22-3-q12"}
Prove that there is a constant $c>0$ so that every hyperplane containing the origin in $\mathbb R^n$ intersects at least $c$-fraction of the $2^n$ closed unit balls centered at $\{-1,1\}^n$.
:::
