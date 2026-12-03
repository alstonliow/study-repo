::: {.problem #prob-mit18s096finps-2-q6 origin="external" source="mit18s096finps-2-q6"}
(a) Verify that the probability density function of the normal distribution
$$\phi(x)=\frac1{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/(2\sigma^2)}\qquad(-\infty<x<\infty)$$
is indeed a probability density function, i.e. $\int_{-\infty}^\infty\phi(x)dx=1$ and $\phi(x)\ge0$ for all $-\infty<x<\infty$. (Hint: Compute $\left(\int_{-\infty}^\infty\phi(x)dx\right)^2$ using polar coordinates)

(b) Compute the expectation and variance of log-normal distribution (Hint: it suffices to compute the case when $\mu=0$. You can use part (a) in order to simply the computation)
:::

::: {.problem #prob-mit18s096finps-2-q8 origin="external" source="mit18s096finps-2-q8"}
It is well believed that investing in the stock market over a long period of time reduces the risk. The following example taken from M. Kritzman, Puzzles of finance, Chapter 3 (See Kritzman and Rich, Beware of Dogma: the truth about time diversification) argues against this idea.

Consider a theoretical stock whose annual return has log-normal distribution with parameters $\mu$ and $\sigma$ for $\mu=\ln(1.1)$ and $\sigma=\ln(1.2)$. Assume that the return of each year is independent to other years. For this theoretical stock, the fraction of wealth lost with 0.1% chance when invested over $T$ years is 40.5%, 58.43%, 61.48%, and 73.92%, for $T=1,5,10,20$ respectively. The author then concludes that:

> These results reveal that if risk is construed as annualized variability, then time diminishes risk. .... However, if the magnitude of potential loss defines risk, then it increases with time.

(a) Compute the fraction of wealth lost with 0.1% chance when invested over $T$ years, as a function of $T$ (the function may involve the cumulative distribution function of the normal distribution).

(b) Find the value of $T$ that maximizes the function $h(T)$ computed in (a). Is it true that $h(T)$ is an increasing function of time?

(c) Criticize the argument above, using the computations of steps (a) and (b).
:::

::: {.problem #prob-mit18s096fin-3-q2 origin="external" source="mit18s096fin-3-q2"}
(i) Compute the expectation and variance of log-normal distribution (HINT: it suffices to compute the case when $\mu=0$. You can use the fact that $f(x)$ given above is a p.d.f. in order to simply the computation).

(ii) Show that the product of two independent log-normal distributions is also a log-normal distribution.

*Note (these notes):* $f(x)$ is the normal density with mean $\mu$ and variance $\sigma^2$; the log-normal density is $g(x)=\frac{1}{x\sigma\sqrt{2\pi}}e^{-(\ln x-\mu)^2/(2\sigma^2)}$ for $x>0$.
:::
