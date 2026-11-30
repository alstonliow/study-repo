---
title: "Alternating Permutations"
sources: [mit18212-34]
requires: [math/combinatorics/permutations-and-statistics/permutations, math/combinatorics/foundations/generating-functions]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 34, in our own wording; proofs written out in steps. The Bernoulli-Euler triangle and the link with Bernoulli numbers are not covered. -->

::: {#def-alternating-permutation .definition name="Alternating permutation"}

A permutation $w\in S_n$ is *alternating* (up-down) if $w_1<w_2>w_3<w_4>\cdots$. Let $A_n$ be the number of alternating permutations of $[n]$, with $A_0=A_1=1$. These are the Euler (up-down, zigzag) numbers: $1,1,1,2,5,16,61,272,\dots$

:::

::: {#fig-alternating-permutations-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[emph] (0.8,0.8) -- (1.6,1.6) -- (2.40,0.4) -- (3.2,2.0) -- (4.0,1.20);
\node[dot] at (0.8,0.8) {}; \node[lab,tick,above] at (0.8,0.9) {2};
\node[dot] at (1.6,1.6) {}; \node[lab,tick,above] at (1.6,1.70) {4};
\node[dot] at (2.40,0.4) {}; \node[lab,tick,above] at (2.40,0.5) {1};
\node[dot] at (3.2,2.0) {}; \node[lab,tick,above] at (3.2,2.1) {5};
\node[dot] at (4.0,1.20) {}; \node[lab,tick,above] at (4.0,1.30) {3};
\end{tikzpicture}
\end{center}
```

The alternating permutation $(2,4,1,5,3)$, $w_1<w_2>w_3<w_4>w_5$, drawn as a zigzag.

:::

::: {#prp-alternating-recurrence .proposition name="Recurrence"}

For $n\ge1$,
$$
2A_{n+1}=\sum_{k=0}^n\binom nk A_kA_{n-k}.
$$

:::

::: {.proof}

1. For $n+1\ge2$, complementing ($w_i\mapsto n+2-w_i$) is a bijection between up-down and down-up permutations, so $2A_{n+1}$ counts all permutations of $[n+1]$ that are alternating in either sense.

2. Let $n+1$ stand in position $k+1$. It is a peak, so the $k$ entries before it end with an ascent and the $n-k$ entries after it start with a descent, and each part is alternating. The parity of $k+1$ then decides whether the whole permutation is up-down or down-up.

3. Choose which $k$ of the other $n$ values go before $n+1$: $\binom nk$ ways. The number of alternating arrangements of $k$ given values ending with an ascent is $A_k$ (by reversal and complement it equals the number of up-down arrangements; it is $1$ for $k\le1$), and likewise $A_{n-k}$ for the part after $n+1$. $\blacksquare$

:::

::: {#thm-alternating-egf .theorem name="Exponential generating function"}

$$
\sum_{n\ge0}A_n\frac{x^n}{n!}=\tan x+\sec x .
$$

:::

::: {.proof}

1. Let $A(x)$ be the left side. The coefficient of $x^n/n!$ in $A'(x)$ is $A_{n+1}$ and in $A(x)^2$ it is $\sum_k\binom nkA_kA_{n-k}$. By @prp-alternating-recurrence, and since $2A_1=2=A_0^2+1$, we get $2A'=A^2+1$ with $A(0)=1$. The recurrence determines all coefficients, so this differential equation has a unique power series solution.

2. Put $T=\tan x+\sec x$. Then $T'=\sec x\tan x+\sec^2x=\sec x\cdot T$, and $T^2+1=\tan^2x+2\tan x\sec x+\sec^2x+1=2\sec x\,(\sec x+\tan x)=2\sec x\,T$. So $2T'=T^2+1$ and $T(0)=1$.

3. By uniqueness $A=T$. $\blacksquare$

:::

::: {#exm-alternating .example name="Small cases"}

The alternating permutations of $[4]$ are $1324,1423,2314,2413,3412$, so $A_4=5$. The odd-index numbers $A_1,A_3,A_5=1,2,16$ are the tangent numbers (coefficients of $\tan x$) and the even-index numbers $1,1,5,61$ the secant numbers.

:::
