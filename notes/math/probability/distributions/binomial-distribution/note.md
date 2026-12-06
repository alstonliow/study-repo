---
title: "Binomial Distribution"
sources: [fit1058-cn-10.8, cs70-13.3.1, cs70-15.2]
requires: [math/probability/random-variables/variance, math/combinatorics/foundations/combinations]
aliases: [math/probability/binomial-distribution, math/probability/discrete/binomial-distribution]   # old ids (moved)
status: draft
---

<!-- Split from math/probability/standard-distributions on 2026-11-16 (SPEC §2.6); block ids unchanged. Migrated from 1058note notes/chapters/09-probability.tex. Rewritten 2026-12-07 in review after CS 70 (Fall 2020) Note 15 §2 (binomial distribution), in our own words; remarks turned into prose, FIT1058-only example removed (owner-approved). -->

In $n$ independent tosses of a biased coin, how many heads do we get? The same count models the packets that survive a noisy channel, where each of $n+k$ packets is lost independently with some probability. The single toss comes first.

::: {#def-bernoulli-trial .definition name="Bernoulli trial"}

A *Bernoulli trial* is a random experiment with two outcomes, “success” with probability $p$ and “failure” with probability $1-p$.

:::

::: {#def-bernoulli-distribution .definition name="Bernoulli distribution"}

$X\sim\mathrm{Bernoulli}(p)$, for $0\le p\le1$, means that $X$ takes only the values $0$ and $1$, with
$$\Pr(X=1)=p,\qquad \Pr(X=0)=1-p.$$
It records the outcome of one Bernoulli trial: $1$ for success, $0$ for failure.

:::

::: {#def-binomial-distribution .definition name="Binomial distribution"}

$X\sim\mathrm{Bin}(n,p)$ is the number of successes in $n$ independent Bernoulli trials, each with success probability $p$:
$$\Pr(X=k) = \binom{n}{k}p^k(1-p)^{n-k}, \qquad k=0,1,\dots,n.$$

:::

The formula counts outcomes. Each sequence with exactly $k$ successes has probability $p^k(1-p)^{n-k}$ by independence, and there are $\binom nk$ such sequences, one for each choice of which $k$ trials succeed (@sec-math-combinatorics-foundations-combinations); @exm-biased-coin-tosses works this out for four tosses. Since the probabilities add up to $1$, $\sum_{k=0}^{n}\binom nk p^k(1-p)^{n-k}=1$, which is the binomial theorem (@thm-binomial-theorem) for $a=p$, $b=1-p$.

::: {#fig-binomial-distribution-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (-0.4,0) -- (8.3,0) node[lab, right] {$k$};
\draw[->] (-0.3,0) -- (-0.3,2.4) node[lab, above] {$\Pr(X=k)$};
\foreach \k/\h in {0/0.226,1/0.968,2/1.868,3/2.135,4/1.601,5/0.823,6/0.294,7/0.072,8/0.012,9/0.001} {\fill[primaryStrong] ({0.75*\k-0.225},0) rectangle ({0.75*\k+0.225},\h); \node[tick, below] at ({0.75*\k},0) {$\k$};}
\node[tick, below] at (7.5,0) {$10$};
\draw (-0.24,0.800) -- (-0.36,0.800) node[tick, left] {$0.1$};
\draw (-0.24,1.600) -- (-0.36,1.600) node[tick, left] {$0.2$};
\end{tikzpicture}
\end{center}
```

The probabilities of $\operatorname{Bin}(10,0.3)$. They peak near the mean $np=3$; the largest is $\Pr(X=3)\approx0.27$.

:::

::: {#prp-standard-distributions-1-2 .proposition}

If $X\sim\mathrm{Bin}(n,p)$, then $E[X] = np$ and $\mathrm{Var}(X) = np(1-p)$.

:::

::: {.proof}

1. For $i=1,\dots,n$ let $X_i=1$ if trial $i$ succeeds and $X_i=0$ otherwise. Then $X$ counts the successes, so
   $$X=X_1+X_2+\cdots+X_n.$$

2. Each $X_i$ takes the value $1$ with probability $p$ and $0$ with probability $1-p$, so $E[X_i]=1\cdot p+0\cdot(1-p)=p$.

3. By @thm-linearity-of-expectation, applied $n-1$ times,
   $$E[X]=E[X_1]+\cdots+E[X_n]=np.$$

4. For the variance, expand the square:
   $$X^2=\sum_{i=1}^n X_i^2+\sum_{i\ne j}X_iX_j.$$
   The second sum has $n(n-1)$ ordered pairs $(i,j)$ with $i\ne j$.

5. Since $X_i\in\{0,1\}$, we have $X_i^2=X_i$, so $E[X_i^2]=p$.

6. For $i\ne j$, trials $i$ and $j$ are independent, so $X_i$ and $X_j$ are independent random variables. By @thm-expectation-of-product, $E[X_iX_j]=E[X_i]\,E[X_j]=p^2$.

7. By linearity, steps 4–6 give
   $$E[X^2]=np+n(n-1)p^2.$$

8. By @prp-expectation-and-variance-1,
   $$\mathrm{Var}(X)=E[X^2]-E[X]^2=np+n(n-1)p^2-n^2p^2=np-np^2=np(1-p).$$

:::
