---
title: "Expectation, Median and Mode"
sources: [fit1058-cn-10.3, fit1058-cn-10.4, fit1058-cn-10.5, cs70-15.4]
requires: [math/probability/random-variables/random-variables]
aliases: [math/probability/expectation-and-variance, math/probability/discrete/expectation-and-variance]   # old ids (moved)
status: draft
---

<!-- Rewritten 2026-12-06 in review after CS 70 (Fall 2020) Note 15 §4 in our own words; median and mode kept from FIT1058 §10.4–10.5; FIT1058-only examples removed with the owner's approval; remarks turned into prose. -->

A distribution holds all there is to know about a random variable, but it is often impossible to compute (for the number of items that stay in place when $20$ items are shuffled, there are $20!$ outcomes to examine) and too detailed to be useful. So we summarise it by a few numbers, above all its average.

## Expectation

::: {#def-expectation .definition name="Expectation"}

The *expectation* (or *mean*) of $X$ is
$$E[X] = \sum_a a\cdot\Pr(X=a) = \sum_{\omega\in\Omega} X(\omega)\Pr(\omega).$$

:::

The second form groups the outcomes by the value of $X$. If the distribution were cut out of wood, $E[X]$ would be its balance point; it need not be a possible value of $X$.

::: {#fig-expectation-and-variance-1}

```{=latex}
\begin{tikzpicture}[x=0.8cm, y=8cm]
  \draw (0.4,0) -- (6.6,0);
  \foreach \k in {1,...,6} {
    \fill[primaryStrong] (\k-0.3,0) rectangle (\k+0.3,1/6);
    \node[below, tick] at (\k,-0.012) {$\k$};
  }
  \filldraw[fill=accent, draw=accent] (3.5,-0.005) -- (3.2,-0.07) -- (3.8,-0.07) -- cycle;
  \node[text=accent, lbl, anchor=north] at (3.5,-0.075) {$E[X]=3.5$};
\end{tikzpicture}
```

The distribution of one fair die balances at its mean $E[X]=3.5$, even though $3.5$ is not a possible value

:::

Computing $E[X]$ from the distribution is often painful. The real power of expectation is that it can be computed piece by piece.

::: {#thm-linearity-of-expectation .theorem name="Linearity of expectation"}

For any random variables $X,Y$ and constants $a,b$,
$$E[aX+b] = aE[X]+b, \qquad E[X+Y] = E[X]+E[Y].$$

:::

::: {.proof}

By the second form of @def-expectation,
$$E[X+Y] = \sum_{\omega}(X(\omega)+Y(\omega))\Pr(\omega) = \sum_\omega X(\omega)\Pr(\omega) + \sum_\omega Y(\omega)\Pr(\omega) = E[X]+E[Y].$$
The first identity is proved the same way, using $\sum_\omega\Pr(\omega)=1$.

:::

The proof never uses independence: linearity holds for any $X,Y$. The total of two dice has expectation $\frac72+\frac72=7$ without its distribution (@exm-two-dice-by-linearity). Products are different.

<!-- Added 2026-11-15 from CN §10.3 (own wording and proof). -->

::: {#thm-expectation-of-product .theorem name="Expectation of an independent product"}

If $X$ and $Y$ are independent (@def-independent-random-variables), then $E[XY] = E[X]\,E[Y]$.

:::

::: {.proof}

By independence $\Pr(X=a, Y=b) = \Pr(X=a)\Pr(Y=b)$, so the double sum factorises:
$$E[XY] = \sum_{a}\sum_{b} ab\,\Pr(X=a)\Pr(Y=b) = \Bigl(\sum_a a\Pr(X=a)\Bigr)\Bigl(\sum_b b\Pr(Y=b)\Bigr) = E[X]\,E[Y].$$

:::

Without independence this fails: if $X=\pm1$ with probability $\frac12$ each and $Y=X$, then $E[XY]=1$ but $E[X]E[Y]=0$.

## Median and mode

::: {#def-median .definition name="Median"}

$m$ is a *median* of $X$ if $\Pr(X\le m)\ge\tfrac12$ and $\Pr(X\ge m)\ge\tfrac12$.

:::

::: {#def-mode .definition name="Mode"}

A *mode* of $X$ is a value $a$ that maximises $\Pr(X=a)$.

:::

Rare extreme values pull the mean but hardly move the median: the prize on a lottery ticket has median $0$, however large the jackpot.
