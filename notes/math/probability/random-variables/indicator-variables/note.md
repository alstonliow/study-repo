---
title: "Indicator Variables and Linearity"
sources: [cs70-15.4.2, cs70-15.4.3]
requires: [math/probability/random-variables/expectation-and-variance, math/combinatorics/foundations/derangements]
aliases: [math/probability/indicator-variables, math/probability/discrete/indicator-variables]   # old ids (moved)
status: draft
---

<!-- Rewritten 2026-12-06 in review after CS 70 (Fall 2020) Note 15 §4.3, in our own words; remarks turned into prose. -->

Collect the homework of $n$ students, shuffle it, and hand it back. How many students get their own? The distribution of this count is complicated, but its expectation is easy: write the count as a sum of $0$–$1$ variables and use linearity.

## Indicator random variables

::: {#def-indicator-variable .definition name="Indicator random variable"}

The *indicator* of an event $A$ is the random variable
$$I_A(\omega)=\begin{cases}1, & \omega\in A,\\ 0, & \omega\notin A.\end{cases}$$
It is a Bernoulli random variable (@def-bernoulli-distribution) with parameter $\Pr(A)$.

:::

::: {#prp-expectation-of-indicator .proposition name="Expectation of an indicator"}

$E[I_A]=\Pr(A)$.

:::

::: {.proof}

By @def-expectation, $E[I_A]=0\cdot\Pr(I_A=0)+1\cdot\Pr(I_A=1)=\Pr(A)$.

:::

So if a count $X$ is written as $X=I_{A_1}+\cdots+I_{A_n}$, where $I_{A_i}$ indicates the $i$th thing that might be counted, then
$$E[X]=\Pr(A_1)+\cdots+\Pr(A_n)$$
by linearity (@thm-linearity-of-expectation), with no independence needed. The equation $X=\sum_i I_{A_i}$ holds at every outcome, since both sides count the same things. This gives the mean $np$ of a binomial count (@exm-heads-by-indicators) and the expected number $n(1-\frac1n)^m\approx n/e$ of empty bins when $m=n$ balls go into $n$ bins (@exm-empty-bins).

## Fixed points of a random permutation

::: {#thm-expected-fixed-points .theorem name="Expected number of fixed points"}

Let $X_n$ be the number of fixed points (@def-fixed-point) of a permutation of $\{1,\dots,n\}$ chosen uniformly at random. Then $E[X_n]=1$ for every $n\ge1$.

:::

::: {.proof}

1. Let $I_i$ indicate the event "$i$ is a fixed point". Then $X_n=I_1+\cdots+I_n$.

2. The permutations fixing $i$ correspond to the permutations of the other $n-1$ elements, so there are $(n-1)!$ of them out of $n!$, and $\Pr(I_i=1)=\frac1n$.

3. By linearity and @prp-expectation-of-indicator, $E[X_n]=n\cdot\frac1n=1$.

:::

::: {#fig-indicator-variables-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {1,...,5} { \node[small vertex] (a\i) at (1.3*\i,1.6) {$\i$}; \node[small vertex] (b\i) at (1.3*\i,0) {$\i$}; }
\foreach \i/\j in {1/2,2/1,4/5,5/4} \draw[map] (a\i) -- (b\j);
\draw[map, hl] (a3) -- (b3);
\node[small vertex, fill=accentLight, draw=accent] at (b3) {$3$};
\node[lab, left] at (0.7,1.6) {student}; \node[lab, left] at (0.7,0) {homework};
\end{tikzpicture}
\end{center}
```

A permutation of $5$ items with one fixed point (highlighted). The indicator $I_i$ is $1$ when item $i$ is sent to itself, which happens with probability $\frac1n$; adding the $n$ indicators gives an expected number of fixed points of $1$.

:::

On average exactly one student gets their own homework back, whatever the size of the class. The number of permutations with no fixed point at all is counted in @sec-math-combinatorics-foundations-derangements.
