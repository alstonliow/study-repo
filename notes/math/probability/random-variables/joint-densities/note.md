---
title: "Joint Densities"
sources: [cs70-20.2]
requires: [math/probability/random-variables/continuous-random-variables]
status: draft
---

<!-- Split from math/probability/random-variables/continuous-random-variables on 2026-12-07 (block ids unchanged), rewritten 2026-12-06 after CS 70 (Fall 2020) Note 20 §2, in our own words. -->

Two continuous random variables, such as the two coordinates of a random point in a square, are described together by a density on the plane: probabilities of regions are double integrals.

::: {#def-joint-density .definition name="Joint density"}

A *joint density* is a function $f:\mathbb R^2\to\mathbb R$ with $f\ge0$ and $\iint f=1$. Random variables $X,Y$ have joint density $f$ if
$$\Pr(a\le X\le b,\ c\le Y\le d)=\int_c^d\int_a^b f(x,y)\,dx\,dy\qquad\text{for all }a\le b,\ c\le d.$$

:::

::: {#def-continuous-independence .definition name="Independent continuous random variables"}

Continuous random variables $X,Y$ are *independent* if for all $a\le b$ and $c\le d$,
$$\Pr(a\le X\le b,\ c\le Y\le d)=\Pr(a\le X\le b)\Pr(c\le Y\le d).$$

:::

::: {#thm-independent-joint-density .theorem name="Joint density of independent variables"}

If $X$ and $Y$ are independent with densities $f_X$ and $f_Y$, then $f(x,y)=f_X(x)f_Y(y)$ is a joint density of $X$ and $Y$.

:::

::: {.proof}

1. $f\ge0$, and over a rectangle the double integral of a product splits (Fubini):
   $$\int_c^d\int_a^b f_X(x)f_Y(y)\,dx\,dy=\int_a^b f_X(x)\,dx\cdot\int_c^d f_Y(y)\,dy=\Pr(a\le X\le b)\Pr(c\le Y\le d).$$

2. By independence the right side is $\Pr(a\le X\le b,\ c\le Y\le d)$; letting the rectangle grow gives total integral $1$.

:::
