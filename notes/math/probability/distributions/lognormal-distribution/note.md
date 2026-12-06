---
title: "Lognormal Distribution"
sources: [mit18s096fin-3]
requires: [math/probability/distributions/normal-distribution]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 3 (Probability Theory, section 1.1), in our own wording; proofs written out in steps. The numbers in the example were checked in Python. Reviewed 2026-12-07: no remark blocks. -->

A stock price cannot be negative, and its percentage changes, not its absolute changes, are roughly comparable over time. Modelling the *logarithm* of the price as normal captures both facts.

::: {#def-lognormal .definition name="Lognormal distribution"}

A positive random variable $X$ is *lognormal* with parameters $\mu\in\mathbb R$ and $\sigma>0$ if $\log X\sim N(\mu,\sigma^2)$, equivalently $X=e^Y$ with $Y\sim N(\mu,\sigma^2)$. Its density is
$$g(x)=\frac1{x\sigma\sqrt{2\pi}}\exp\Big(-\frac{(\log x-\mu)^2}{2\sigma^2}\Big),\qquad x>0 .$$

:::

The density follows from the change of variables $x=e^y$: $P(X\le x)=P(Y\le\log x)$, and differentiating in $x$ multiplies the normal density at $\log x$ by $d(\log x)/dx=1/x$.

::: {#prp-lognormal-moments .proposition name="Moments of the lognormal distribution"}

If $X$ is lognormal with parameters $\mu,\sigma$, then for every real $k$
$$E X^k=e^{k\mu+k^2\sigma^2/2}.$$
In particular $E X=e^{\mu+\sigma^2/2}$ and $\mathrm{Var}X=e^{2\mu+\sigma^2}(e^{\sigma^2}-1)$, while the median is $e^\mu$.

:::

::: {.proof}

1. $X^k=e^{kY}$ with $Y\sim N(\mu,\sigma^2)$, so $EX^k$ is the moment generating function of $Y$ at $k$.

2. Write $Y=\mu+\sigma Z$ with $Z\sim N(0,1)$. Then $Ee^{kY}=e^{k\mu}\int\frac1{\sqrt{2\pi}}e^{k\sigma z-z^2/2}dz$.

3. Complete the square: $k\sigma z-z^2/2=-\tfrac12(z-k\sigma)^2+\tfrac12k^2\sigma^2$. The remaining integral is that of the $N(k\sigma,1)$ density, which is $1$. Hence $Ee^{kY}=e^{k\mu+k^2\sigma^2/2}$.

4. $k=1$ gives the mean. With $k=2$, $\mathrm{Var}X=EX^2-(EX)^2=e^{2\mu+2\sigma^2}-e^{2\mu+\sigma^2}$, which factors as stated.

5. $P(X\le e^\mu)=P(Y\le\mu)=\tfrac12$, so $e^\mu$ is the median.

:::

The mean exceeds the median by the factor $e^{\sigma^2/2}$: the distribution is skewed to the right, with a long upper tail.

::: {#fig-lognormal-distribution-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.6cm,y=4cm]
\draw[->, muted] (0,0) -- (4.3,0) node[lab, right] {$x$};
\draw[->, muted] (0,0) -- (0,1.05);
\foreach \x in {1,2,3,4} \node[tick, below] at (\x,0) {$\x$};
\foreach \y in {0.5,1} \node[tick, left] at (0,\y) {$\y$};
\draw[emph, primary, domain=0.02:4.2, samples=150] plot (\x,{exp(-(ln(\x))^2/(2*0.25))/(\x*0.5*sqrt(2*pi))});
\draw[emph, secondary, domain=0.02:4.2, samples=150] plot (\x,{exp(-(ln(\x))^2/2)/(\x*sqrt(2*pi))});
\draw[faint, dashed] (1,0) -- (1,0.85);
\draw[faint, dashed] (1.1331,0) -- (1.1331,0.75);
\node[lab, primary, anchor=west] at (1.25,0.7) {$\sigma=0.5$};
\node[lab, secondary, anchor=west] at (2,0.2) {$\sigma=1$};
\end{tikzpicture}
\end{center}
```

Lognormal densities with $\mu=0$. Both have median $1$ (left dashed line); for $\sigma=0.5$ the mean is $e^{0.125}\approx1.13$ (right dashed line). A larger $\sigma$ pushes mass towards $0$ and into a long right tail.

:::

::: {#prp-lognormal-products .proposition name="Products of lognormals"}

If $X_1,\dots,X_n$ are independent and $X_i$ is lognormal with parameters $\mu_i,\sigma_i$, then $\prod_iX_i$ is lognormal with parameters $\sum_i\mu_i$ and $\big(\sum_i\sigma_i^2\big)^{1/2}$; for $c>0$, $cX_1$ is lognormal with parameters $\mu_1+\log c$, $\sigma_1$.

:::

::: {.proof}

1. $\log\prod_iX_i=\sum_i\log X_i$ is a sum of independent normal variables, hence normal with mean $\sum\mu_i$ and variance $\sum\sigma_i^2$ (@sec-math-probability-distributions-normal-distribution).

2. $\log(cX_1)=\log c+\log X_1\sim N(\mu_1+\log c,\sigma_1^2)$.

:::

::: {#exm-lognormal-growth .example name="Compounded returns"}

Suppose the yearly growth factors $G_1,G_2,\dots$ of an investment are independent lognormal with $\mu=\log1.1$ and $\sigma=\log1.2\approx0.182$. After $T$ years the wealth factor $W_T=G_1\cdots G_T$ is lognormal with parameters $T\log1.1$ and $\sigma\sqrt T$. Its median $1.1^T$ grows like a fixed 10% return, while its mean is $1.1^T e^{T\sigma^2/2}\approx1.1^T\cdot1.017^T$. For $T=10$: median $2.594$, mean $3.06$, and $P(W_{10}<1)=\Phi\big(-10\log1.1/(\sigma\sqrt{10})\big)=\Phi(-1.65)\approx0.049$.

:::

Geometric Brownian motion (@exm-geometric-brownian-motion) has lognormal marginals: $S_t/S_0$ is lognormal with parameters $(\mu-\sigma^2/2)t$ and $\sigma\sqrt t$. The lognormal law is an exponential family (@sec-math-probability-distributions-exponential-family) with sufficient statistics $\log x$ and $(\log x)^2$.
