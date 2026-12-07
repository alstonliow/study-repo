---
title: "Differential Entropy"
sources: [mit6441-1]
requires: [math/probability/information-measures/entropy]
status: draft
---

<!-- Added 2026-12-07 from MIT 6.441 (Spring 2016), Lecture 1 (Section 1.3), in our own wording; proofs written out in steps. -->

A real random vector has no entropy in the discrete sense: a continuous distribution has no atoms, so identifying a value exactly takes infinitely many bits. The lectures replace the sum by an integral and measure the density against Lebesgue measure. Logarithms are to a fixed base, and $\log e$ converts nats to that base.

::: {#def-differential-entropy .definition name="Differential entropy"}

A random vector $X\in\mathbb R^n$ with density $p$ has *differential entropy*
$$h(X)=E\Bigl[\log\frac1{p(X)}\Bigr]=-\int p(x)\log p(x)\,dx ,$$
when the integral exists. The *conditional* version is $h(X\mid Y)=E\bigl[\log\frac1{p_{X\mid Y}(X\mid Y)}\bigr]$. Equivalently $h(X)=-D(P_X\,\|\,\mathrm{Leb})$, the divergence from Lebesgue measure.

:::

Unlike $H(X)$, the number $h(X)$ can be negative, zero or positive, because a density can exceed $1$. It is not invariant under changes of variables: for an invertible matrix $A$ and a vector $b$,
$$h(AX+b)=h(X)+\log\lvert\det A\rvert .$$
Indeed $AX+b$ has density $p\bigl(A^{-1}(y-b)\bigr)/\lvert\det A\rvert$, and the extra factor contributes $\log\lvert\det A\rvert$ to $E[\log\frac1{p}]$.

::: {#thm-differential-entropy-properties .theorem name="Properties of differential entropy"}

Assume all the differential entropies below exist and are finite.

1. (Uniform maximises) If $X$ takes values in a set $S$ of finite volume, then $h(X)\le\log\operatorname{Leb}(S)$, with equality exactly for the uniform distribution on $S$.
2. (Conditioning reduces entropy) $h(X\mid Y)\le h(X)$.
3. (Chain rule) $h(X_1,\dots,X_n)=\sum_{k=1}^nh(X_k\mid X_1,\dots,X_{k-1})$.

:::

::: {.proof}

1. Let $u=1/\operatorname{Leb}(S)$ on $S$ be the uniform density. Then $0\le D(p\,\|\,u)=\int p\log\frac pu=-h(X)+\log\operatorname{Leb}(S)$, where $D\ge0$ for densities is the proof of @thm-gibbs-inequality with sums replaced by integrals, using $\log t\le(t-1)\log e$. Equality forces $p=u$.

2. $h(X)-h(X\mid Y)=E\bigl[\log\frac{p(X\mid Y)}{p(X)}\bigr]=D(p_{X,Y}\,\|\,p_Xp_Y)\ge0$.

3. $\log\frac1{p(x_1,\dots,x_n)}=\sum_k\log\frac1{p(x_k\mid x_1,\dots,x_{k-1})}$; take expectations.

:::

The next theorem is the continuous counterpart of "the uniform distribution has maximal entropy": among all distributions with a given covariance, the Gaussian does.

::: {#thm-gaussian-maximum-entropy .theorem name="Gaussian maximises entropy for given covariance"}

Let $X\in\mathbb R^n$ have a density, mean $\mu$ and covariance matrix $\Sigma\succ0$. Then
$$h(X)\ \le\ \tfrac12\log\bigl((2\pi e)^n\det\Sigma\bigr),$$
with equality if and only if $X\sim\mathcal N(\mu,\Sigma)$.

:::

::: {.proof}

1. Let $g$ be the $\mathcal N(\mu,\Sigma)$ density. In nats, $\ln\frac1{g(x)}=\frac12\ln\bigl((2\pi)^n\det\Sigma\bigr)+\frac12(x-\mu)^{\top}\Sigma^{-1}(x-\mu)$.

2. Since $X$ has mean $\mu$ and covariance $\Sigma$, $E\bigl[(X-\mu)^{\top}\Sigma^{-1}(X-\mu)\bigr]=\operatorname{tr}(\Sigma^{-1}\Sigma)=n$. Hence $E\bigl[\ln\frac1{g(X)}\bigr]=\frac12\ln\bigl((2\pi e)^n\det\Sigma\bigr)$, the same for $X$ and for a Gaussian.

3. Then $0\le D(p\,\|\,g)=E\bigl[\ln\frac1{g(X)}\bigr]-h(X)=\frac12\ln\bigl((2\pi e)^n\det\Sigma\bigr)-h(X)$ (in nats), with equality iff $p=g$.

:::

For $n=1$ and $X\sim\mathcal N(0,\sigma^2)$ we get $h(X)=\frac12\log(2\pi e\sigma^2)$, which is negative once $\sigma^2<1/(2\pi e)$ (@fig-differential-entropy-1).

::: {#fig-differential-entropy-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.1]
\draw[->] (0,0) -- (5.4,0) node[lab, right] {$\sigma^2$};
\draw[->] (0,-1.7) -- (0,2.2) node[lab, above] {$h$ (bits)};
\draw[emph, primary] plot[domain=0.06:5, samples=60] (\x,{0.5*ln(2*pi*exp(1)*\x)/ln(2)});
\draw[faint, dashed] (0.0585,0) -- (0.0585,-0.06);
\node[tick, below right] at (0.0585,0) {$\frac1{2\pi e}$};
\node[tick, below] at (1,0) {$1$};
\node[hl dot] at (0.0585,0) {};
\end{tikzpicture}
\end{center}
```

Differential entropy of $\mathcal N(0,\sigma^2)$ against the variance. It crosses zero at $\sigma^2=1/(2\pi e)$ and is negative to the left, which a discrete entropy never is.

:::

Mutual information is unaffected by this subtlety. When $(X,Y)$ has a joint density, $I(X;Y)=D(p_{X,Y}\,\|\,p_Xp_Y)=h(X)+h(Y)-h(X,Y)$, because the divergence of the joint density from the product density is the expectation of $\log\frac{p_{XY}}{p_Xp_Y}$ and the three differential entropies appear with the signs of the discrete formula (@thm-entropy-properties). Mutual information is invariant under invertible changes of variables, and it is the quantity that stays meaningful for continuous channels.
