---
title: "Variance"
sources: [fit1058-cn-10.6, cs70-16.1, cs70-16.3]
requires: [math/probability/random-variables/expectation-and-variance]
status: draft
---

<!-- Split from math/probability/random-variables/expectation-and-variance on 2026-12-07 (block ids unchanged), rewritten 2026-12-06 after CS 70 (Fall 2020) Note 16 §1–3, in our own words. -->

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
