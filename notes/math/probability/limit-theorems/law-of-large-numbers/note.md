---
title: "Law of Large Numbers"
sources: [cs70-17.3, cs70-17.4]
requires: [math/probability/limit-theorems/concentration-inequalities]
status: draft
---

<!-- Source: UC Berkeley CS 70, Fall 2020, Note 17 §§3-4 (cs70-17.3, cs70-17.4), own wording; split from concentration-inequalities 2026-12-07 (block ids unchanged). -->

A coin of unknown bias $p$ is tossed $n$ times and $\hat p$, the fraction of heads, is used as an estimate of $p$. The estimate has the right expectation, $E[\hat p]=p$, but no $n$ guarantees $|\hat p-p|\le\varepsilon$ with certainty, since all tosses can come up heads. Instead one asks for $\Pr(|\hat p-p|\le\varepsilon)\ge1-\delta$: an error larger than $\varepsilon$ has small probability $\delta$. Chebyshev's inequality (@thm-chebyshev-s-inequality) decides how large $n$ must be, and the same argument gives the law of large numbers.

::: {#prp-sample-mean .proposition name="Mean and variance of a sample mean"}

Let $X_1,\dots,X_n$ be independent with the same mean $\mu$ and the same variance $\sigma^2$, and let $\hat\mu=\frac1n(X_1+\cdots+X_n)$. Then
$$E[\hat\mu]=\mu,\qquad \mathrm{Var}(\hat\mu)=\frac{\sigma^2}n.$$

:::

::: {.proof}

1. By linearity, $E[\hat\mu]=\frac1n\cdot n\mu=\mu$.

2. By @thm-variance-of-an-independent-sum, applied $n-1$ times, $\mathrm{Var}(X_1+\cdots+X_n)=n\sigma^2$. (Each partial sum is a function of $X_1,\dots,X_{k}$ and so independent of $X_{k+1}$.)

3. For a constant $a$, $\mathrm{Var}(aX)=E[a^2X^2]-a^2E[X]^2=a^2\mathrm{Var}(X)$. With $a=\frac1n$, $\mathrm{Var}(\hat\mu)=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}n$.

:::

::: {#cor-coin-bias-sample-size .corollary name="How many tosses estimate a coin's bias"}

A coin shows heads with unknown probability $p$. Toss it $n$ times and let $\hat p$ be the fraction of heads. For $0<\varepsilon,\delta<1$, if
$$n\ge\frac1{4\varepsilon^2\delta},$$
then $\Pr(|\hat p-p|\ge\varepsilon)\le\delta$.

:::

::: {.proof}

1. Let $X_i$ indicate "toss $i$ is heads". The $X_i$ are independent with mean $p$ and variance $p(1-p)$ (@prp-standard-distributions-1-2 with $n=1$), and $\hat p$ is their sample mean.

2. By @prp-sample-mean and @thm-chebyshev-s-inequality,
   $$\Pr(|\hat p-p|\ge\varepsilon)\le\frac{\mathrm{Var}(\hat p)}{\varepsilon^2}=\frac{p(1-p)}{n\varepsilon^2}.$$

3. $p(1-p)\le\frac14$ for every $p$, because $\frac14-p(1-p)=\bigl(p-\frac12\bigr)^2\ge0$.

4. So the probability is at most $\frac1{4n\varepsilon^2}$, which is at most $\delta$ when $n\ge\frac1{4\varepsilon^2\delta}$.

:::

The same argument estimates the mean of any distribution from independent samples, now to within a relative error.

::: {#cor-mean-estimation-sample-size .corollary name="How many samples estimate a mean"}

Let $X_1,\dots,X_n$ be independent with the same mean $\mu>0$ and the same variance $\sigma^2$, and let $\hat\mu=\frac1n(X_1+\cdots+X_n)$. For $\varepsilon,\delta>0$, if
$$n\ge\frac{\sigma^2}{\mu^2}\cdot\frac1{\varepsilon^2\delta},$$
then $\Pr(|\hat\mu-\mu|\ge\varepsilon\mu)\le\delta$.

:::

::: {.proof}

1. By @prp-sample-mean, $E[\hat\mu]=\mu$ and $\mathrm{Var}(\hat\mu)=\frac{\sigma^2}n$.

2. By @thm-chebyshev-s-inequality with $a=\varepsilon\mu>0$,
   $$\Pr(|\hat\mu-\mu|\ge\varepsilon\mu)\le\frac{\sigma^2}{n\varepsilon^2\mu^2}.$$

3. The right side is at most $\delta$ exactly when $n\ge\frac{\sigma^2}{\mu^2}\cdot\frac1{\varepsilon^2\delta}$.

:::

The error is measured relative to $\mu$, since an error of $5$ is large for a mean of $100$ and negligible for a mean of $10000$. The bound then splits as
$$n\ge\Bigl(\frac\sigma\mu\Bigr)^2\cdot\frac1{\varepsilon^2\delta},$$
the squared *coefficient of variation* $\sigma/\mu$ (the spread of the distribution relative to its mean) times a factor set by the accuracy required. A very spread-out distribution, such as personal wealth, where a few extreme values dominate the mean, needs a huge sample (@exm-spread-and-sample-size). Chebyshev's inequality gives a sufficient sample size, not the least one; Chernoff bounds (@thm-chernoff-bound) and the central limit theorem (@thm-central-limit-theorem) give much smaller ones.

## The law of large numbers

::: {#thm-law-of-large-numbers .theorem name="Law of large numbers"}

Let $X_1,X_2,\dots$ be i.i.d. random variables with finite mean $\mu$ and finite variance $\sigma^2$, and let $S_n=X_1+\cdots+X_n$. Then for every $\varepsilon>0$,
$$\Pr\Bigl(\Bigl|\frac{S_n}n-\mu\Bigr|<\varepsilon\Bigr)\to1\qquad\text{as } n\to\infty.$$

:::

::: {.proof}

1. By @prp-sample-mean, $\frac{S_n}n$ has mean $\mu$ and variance $\frac{\sigma^2}n$.

2. By @thm-chebyshev-s-inequality, $\Pr\bigl(|\frac{S_n}n-\mu|\ge\varepsilon\bigr)\le\frac{\sigma^2}{n\varepsilon^2}$, which tends to $0$ as $n\to\infty$.

3. The event in the theorem is the complement, so its probability is at least $1-\frac{\sigma^2}{n\varepsilon^2}$ and tends to $1$ (@prp-complement).

:::

::: {#fig-concentration-inequalities-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (8.4,0) node[lab, right] {$n$};
\draw[->] (0,0) -- (0,2.6) node[lab, above] {$\overline X_n$};
\draw[emph] (0.02,2.40) -- (0.10,0.96) -- (0.18,0.80) -- (0.26,1.11) -- (0.34,0.99) -- (0.42,0.91) -- (0.50,1.06) -- (0.58,1.24) -- (0.66,1.16) -- (0.74,1.17) -- (0.82,1.11) -- (0.90,1.17) -- (0.98,1.18) -- (1.06,1.18) -- (1.14,1.22) -- (1.22,1.22) -- (1.30,1.22) -- (1.38,1.25) -- (1.46,1.28) -- (1.54,1.28) -- (1.62,1.30) -- (1.70,1.30) -- (1.78,1.29) -- (1.86,1.29) -- (1.94,1.34) -- (2.02,1.33) -- (2.10,1.33) -- (2.18,1.32) -- (2.26,1.32) -- (2.34,1.29) -- (2.42,1.31) -- (2.50,1.31) -- (2.58,1.30) -- (2.66,1.30) -- (2.74,1.28) -- (2.82,1.31) -- (2.90,1.32) -- (2.98,1.32) -- (3.06,1.30) -- (3.14,1.30) -- (3.22,1.30) -- (3.30,1.29) -- (3.38,1.26) -- (3.46,1.25) -- (3.54,1.23) -- (3.62,1.21) -- (3.70,1.21) -- (3.78,1.18) -- (3.86,1.18) -- (3.94,1.18) -- (4.02,1.18) -- (4.10,1.18) -- (4.18,1.19) -- (4.26,1.19) -- (4.34,1.19) -- (4.42,1.18) -- (4.50,1.19) -- (4.58,1.18) -- (4.66,1.19) -- (4.74,1.21) -- (4.82,1.20) -- (4.90,1.21) -- (4.98,1.21) -- (5.06,1.22) -- (5.14,1.23) -- (5.22,1.23) -- (5.30,1.21) -- (5.38,1.23) -- (5.46,1.24) -- (5.54,1.23) -- (5.62,1.22) -- (5.70,1.22) -- (5.78,1.22) -- (5.86,1.20) -- (5.94,1.20) -- (6.02,1.20) -- (6.10,1.18) -- (6.18,1.17) -- (6.26,1.18) -- (6.34,1.18) -- (6.42,1.19) -- (6.50,1.19) -- (6.58,1.17) -- (6.66,1.18) -- (6.74,1.18) -- (6.82,1.17) -- (6.90,1.17) -- (6.98,1.16) -- (7.06,1.15) -- (7.14,1.15) -- (7.22,1.14) -- (7.30,1.14) -- (7.38,1.15) -- (7.46,1.15) -- (7.54,1.15) -- (7.62,1.16) -- (7.70,1.17) -- (7.78,1.17) -- (7.86,1.17) -- (7.94,1.17);
\draw[hl] (0.02,0.00) -- (0.10,0.00) -- (0.18,0.27) -- (0.26,0.74) -- (0.34,0.85) -- (0.42,0.91) -- (0.50,1.06) -- (0.58,1.08) -- (0.66,1.02) -- (0.74,0.97) -- (0.82,1.05) -- (0.90,1.07) -- (0.98,1.03) -- (1.06,1.09) -- (1.14,1.09) -- (1.22,1.10) -- (1.30,1.11) -- (1.38,1.15) -- (1.46,1.12) -- (1.54,1.09) -- (1.62,1.07) -- (1.70,1.02) -- (1.78,1.00) -- (1.86,0.98) -- (1.94,1.04) -- (2.02,1.05) -- (2.10,1.03) -- (2.18,1.01) -- (2.26,0.98) -- (2.34,0.98) -- (2.42,1.03) -- (2.50,1.04) -- (2.58,1.00) -- (2.66,0.99) -- (2.74,1.00) -- (2.82,1.02) -- (2.90,1.03) -- (2.98,1.03) -- (3.06,1.04) -- (3.14,1.07) -- (3.22,1.06) -- (3.30,1.06) -- (3.38,1.07) -- (3.46,1.05) -- (3.54,1.04) -- (3.62,1.06) -- (3.70,1.08) -- (3.78,1.08) -- (3.86,1.07) -- (3.94,1.07) -- (4.02,1.06) -- (4.10,1.05) -- (4.18,1.06) -- (4.26,1.05) -- (4.34,1.06) -- (4.42,1.08) -- (4.50,1.07) -- (4.58,1.08) -- (4.66,1.08) -- (4.74,1.08) -- (4.82,1.09) -- (4.90,1.08) -- (4.98,1.09) -- (5.06,1.09) -- (5.14,1.09) -- (5.22,1.10) -- (5.30,1.10) -- (5.38,1.12) -- (5.46,1.11) -- (5.54,1.10) -- (5.62,1.11) -- (5.70,1.12) -- (5.78,1.14) -- (5.86,1.12) -- (5.94,1.12) -- (6.02,1.12) -- (6.10,1.10) -- (6.18,1.10) -- (6.26,1.10) -- (6.34,1.10) -- (6.42,1.10) -- (6.50,1.10) -- (6.58,1.09) -- (6.66,1.09) -- (6.74,1.08) -- (6.82,1.06) -- (6.90,1.06) -- (6.98,1.07) -- (7.06,1.08) -- (7.14,1.09) -- (7.22,1.09) -- (7.30,1.09) -- (7.38,1.11) -- (7.46,1.11) -- (7.54,1.11) -- (7.62,1.11) -- (7.70,1.11) -- (7.78,1.12) -- (7.86,1.11) -- (7.94,1.11);
\draw[faint, dashed] (0,1.2) -- (8.1,1.2);
\draw (0,1.2) -- (-0.08,1.2) node[tick, left] {$\tfrac12$};
\draw (0,2.4) -- (-0.08,2.4) node[tick, left] {$1$};
\draw (8,0) -- (8,-0.08) node[tick, below] {$400$};
\end{tikzpicture}
\end{center}
```

Running proportions of heads in two sequences of $400$ fair tosses. Both settle near $\tfrac12$, as the weak law of large numbers predicts.

:::

Averaging many independent observations smooths out their fluctuations, so any fixed deviation of the average from the mean, however small, becomes unlikely. The theorem also holds without a finite variance, but that proof needs more advanced tools.
