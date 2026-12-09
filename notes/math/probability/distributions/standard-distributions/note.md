---
title: "Summary of Distributions"
sources: []
requires: [math/probability/distributions/uniform-distribution, math/probability/distributions/hypergeometric-distribution, math/probability/distributions/poisson-distribution, math/probability/distributions/multinomial-distribution, math/probability/distributions/negative-binomial-distribution, math/probability/distributions/lognormal-distribution, math/probability/distributions/gamma-distribution]
aliases: [math/probability/standard-distributions, math/probability/discrete/standard-distributions, math/probability/continuous/standard-distributions]   # old ids (moved)
status: draft
---

<!-- Overview of the standard distributions. Started after the split of 2026-11-16 (SPEC §2.6); expanded on 2026-11-17 to all discrete and continuous distributions in these notes and moved to the end of the continuous branch. The comparison is our own; no external source. Reviewed 2026-12-07: shapes figure dropped. 2026-12-09: retitled; multinomial, negative binomial, gamma and lognormal added to the tables and the diagram. -->

Most of the standard distributions come from a few experiments with coin tosses and waiting times. Each has its own note; the tables below put them side by side, and the diagram shows how they arise from each other.

## Discrete distributions

|  | values | $E[X]$ | $\mathrm{Var}(X)$ | $X$ is |
|---|---|---|---|---|
| $\mathrm{Unif}(a,b)$ (@def-discrete-uniform-distribution) | $a,\dots,b$ | $\frac{a+b}2$ | $\frac{(b-a+1)^2-1}{12}$ | one of $a,\dots,b$, all equally likely |
| $\mathrm{Bernoulli}(p)$ (@def-bernoulli-distribution) | $0,1$ | $p$ | $p(1-p)$ | $1$ if a single trial succeeds |
| $\mathrm{Bin}(n,p)$ (@def-binomial-distribution) | $0,\dots,n$ | $np$ | $np(1-p)$ | the number of successes in $n$ independent trials |
| $\mathrm{Hypergeometric}(N,B,n)$ (@def-hypergeometric-distribution) | $0,\dots,n$ | $n\frac BN$ | $n\frac BN\bigl(1-\frac BN\bigr)\frac{N-n}{N-1}$ | the number of black balls in $n$ draws without replacement |
| $\mathrm{Poisson}(\mu)$ (@def-poisson-distribution) | $0,1,2,\dots$ | $\mu$ | $\mu$ | the number of events in an interval, at a steady rate |
| $\mathrm{Geom}(p)$ (@def-geometric-distribution) | $1,2,3,\dots$ | $\frac1p$ | $\frac{1-p}{p^2}$ | the number of trials up to the first success |
| $\mathrm{NegBin}(k,p)$ (@def-negative-binomial) | $k,k+1,\dots$ | $\frac kp$ | $\frac{k(1-p)}{p^2}$ | the number of trials up to the $k$-th success |
| $\mathrm{Multinomial}(n;p)$ (@def-multinomial-distribution) | $N_i\in\{0,\dots,n\}$, $\sum_iN_i=n$ | $E[N_i]=np_i$ | $np_i(1-p_i)$ | the counts of $k$ outcomes in $n$ independent trials |

## Continuous distributions

|  | density | $E[X]$ | $\mathrm{Var}(X)$ | $X$ is |
|---|---|---|---|---|
| $U[a,b]$ (@def-continuous-uniform-distribution) | $\frac1{b-a}$ | $\frac{a+b}2$ | $\frac{(b-a)^2}{12}$ | a uniformly random point of $[a,b]$ |
| $\mathrm{Exp}(\lambda)$ (@def-exponential-distribution) | $\lambda e^{-\lambda x}$ | $\frac1\lambda$ | $\frac1{\lambda^2}$ | a waiting time at a constant rate |
| $N(\mu,\sigma^2)$ (@def-normal-distribution) | $\frac1{\sqrt{2\pi\sigma^2}}e^{-(x-\mu)^2/(2\sigma^2)}$ | $\mu$ | $\sigma^2$ | approximately, a sum of many independent effects |
| $\mathrm{Lognormal}(\mu,\sigma^2)$ (@def-lognormal) | $\frac1{x\sigma\sqrt{2\pi}}e^{-(\log x-\mu)^2/(2\sigma^2)}$ | $e^{\mu+\sigma^2/2}$ | $e^{2\mu+\sigma^2}(e^{\sigma^2}-1)$ | $e^Y$ with $Y$ normal: a product of many positive effects |
| $\mathrm{Gamma}(\alpha,\lambda)$ (@def-gamma-distribution) | $\frac{\lambda^\alpha x^{\alpha-1}e^{-\lambda x}}{\Gamma(\alpha)}$ | $\frac\alpha\lambda$ | $\frac\alpha{\lambda^2}$ | for $\alpha=n$, the sum of $n$ independent $\mathrm{Exp}(\lambda)$ waiting times |

The variance of $U[a,b]$ follows from @prp-continuous-uniform-mean-variance by shifting: $U[a,b]$ is $a$ plus $U[0,b-a]$. The mean and variance of the hypergeometric distribution are @prp-hypergeometric-mean-variance; those of the negative binomial, multinomial, lognormal and gamma distributions are @thm-negative-binomial-moments, @prp-multinomial-marginals, @prp-lognormal-moments and @prp-gamma-properties.

## How they are related

::: {#fig-standard-distributions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (dun) at (1.9,4.8) {$\mathrm{Unif}\{a,\dots,b\}$};
\node[box] (mul) at (5.7,4.8) {Multinomial};
\node[box] (nb) at (-5.7,2.4) {$\mathrm{NegBin}(k,p)$};
\node[box] (geo) at (-1.9,2.4) {$\mathrm{Geom}(p)$};
\node[box] (bern) at (1.9,2.4) {Bernoulli$(p)$};
\node[box] (hyp) at (5.7,2.4) {Hypergeometric};
\node[box] (cun) at (-5.7,0) {$U[0,1]$};
\node[box] (exp) at (-1.9,0) {$\mathrm{Exp}(\lambda)$};
\node[box] (bin) at (1.9,0) {$\mathrm{Bin}(n,p)$};
\node[box] (poi) at (5.7,0) {$\mathrm{Poisson}(np)$};
\node[box] (gam) at (-5.7,-2.4) {$\mathrm{Gamma}(\alpha,\lambda)$};
\node[hl box] (nor) at (1.9,-2.4) {$N(\mu,\sigma^2)$};
\node[box] (lgn) at (5.7,-2.4) {Lognormal};
\draw[->] (dun) -- node[edge label] {$\{0,1\}$} (bern);
\draw[->] (mul) -- node[edge label, pos=0.25] {one count} (bin);
\draw[->] (bern) -- node[edge label] {sum of $n$} (bin);
\draw[->] (bern) -- node[edge label] {first success} (geo);
\draw[->] (geo) -- node[edge label] {sum of $k$} (nb);
\draw[->] (geo) -- node[edge label] {time step $\to0$} (exp);
\draw[->] (cun) -- node[edge label] {$-\frac1\lambda\log U$} (exp);
\draw[->] (exp) -- node[edge label] {sum of $n$} (gam);
\draw[->] (hyp) -- node[edge label] {$N\to\infty$} (bin);
\draw[->] (bin) -- node[edge label, below=3pt, align=center] {$n\to\infty$\\$np$ fixed} (poi);
\draw[->] (bin) -- node[edge label] {CLT} (nor);
\draw[->] (poi) -- node[edge label] {$\mu\to\infty$} (nor);
\draw[->] (nor) -- node[edge label] {sum of squares ($\chi^2$)} (gam);
\draw[->] (nor) -- node[edge label] {$e^Y$} (lgn);
\end{tikzpicture}
\end{center}
```

How the standard distributions arise from each other. An arrow is an exact construction (a sum, a waiting time) or a limit.

:::

- **Sums of Bernoulli trials.** $\mathrm{Bin}(n,p)$ is the sum of $n$ independent $\mathrm{Bernoulli}(p)$ variables, and $\mathrm{Geom}(p)$ is the number of them up to the first success.
- **Counting several outcomes.** $\mathrm{Unif}\{0,1\}$ is $\mathrm{Bernoulli}(\tfrac12)$. With $k$ outcomes per trial the counts form a $\mathrm{Multinomial}(n;p)$ vector, and each single count $N_i$ is $\mathrm{Bin}(n,p_i)$ (@prp-multinomial-marginals).
- **Waiting for several successes.** $\mathrm{NegBin}(k,p)$ is the sum of $k$ independent $\mathrm{Geom}(p)$ waits (@thm-negative-binomial-moments), and in continuous time $\mathrm{Gamma}(n,\lambda)$ is the sum of $n$ independent $\mathrm{Exp}(\lambda)$ waits (@thm-gamma-additivity, @exm-erlang); $\mathrm{Gamma}(1,\lambda)=\mathrm{Exp}(\lambda)$.
- **From a uniform to an exponential.** If $U\sim U[0,1]$ and $\lambda>0$, then for $x\ge0$
  $$P\bigl(-\tfrac1\lambda\log U>x\bigr)=P\bigl(\log U<-\lambda x\bigr)=P\bigl(U<e^{-\lambda x}\bigr)=e^{-\lambda x},$$
  so $-\frac1\lambda\log U\sim\mathrm{Exp}(\lambda)$.
- **With and without replacement.** For $N$ much larger than $n$, the factor $\frac{N-n}{N-1}$ is close to $1$, and $\mathrm{Hypergeometric}(N,B,n)\approx\mathrm{Bin}(n,\frac BN)$ (@sec-math-probability-distributions-hypergeometric-distribution).
- **Rare events.** For large $n$ and small $p$, $\mathrm{Bin}(n,p)\approx\mathrm{Poisson}(np)$ (@thm-poisson-as-a-limit-of).
- **Discrete to continuous time.** Geometric waiting times with success probability $\lambda\delta$ per step of length $\delta$ tend to $\mathrm{Exp}(\lambda)$ (@prp-exponential-geometric-limit).
- **Many small effects.** By the central limit theorem (@thm-central-limit-theorem), a standardized sum of many i.i.d. variables is close to $N(0,1)$. So $\mathrm{Bin}(n,p)$ for large $n$, and $\mathrm{Poisson}(\mu)$ for large $\mu$ (a sum of $\mu$ independent $\mathrm{Poisson}(1)$ variables when $\mu$ is a whole number, @thm-sum-of-poissons), are close to normal.
- **Transforming the normal.** If $Y\sim N(\mu,\sigma^2)$ then $e^Y$ is lognormal (@def-lognormal); if $Z_1,\dots,Z_k$ are independent $N(0,1)$ then $Z_1^2+\dots+Z_k^2\sim\mathrm{Gamma}(k/2,1/2)$, the chi-squared distribution (@prp-chi-square-gamma).
- **Memorylessness.** Among these, only the geometric (discrete) and the exponential (continuous) distributions are memoryless (@prp-exponential-memoryless).
- **Shape.** Binomial, hypergeometric and both uniforms are bounded; Poisson, geometric, negative binomial, exponential, gamma and lognormal have no upper limit (the last three take only positive values); the normal is unbounded in both directions.
