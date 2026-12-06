---
title: "Geometric Distribution"
sources: [fit1058-cn-10.10, cs70-19.1.1]
requires: [math/probability/random-variables/variance]
aliases: [math/probability/geometric-distribution, math/probability/discrete/geometric-distribution]   # old ids (moved)
status: draft
---

<!-- Split from math/probability/standard-distributions on 2026-11-16 (SPEC §2.6); block ids unchanged. Migrated from 1058note notes/chapters/09-probability.tex. Rewritten 2026-12-07 in review after CS 70 (Fall 2020) Note 19 §1, in our own words; remarks turned into prose, FIT1058-only example removed (owner-approved). The proof follows CS 70 Note 19 (cs70-19.1.1). -->

Toss a biased coin until the first head: how long do we wait? The same question arises for the number of retransmissions of a packet before it gets through, or the number of shots before one hits the target.

::: {#def-geometric-distribution .definition name="Geometric distribution"}

$X\sim\mathrm{Geom}(p)$ is the number of independent Bernoulli trials, each with success probability $p$, up to and including the first success:
$$\Pr(X=k) = (1-p)^{k-1}p, \qquad k=1,2,3,\dots$$

:::

The event $X=k$ is $k-1$ failures followed by a success. Each bar in the figure is $1-p$ times the one before, and the probabilities add up to $p\sum_{k\ge1}(1-p)^{k-1}=\frac p{1-(1-p)}=1$. Some books count the failures *before* the first success instead, which is $X-1$, so check which convention is meant.

::: {#fig-geometric-distribution-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (8.4,0) node[lab, right] {$k$};
\draw[->] (0.15,0) -- (0.15,2.4) node[lab, above] {$\Pr(X=k)$};
\foreach \k/\h in {1/1.8,2/1.26,3/0.882,4/0.617,5/0.432,6/0.302,7/0.212,8/0.148,9/0.104,10/0.073} {\fill[primaryStrong] ({0.75*\k-0.225},0) rectangle ({0.75*\k+0.225},\h); \node[tick, below] at ({0.75*\k},0) {$\k$};}
\draw (0.21,1.8) -- (0.09,1.8) node[tick, left] {$p$};
\end{tikzpicture}
\end{center}
```

The probabilities of $\operatorname{Geom}(0.3)$ decrease geometrically: each bar is $0.7$ times the previous one, starting from $\Pr(X=1)=p=0.3$.

:::

::: {#prp-standard-distributions-1-4 .proposition}

If $X\sim\mathrm{Geom}(p)$, then $E[X] = \dfrac1p$ and $\mathrm{Var}(X)=\dfrac{1-p}{p^2}$.

:::

::: {.proof}

Write $q=1-p$, so $0\le q<1$.

1. **Tails.** For $i\ge1$, the event $X\ge i$ means that the first $i-1$ trials all fail. The trials are independent, so
   $$\Pr(X\ge i)=q^{\,i-1}.$$

2. **Tail sum formula.** If $X$ takes values in $\{1,2,3,\dots\}$, then $E[X]=\sum_{i\ge1}\Pr(X\ge i)$. Indeed, write $j=\sum_{i=1}^{j}1$ and swap the order of summation (@exm-swapping-the-order-of-a):
   $$E[X]=\sum_{j\ge1}j\Pr(X=j)=\sum_{j\ge1}\sum_{i=1}^{j}\Pr(X=j)=\sum_{i\ge1}\sum_{j\ge i}\Pr(X=j)=\sum_{i\ge1}\Pr(X\ge i).$$
   All terms are non-negative, so swapping the order of an infinite double sum does not change its value.

3. **Expectation.** By steps 1–2 and @thm-convergence-condition (with ratio $q$, $|q|<1$),
   $$E[X]=\sum_{i\ge1}q^{\,i-1}=\frac1{1-q}=\frac1p.$$

4. **Second moment.** In the same way, write $j^2=\sum_{i=1}^{j}(2i-1)$ (the sum of the first $j$ odd numbers) and swap the order of summation:
   $$E[X^2]=\sum_{j\ge1}j^2\Pr(X=j)=\sum_{i\ge1}(2i-1)\Pr(X\ge i)=2\sum_{i\ge1}i\,q^{\,i-1}-\sum_{i\ge1}q^{\,i-1}.$$

5. **The remaining series.** By @def-geometric-distribution,
   $$E[X]=\sum_{i\ge1}i\,q^{\,i-1}p,$$
   so $\sum_{i\ge1}i\,q^{\,i-1}=\frac{E[X]}p=\frac1{p^2}$. In particular this series converges. Together with $\sum_{i\ge1}q^{\,i-1}=\frac1p$ from step 3,
   $$E[X^2]=\frac2{p^2}-\frac1p.$$

6. **Variance.** By @prp-expectation-and-variance-1,
   $$\mathrm{Var}(X)=E[X^2]-E[X]^2=\frac2{p^2}-\frac1p-\frac1{p^2}=\frac{1-p}{p^2}.$$

:::

There is a quicker way to see $E[X]=\frac1p$. If the first trial succeeds, $X=1$. If it fails, one trial is used up and the process starts afresh, so on average $1+E[X]$ trials are needed in total. Hence
$$E[X]=p\cdot1+(1-p)\bigl(1+E[X]\bigr),$$
which gives $pE[X]=1$. This argument assumes that $E[X]$ is finite, which the proof above shows. Starting afresh is the *memoryless* property: given that the first $t$ trials have all failed, the number of further trials is again $\mathrm{Geom}(p)$, so past failures do not make success “due”.
