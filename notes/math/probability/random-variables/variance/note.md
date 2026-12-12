---
title: "Variance"
sources: [fit1058-cn-10.6, cs70-16.1, cs70-16.3]
requires: [math/probability/random-variables/expectation-and-variance]
status: draft
---

<!-- Split from math/probability/random-variables/expectation-and-variance on 2026-12-07 (block ids unchanged), rewritten 2026-12-06 after CS 70 (Fall 2020) Note 16 §1–3, in our own words. Chebyshev's inequality moved to limit-theorems/concentration-inequalities on 2026-12-12 (block ids unchanged). -->

In $n$ tosses of a coin with heads probability $p$ we expect $np$ heads, but a single run can give anything from $0$ to $n$. How far from the mean should we expect to be? The average deviation $E[X-\mu]$ is always $0$, since positive and negative deviations cancel; squaring them avoids this.

::: {#def-variance-standard-deviation .definition name="Variance, standard deviation"}

With $\mu=E[X]$, the *variance* of $X$ is $\mathrm{Var}(X) = E\big[(X-\mu)^2\big]$, and the *standard deviation* is $\sigma_X = \sqrt{\mathrm{Var}(X)}$, which is in the units of $X$.

:::

::: {#prp-expectation-and-variance-1 .proposition}

$\mathrm{Var}(X) = E[X^2] - E[X]^2$.

:::

::: {.proof}

Let $\mu=E[X]$, a constant. By linearity, $E[(X-\mu)^2] = E[X^2]-2\mu E[X]+\mu^2 = E[X^2]-\mu^2$.

:::

::: {#exm-expectation-and-variance-1-4 .example}

For one die, $E[X^2]=(1+4+9+16+25+36)/6=91/6$, so $\mathrm{Var}(X)=\frac{91}6-\frac{49}4=\frac{35}{12}$.

:::

::: {#thm-variance-of-an-independent-sum .theorem name="Variance of an independent sum"}

If $X,Y$ are independent, then $\mathrm{Var}(X+Y) = \mathrm{Var}(X)+\mathrm{Var}(Y)$.

:::

::: {.proof}

By @prp-expectation-and-variance-1 and linearity,
$$\mathrm{Var}(X+Y) = E[X^2]+2E[XY]+E[Y^2] - (E[X]+E[Y])^2 = \mathrm{Var}(X)+\mathrm{Var}(Y)+2\bigl(E[XY]-E[X]E[Y]\bigr),$$
and the last term is $0$ by @thm-expectation-of-product.

:::

For a sum of $n$ i.i.d. variables the mean grows like $n$ but the standard deviation only like $\sqrt n$, so the sum concentrates around its mean. A binomial count has variance $np(1-p)$ (@sec-math-probability-distributions-binomial-distribution). The variance also bounds the chance of a large deviation, whatever the shape of the distribution (@thm-chebyshev-s-inequality).
