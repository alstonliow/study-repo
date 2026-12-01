---
title: "The Empirical CDF"
sources: [mit18650-6]
requires: []
status: draft
---

<!-- Split 2026-12-02 from goodness-of-fit (blocks moved verbatim): the empirical CDF, Glivenko-Cantelli, Donsker (stated), probability integral transform. Originally added 2026-11-21 from MIT 18.650 (Fall 2016), Chapter 6, in our own wording. -->

::: {#def-empirical-cdf .definition name="Empirical CDF" related="def-empirical-distribution"}

The *empirical CDF* of real observations $X_1,\dots,X_n$ is the CDF of their empirical distribution,

$$
F_n(t)=\frac1n\sum_{i=1}^n\mathbf 1\{X_i\le t\}=\frac{\#\{i:X_i\le t\}}{n},\qquad t\in\mathbb{R}.
$$

It is a step function that jumps by $1/n$ at each observation. We write $X_{(1)}\le\dots\le X_{(n)}$ for the sorted sample (the *order statistics*).

:::

For each fixed $t$, $nF_n(t)\sim\operatorname{Bin}(n,F(t))$, where $F$ is the true CDF. So $F_n(t)\to F(t)$ almost surely by the strong law of large numbers, and $\sqrt n(F_n(t)-F(t))\xrightarrow{d}N\bigl(0,F(t)(1-F(t))\bigr)$ by the central limit theorem. Much more is true.

::: {#thm-glivenko-cantelli .theorem name="Glivenko–Cantelli theorem"}

If $X_1,X_2,\dots$ are independent with CDF $F$, then

$$
\sup_{t\in\mathbb{R}}\bigl|F_n(t)-F(t)\bigr|\to0\qquad\text{almost surely.}
$$

:::

::: {.proof}

We give the proof for continuous $F$; the general case uses left limits $F(t^-)$ at the grid points in the same way.

1. Fix an integer $k\ge1$. Since $F$ is continuous and increases from $0$ to $1$, there are points $-\infty=t_0<t_1<\dots<t_{k-1}<t_k=+\infty$ with $F(t_j)=j/k$ (take $t_j$ to be a $j/k$-quantile).

2. For $t\in[t_{j-1},t_j]$, monotonicity of $F_n$ and $F$ gives
   $$F_n(t)-F(t)\le F_n(t_j)-F(t_{j-1})=F_n(t_j)-F(t_j)+\tfrac1k,$$
   $$F_n(t)-F(t)\ge F_n(t_{j-1})-F(t_j)=F_n(t_{j-1})-F(t_{j-1})-\tfrac1k .$$

3. Hence $\sup_t|F_n(t)-F(t)|\le\max_{0\le j\le k}|F_n(t_j)-F(t_j)|+1/k$ (at $t_0,t_k$ the difference is $0$).

4. By the strong law, $F_n(t_j)\to F(t_j)$ almost surely for each of the finitely many $j$, so the maximum tends to $0$ almost surely and $\limsup_n\sup_t|F_n-F|\le1/k$ almost surely.

5. Intersecting these probability-one events over $k=1,2,\dots$ gives the claim.

:::

The fluctuations of the whole curve are also known. *Donsker's theorem* (stated without proof) says that if $F$ is continuous,
$$\sqrt n\,\sup_t|F_n(t)-F(t)|\xrightarrow{d}\sup_{0\le u\le1}|B(u)|,$$
where $B$ is a *Brownian bridge*, a continuous Gaussian process on $[0,1]$ with $B(0)=B(1)=0$ and $\operatorname{Cov}(B(u),B(v))=\min(u,v)-uv$. The limit law, the *Kolmogorov distribution*, does not depend on $F$.

::: {#lem-probability-integral-transform .lemma name="Probability integral transform"}

If $X$ has a continuous CDF $F$, then $U=F(X)$ is uniform on $[0,1]$. Moreover $\{X\le t\}$ and $\{U\le F(t)\}$ differ by an event of probability $0$.

:::

::: {.proof}

1. Let $u\in(0,1)$ and let $x_u=\max\{x:F(x)=u\}$, which exists because $F$ is continuous with limits $0$ and $1$ (the set is closed, non-empty by the intermediate value theorem, and bounded above).

2. Since $F$ is non-decreasing, $F(X)\le u$ if and only if $X\le x_u$. So $\Pr(U\le u)=\Pr(X\le x_u)=F(x_u)=u$, the uniform CDF.

3. For the second claim, $\{X\le t\}\subseteq\{F(X)\le F(t)\}$, and the difference is the event that $X$ lies in an interval $(t,s]$ on which $F$ is constant, which has probability $F(s)-F(t)=0$.

:::
