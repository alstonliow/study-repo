---
title: "Sums of a Random Number of Variables"
sources: [mit6041-12]
requires: [math/probability/joint-distributions/iterated-expectations, math/probability/joint-distributions/transforms]
status: draft
---

<!-- Moved 2026-12-07 from math/probability/joint-distributions/iterated-expectations (owner-approved split, block ids unchanged); added 2026-11-20 from MIT 6.041 (Fall 2010), Lecture 12, in our own wording; proofs written out in steps. -->

How many members of a club attend a meeting when the membership $N$ is itself random? The attendance is a sum $X_1+\dots+X_N$ of a random number of independent terms, and conditioning on $N$ gives its mean, variance and transform.

::: {#thm-random-sum .theorem name="Sum of a random number of random variables"}

Let $X_1,X_2,\dots$ be independent and identically distributed with mean $\mu$, variance $\sigma^2$ and transform $M_X$, and let $N$ be a nonnegative integer random variable independent of them. Then $Y=X_1+\dots+X_N$ satisfies
$$E[Y]=E[N]\,\mu,\qquad\mathrm{Var}(Y)=E[N]\,\sigma^2+\mu^2\,\mathrm{Var}(N),\qquad M_Y(s)=E\bigl[M_X(s)^N\bigr].$$

:::

::: {.proof}

1. Given $N=n$, $Y$ is a sum of $n$ fixed independent terms, so $E[Y\mid N]=N\mu$, $\mathrm{Var}(Y\mid N)=N\sigma^2$ and $E[e^{sY}\mid N]=M_X(s)^N$ (@thm-transform-properties).

2. Iterated expectations (@thm-iterated-expectations) give $E[Y]=E[N\mu]=E[N]\mu$ and $M_Y(s)=E[M_X(s)^N]$.

3. Total variance (@thm-total-variance) gives $\mathrm{Var}(Y)=E[N\sigma^2]+\mathrm{Var}(N\mu)=E[N]\sigma^2+\mu^2\mathrm{Var}(N)$.

:::

The transform is the transform of $N$ with $e^s$ replaced by $M_X(s)$: write $M_N(s)=E[e^{sN}]$; then $M_Y(s)=M_N(\ln M_X(s))$.

::: {#exm-geometric-sum-of-exponentials .example name="A geometric number of exponentials"}

Let $N\sim\mathrm{Geom}(p)$ and $X_i\sim\operatorname{Exp}(\lambda)$. Then $E[z^N]=\frac{pz}{1-(1-p)z}$ and $M_X(s)=\frac{\lambda}{\lambda-s}$ for $s<\lambda$, so
$$M_Y(s)=\frac{p\lambda/(\lambda-s)}{1-(1-p)\lambda/(\lambda-s)}=\frac{p\lambda}{p\lambda-s},$$
the transform of $\operatorname{Exp}(p\lambda)$. A geometric number of exponential waits is again exponential, with mean $\frac1p\cdot\frac1\lambda$.

:::

