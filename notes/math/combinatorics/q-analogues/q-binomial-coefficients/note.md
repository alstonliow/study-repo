---
title: "q-Numbers and q-Binomial Coefficients"
sources: [mit18212-7]
requires: [math/combinatorics/permutations-and-statistics/inversions, math/combinatorics/foundations/combinations]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 7, in our own wording; proofs written out in steps. -->

A *$q$-analogue* of a classical expression is a polynomial or rational function in a variable $q$ that returns the classical value at $q=1$.

::: {#def-q-number .definition name="q-number, q-factorial, q-binomial coefficient"}

$$
[n]_q=1+q+\dots+q^{n-1}=\frac{1-q^n}{1-q},\qquad [n]_q!=[1]_q[2]_q\cdots[n]_q,\qquad
\binom nk_q=\frac{[n]_q!}{[k]_q!\,[n-k]_q!},
$$
for $0\le k\le n$, with $[0]_q!=1$. The $\binom nk_q$ are the *Gaussian coefficients*.

:::

::: {#exm-q-binomial .example name="The Gaussian coefficient (4 choose 2)"}

$$
\binom42_q=\frac{[4]_q[3]_q}{[2]_q[1]_q}=\frac{(1+q+q^2+q^3)(1+q+q^2)}{1+q}=(1+q^2)(1+q+q^2)=1+q+2q^2+q^3+q^4 .
$$
At $q=1$ this is $6=\binom42$. Note that the coefficients are positive integers, symmetric, and first increase then decrease.

:::

::: {#prp-q-pascal .proposition name="q-Pascal recurrence"}

For $1\le k\le n-1$,
$$
\binom nk_q=\binom{n-1}k_q+q^{\,n-k}\binom{n-1}{k-1}_q ,
$$
and also $\binom nk_q=q^{\,k}\binom{n-1}{k}_q+\binom{n-1}{k-1}_q$. Consequently $\binom nk_q$ is a polynomial in $q$ with non-negative integer coefficients.

:::

::: {.proof}

1. Write the right side of the first identity with factorials: $\dfrac{[n-1]_q!}{[k]_q!\,[n-k-1]_q!}+q^{n-k}\dfrac{[n-1]_q!}{[k-1]_q!\,[n-k]_q!}=\dfrac{[n-1]_q!}{[k]_q![n-k]_q!}\bigl([n-k]_q+q^{n-k}[k]_q\bigr)$.

2. Now $[n-k]_q=1+\dots+q^{n-k-1}$ and $q^{n-k}[k]_q=q^{n-k}+\dots+q^{n-1}$, so their sum is $[n]_q$. The expression becomes $\binom nk_q$.

3. The second identity is the first one with $k$ replaced by $n-k$ and the symmetry $\binom nk_q=\binom n{n-k}_q$ (obvious from the definition).

4. Polynomiality: $\binom n0_q=\binom nn_q=1$, and the recurrence expresses the others as sums of polynomials with non-negative coefficients. $\blacksquare$

:::

::: {#fig-q-binomial-coefficients-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[lab] (t) at (0,0) {$\binom{n}{k}_q$}; \node[lab] (l) at (-1.6,-1.3) {$\binom{n-1}{k}_q$}; \node[lab] (r) at (1.6,-1.3) {$\binom{n-1}{k-1}_q$};
\draw[<-] (t.south west) -- node[lab,tick,left] {$1$} (l.north east);
\draw[<-] (t.south east) -- node[lab,tick,right] {$q^{\,n-k}$} (r.north west);
\end{tikzpicture}
\end{center}
```

The q-Pascal recurrence: each Gaussian coefficient is the sum of the two above it, one of them multiplied by $q^{\,n-k}$.

:::

::: {#exm-q-pascal-triangle .example name="The q-Pascal triangle"}

| $n$ | row |
|---|---|
| 2 | $1,\ 1+q,\ 1$ |
| 3 | $1,\ 1+q+q^2,\ 1+q+q^2,\ 1$ |
| 4 | $1,\ 1+q+q^2+q^3,\ 1+q+2q^2+q^3+q^4,\ 1+q+q^2+q^3,\ 1$ |

:::

::: {#thm-q-inversions .theorem name="q-factorial counts inversions"}

$[n]_q!=\sum_{w\in S_n}q^{\operatorname{inv}(w)}$.

:::

This is @thm-inversion-generating-function, since $\prod_{i=1}^n[i]_q=[n]_q!$.
