---
title: "Expectation, Median, Mode and Variance"
sources: [fit1058-cn-10.3, fit1058-cn-10.4, fit1058-cn-10.5, fit1058-cn-10.6]
requires: [math/probability/random-variables/random-variables]
aliases: [math/probability/expectation-and-variance, math/probability/discrete/expectation-and-variance]   # old ids (moved)
status: draft
---

<!-- Rewritten 2026-12-06 in review after CS 70 (Fall 2020) Note 15 §4 and Note 16 §1–3, in our own words; median and mode kept from FIT1058 §10.4–10.5; FIT1058-only examples removed with the owner's approval; remarks turned into prose. -->

A distribution holds all there is to know about a random variable, but it is often impossible to compute (the fixed points of a random permutation of $20$ items would mean examining $20!$ outcomes) and too detailed to be useful. So we summarise it by a few numbers, above all its average.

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

## Variance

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

For a sum of $n$ i.i.d. variables the mean grows like $n$ but the standard deviation only like $\sqrt n$, so the sum concentrates around its mean. A binomial count has variance $np(1-p)$ (@sec-math-probability-distributions-binomial-distribution). The variance also bounds the chance of a large deviation, whatever the shape of the distribution.

::: {#thm-chebyshev-s-inequality .theorem name="Chebyshev's inequality"}

For any $a>0$,
$$\Pr\big(|X-E[X]|\ge a\big) \le \frac{\mathrm{Var}(X)}{a^2}.$$

:::

::: {.proof}

Let $\mu=E[X]$. Drop the terms with $|x-\mu|<a$, then use $(x-\mu)^2\ge a^2$ in the rest:
$$\mathrm{Var}(X) = \sum_x (x-\mu)^2\Pr(X=x) \ge \sum_{x:\,|x-\mu|\ge a} (x-\mu)^2\Pr(X=x) \ge a^2\Pr(|X-\mu|\ge a).$$

:::

::: {#fig-expectation-and-variance-4}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (7.4,0) node[lab, right] {$x$};
\draw[emph, domain=0:7, samples=80, smooth, variable=\x] plot ({\x}, {4.6*exp(-((\x-3.5)^2)/(2*1^2))/(1*sqrt(2*pi))});
\fill[shade, domain=0:1.5, variable=\x] (0,0) -- plot ({\x}, {4.6*exp(-((\x-3.5)^2)/(2*1^2))/(1*sqrt(2*pi))}) -- (1.5,0) -- cycle;
\fill[shade, domain=5.5:7, variable=\x] (5.5,0) -- plot ({\x}, {4.6*exp(-((\x-3.5)^2)/(2*1^2))/(1*sqrt(2*pi))}) -- (7,0) -- cycle;
\draw (1.5,0) -- (1.5,-0.08) node[tick, below] {$\mu-k\sigma$};
\draw (3.5,0) -- (3.5,-0.08) node[tick, below] {$\mu$};
\draw (5.5,0) -- (5.5,-0.08) node[tick, below] {$\mu+k\sigma$};
\draw[<->] (1.5,2.0) -- node[lab, above] {within $k\sigma$} (5.5,2.0);
\end{tikzpicture}
\end{center}
```

Chebyshev's inequality bounds the shaded mass beyond $k$ standard deviations from the mean by $1/k^2$, whatever the shape of the distribution

:::

With $a=c\sigma_X$: at most $1/c^2$ of the probability lies $c$ or more standard deviations from the mean.
