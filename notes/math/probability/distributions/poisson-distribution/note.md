---
title: "Poisson Distribution"
sources: [fit1058-cn-10.9, cs70-19.2.1, cs70-19.2.2]
requires: [math/probability/distributions/binomial-distribution]
aliases: [math/probability/poisson-distribution, math/probability/discrete/poisson-distribution]   # old ids (moved)
status: draft
---

<!-- Split from math/probability/standard-distributions on 2026-11-16 (SPEC §2.6); block ids unchanged. Migrated from 1058note notes/chapters/09-probability.tex. Rewritten 2026-12-07 in review after CS 70 (Fall 2020) Note 19 §2, in our own words; remarks turned into prose, FIT1058-only example removed (owner-approved). Proofs follow CS 70 Note 19 (cs70-19.2.1, cs70-19.2.2). -->

A Geiger counter clicks at some average rate, yet the actual number of clicks in a minute fluctuates. The Poisson distribution says that this average alone fixes the whole distribution of the count.

::: {#def-poisson-distribution .definition name="Poisson distribution"}

$X\sim\mathrm{Poisson}(\mu)$, for a parameter $\mu>0$, means
$$\Pr(X=k) = \frac{e^{-\mu}\mu^k}{k!}, \qquad k=0,1,2,\dots$$

:::

It counts events that happen independently at random times, at a steady average rate, during a fixed interval: phone calls to an exchange, radioactive emissions, typos on a page. The parameter $\mu$ is the average number of events in the interval.

::: {#prp-standard-distributions-1-3 .proposition}

If $X\sim\mathrm{Poisson}(\mu)$, then $E[X]=\mu$ and $\mathrm{Var}(X)=\mu$.

:::

::: {.proof}

1. We use the exponential series from calculus: for every real $x$,
   $$e^{x}=\sum_{j=0}^{\infty}\frac{x^j}{j!}.$$
   With $x=\mu$ it shows that the probabilities in @def-poisson-distribution add up to $e^{-\mu}e^{\mu}=1$.

2. By @def-expectation,
   $$E[X]=\sum_{k=0}^{\infty}k\,\frac{e^{-\mu}\mu^k}{k!}.$$
   The term $k=0$ is $0$, and for $k\ge1$ we have $\frac{k}{k!}=\frac1{(k-1)!}$.

3. Substituting $j=k-1$,
   $$E[X]=\mu e^{-\mu}\sum_{k=1}^{\infty}\frac{\mu^{k-1}}{(k-1)!}=\mu e^{-\mu}\sum_{j=0}^{\infty}\frac{\mu^{j}}{j!}=\mu e^{-\mu}e^{\mu}=\mu.$$

4. In the same way, the terms $k=0,1$ of $E[X(X-1)]$ are $0$, and for $k\ge2$ we have $\frac{k(k-1)}{k!}=\frac1{(k-2)!}$. With $j=k-2$,
   $$E[X(X-1)]=\sum_{k=2}^{\infty}k(k-1)\frac{e^{-\mu}\mu^k}{k!}=\mu^2e^{-\mu}\sum_{j=0}^{\infty}\frac{\mu^j}{j!}=\mu^2.$$

5. All terms in these series are non-negative and the series converge, so they may be added term by term. Since $X^2=X(X-1)+X$, this gives
   $$E[X^2]=E[X(X-1)]+E[X]=\mu^2+\mu.$$

6. By @prp-expectation-and-variance-1,
   $$\mathrm{Var}(X)=E[X^2]-E[X]^2=\mu^2+\mu-\mu^2=\mu.$$

:::

::: {#thm-poisson-as-a-limit-of .theorem name="Poisson as a limit of binomial"}

Fix $\mu>0$. As $n\to\infty$ with $p=\mu/n$,
$$\binom{n}{k}p^k(1-p)^{n-k} \to \frac{e^{-\mu}\mu^k}{k!}.$$

:::

::: {.proof}

1. Fix $k\ge0$ and take $n>\max(k,\mu)$, so that $0<p=\mu/n<1$. Since $\binom nk=\frac{n(n-1)\cdots(n-k+1)}{k!}$ and $p^k=\frac{\mu^k}{n^k}$,
   $$\binom{n}{k}p^k(1-p)^{n-k}=\frac{\mu^k}{k!}\cdot\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\Bigl(1-\frac\mu n\Bigr)^{n}\cdot\Bigl(1-\frac\mu n\Bigr)^{-k}.$$

2. The second factor is a product of the $k$ factors $1-\frac in$ for $i=0,\dots,k-1$:
   $$\frac{n(n-1)\cdots(n-k+1)}{n^k}=\prod_{i=0}^{k-1}\Bigl(1-\frac in\Bigr).$$
   Each factor tends to $1$ as $n\to\infty$. There are $k$ of them and $k$ does not depend on $n$, so the product tends to $1$.

3. Since $1-\frac\mu n\to1$ and the exponent $-k$ is fixed, $\bigl(1-\frac\mu n\bigr)^{-k}\to1$.

4. By the standard limit $\bigl(1+\frac xn\bigr)^n\to e^{x}$ with $x=-\mu$, we get $\bigl(1-\frac\mu n\bigr)^n\to e^{-\mu}$.

5. The limit of a product of finitely many convergent factors is the product of their limits. So the left side tends to
   $$\frac{\mu^k}{k!}\cdot1\cdot e^{-\mu}\cdot1=\frac{e^{-\mu}\mu^k}{k!}.$$

:::

So $\mathrm{Bin}(n,p)$ with $n$ large, $p$ small and $np$ moderate is well approximated by $\mathrm{Poisson}(np)$: many trials, each with a small chance of a rare event.

::: {#fig-poisson-distribution-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (-0.4,0) -- (6.6,0) node[lab, right] {$k$};
\draw[->] (-0.3,0) -- (-0.3,2.6) node[lab, above] {probability};
\foreach \k/\a/\b in {0/1.083/0.973,1/2.165/2.161,2/2.165/2.281,3/1.444/1.521,4/0.722/0.718,5/0.289/0.255,6/0.096/0.071,7/0.027/0.016,8/0.007/0.003} {\fill[primaryStrong] ({0.75*\k-0.225},0) rectangle ({0.75*\k+0.225},\a); \node[hl dot] at ({0.75*\k},\b) {}; \node[tick, below] at ({0.75*\k},0) {$\k$};}
\draw (-0.24,0.800) -- (-0.36,0.800) node[tick, left] {$0.1$};
\draw (-0.24,1.600) -- (-0.36,1.600) node[tick, left] {$0.2$};
\fill[primaryStrong] (4.4,2.3) rectangle (4.6,2.5); \node[lab, right] at (4.6,2.4) {$\operatorname{Poisson}(2)$};
\node[hl dot] at (4.5,2.0) {}; \node[lab, right] at (4.6,2.0) {$\operatorname{Bin}(20,0.1)$};
\end{tikzpicture}
\end{center}
```

$\operatorname{Bin}(20,0.1)$ (dots) against its Poisson limit with the same mean $\mu=np=2$ (bars). Already for $n=20$ the two are close (@thm-poisson-as-a-limit-of).

:::

::: {#thm-sum-of-poissons .theorem name="Sum of independent Poisson variables"}

If $X\sim\mathrm{Poisson}(\lambda)$ and $Y\sim\mathrm{Poisson}(\mu)$ are independent, then $X+Y\sim\mathrm{Poisson}(\lambda+\mu)$.

:::

::: {.proof}

1. Fix $k\ge0$. Both variables take values in $\{0,1,2,\dots\}$, so $X+Y=k$ is the disjoint union of the events $X=j,\ Y=k-j$ for $j=0,\dots,k$.

2. By independence (@def-independent-random-variables),
   $$\Pr(X+Y=k)=\sum_{j=0}^{k}\frac{e^{-\lambda}\lambda^j}{j!}\cdot\frac{e^{-\mu}\mu^{k-j}}{(k-j)!}=\frac{e^{-(\lambda+\mu)}}{k!}\sum_{j=0}^{k}\binom kj\lambda^j\mu^{k-j}.$$

3. By the binomial theorem (@thm-binomial-theorem) the sum is $(\lambda+\mu)^k$, so $\Pr(X+Y=k)=\dfrac{e^{-(\lambda+\mu)}(\lambda+\mu)^k}{k!}$.

:::

By induction, a sum of $n$ independent Poisson variables with parameters $\lambda_1,\dots,\lambda_n$ is $\mathrm{Poisson}(\lambda_1+\cdots+\lambda_n)$: calls arriving independently at two exchanges at average rates $2$ and $3$ per minute add up to a Poisson stream at rate $5$.
