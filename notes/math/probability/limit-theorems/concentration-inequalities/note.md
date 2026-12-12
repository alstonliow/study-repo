---
title: "Concentration Inequalities"
sources: [cs70-17.1, cs70-17.2]
requires: [math/probability/random-variables/indicator-variables, math/probability/distributions/binomial-distribution]
aliases: [math/probability/concentration-inequalities, math/probability/discrete/concentration-inequalities, math/probability/tail-bounds/concentration-inequalities]   # old ids (moved)
status: draft
---

<!-- Source: UC Berkeley CS 70, Fall 2020, Note 17 §§1-2 (cs70-17.1, cs70-17.2), own wording; reviewed 2026-12-07 (remark to prose; sample means and the law of large numbers moved to law-of-large-numbers). Chebyshev's inequality (with its figure) moved here from random-variables/variance on 2026-12-12; proof now via the generalised Markov inequality, as in cs70-17.2. -->

A random variable is rarely exactly its mean, and the mean alone does not say how far off it can be. Markov's inequality bounds the probability of a large value from the mean only, and Chebyshev's (@thm-chebyshev-s-inequality) sharpens it with the variance; the bounds hold for every distribution, so they give guarantees where exact probabilities are out of reach, as in estimating the bias of a coin (@cor-coin-bias-sample-size).

## Markov's inequality

::: {#thm-markov-inequality .theorem name="Markov's inequality"}

If $X\ge0$ (that is, $X(u)\ge0$ for every outcome $u$) and $E[X]$ is finite, then for every $c>0$,
$$\Pr(X\ge c)\le\frac{E[X]}{c}.$$

:::

::: {.proof}

1. Let $I$ indicate the event $X\ge c$ (@def-indicator-variable).

2. At every outcome, $X\ge c\,I$. Where $X\ge c$ this reads $X\ge c$; elsewhere it reads $X\ge0$, which holds because $X$ is non-negative.

3. Expectation preserves $\ge$ between random variables, because $E[X]-E[cI]=\sum_u\bigl(X(u)-cI(u)\bigr)\Pr(u)$ is a sum of non-negative terms. So $E[X]\ge c\,E[I]=c\Pr(X\ge c)$ by @prp-expectation-of-indicator.

4. Divide by $c>0$.

:::

::: {#fig-concentration-inequalities-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.6cm,y=10cm]
\draw[bar] (-0.32,0) rectangle (0.32,0.0282); \node[tick, below] at (0,0) {$0$};
\draw[bar] (0.6799999999999999,0) rectangle (1.32,0.1211); \node[tick, below] at (1,0) {$1$};
\draw[bar] (1.68,0) rectangle (2.32,0.2335); \node[tick, below] at (2,0) {$2$};
\draw[bar] (2.68,0) rectangle (3.32,0.2668); \node[tick, below] at (3,0) {$3$};
\draw[bar] (3.68,0) rectangle (4.32,0.2001); \node[tick, below] at (4,0) {$4$};
\draw[bar] (4.68,0) rectangle (5.32,0.1029); \node[tick, below] at (5,0) {$5$};
\draw[hl cell] (5.68,0) rectangle (6.32,0.0368); \node[tick, below] at (6,0) {$6$};
\draw[hl cell] (6.68,0) rectangle (7.32,0.0090); \node[tick, below] at (7,0) {$7$};
\draw[hl cell] (7.68,0) rectangle (8.32,0.0014); \node[tick, below] at (8,0) {$8$};
\draw[hl cell] (8.68,0) rectangle (9.32,0.0001); \node[tick, below] at (9,0) {$9$};
\draw[hl cell] (9.68,0) rectangle (10.32,0.0000); \node[tick, below] at (10,0) {$10$};
\draw[muted] (-0.6,0) -- (10.6,0);
\draw[accent, dashed] (3,0) -- (3,0.3) node[lab, above] {$E[X]=3$};
\node[lab, accent] at (8.3,0.15) {$\Pr(X\ge6)\approx0.047\le\frac36$};
\end{tikzpicture}
\end{center}
```

$X\sim\mathrm{Bin}(10,0.3)$ has mean $3$. Markov's inequality bounds the tail $\Pr(X\ge6)$ (shaded) by $\frac36$; the true value is about $0.047$, so the bound is valid but crude.

:::

::: {#thm-generalised-markov .theorem name="Generalised Markov inequality"}

For any random variable $Y$ and constants $c>0$ and $r>0$ with $E\bigl[|Y|^r\bigr]$ finite,
$$\Pr(|Y|\ge c)\le\frac{E\bigl[|Y|^r\bigr]}{c^r}.$$

:::

::: {.proof}

1. Since $r>0$, the function $t\mapsto t^r$ is increasing for $t\ge0$, so $|Y|\ge c$ exactly when $|Y|^r\ge c^r$.

2. Apply @thm-markov-inequality to the non-negative random variable $|Y|^r$ with the constant $c^r$.

:::

## Chebyshev's inequality

With $Y=X-E[X]$ and $r=2$, the generalised inequality bounds deviations from the mean by the variance.

::: {#thm-chebyshev-s-inequality .theorem name="Chebyshev's inequality"}

For any $a>0$,
$$\Pr\big(|X-E[X]|\ge a\big) \le \frac{\mathrm{Var}(X)}{a^2}.$$

:::

::: {.proof}

1. Apply @thm-generalised-markov to $Y=X-E[X]$ with $r=2$ and $c=a$: $\Pr(|X-E[X]|\ge a)\le E[(X-E[X])^2]/a^2$.

2. By definition $E[(X-E[X])^2]=\mathrm{Var}(X)$.

:::

Measuring the distance from the mean in standard deviations removes the variance from the bound.

::: {#prp-chebyshev-standard-deviations .proposition name="Chebyshev's inequality in standard deviations"}

If $\sigma=\sqrt{\mathrm{Var}(X)}>0$, then for every $k>0$,
$$\Pr\big(|X-E[X]|\ge k\sigma\big)\le\frac1{k^2}.$$

:::

::: {.proof}

Apply @thm-chebyshev-s-inequality with $a=k\sigma$:
$$\Pr\big(|X-E[X]|\ge k\sigma\big)\le\frac{\sigma^2}{k^2\sigma^2}=\frac1{k^2}.$$

:::

So at most $\frac14$ of the probability lies $2$ or more standard deviations from the mean, and at most $\frac19$ lies $3$ or more; for $k\le1$ the bound is at least $1$ and says nothing. These are upper bounds, not the actual probabilities, and they hold for every distribution with finite variance, not only the normal.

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

Markov needs only the mean but applies only to non-negative variables; Chebyshev uses the variance as well and usually gives a much better bound.
