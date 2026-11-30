---
title: "Stirling Numbers"
sources: [mit18212-10, mit18212-11, mit18212-12]
requires: [math/combinatorics/permutations-and-statistics/cycles-and-records, math/discrete/sets/partitions]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 10-12, in our own wording; proofs written out in steps. The recurrences are exercises in the lecture. -->

::: {#def-stirling-first-kind .definition name="Stirling numbers of the first kind"}

The *unsigned* Stirling number $c(n,k)$ is the number of permutations of $[n]$ with exactly $k$ cycles (fixed points count). The *signed* number is $s(n,k)=(-1)^{n-k}c(n,k)$. Conventions: $c(0,0)=1$ and $c(n,0)=0$ for $n\ge1$.

:::

::: {#def-stirling-second-kind .definition name="Stirling numbers of the second kind"}

$S(n,k)$ is the number of partitions of the set $[n]$ into $k$ non-empty blocks (order of blocks and within blocks does not matter), with $S(0,0)=1$ and $S(n,0)=0$ for $n\ge1$.

:::

::: {#exm-stirling-small .example name="The case n=4, k=2"}

In $S_4$, permutations with two cycles are $8$ three-cycles with a fixed point and $3$ products of two transpositions, so $c(4,2)=11$ and $s(4,2)=11$. A set partition into two blocks is of type $3+1$ (4 of them) or $2+2$ (3 of them): $S(4,2)=7$.

:::

::: {#thm-stirling-polynomials .theorem name="Stirling numbers as change of basis"}

Let $x^{\overline n}=x(x+1)\cdots(x+n-1)$ and $(x)_n=x(x-1)\cdots(x-n+1)$. Then
$$
\sum_{k}c(n,k)x^k=x^{\overline n},\qquad
\sum_k s(n,k)x^k=(x)_n,\qquad
\sum_{k}S(n,k)\,(x)_k=x^n .
$$

:::

::: {.proof}

1. The first identity is @thm-cycle-generating-function.

2. Replace $x$ by $-x$ in it: $\sum_k c(n,k)(-1)^kx^k=(-x)(-x+1)\cdots(-x+n-1)=(-1)^n(x)_n$. Multiplying by $(-1)^n$ gives $\sum_k(-1)^{n-k}c(n,k)x^k=(x)_n$.

3. For the third identity it suffices to take $x$ a positive integer, since both sides are polynomials. Count all functions $f\colon[n]\to[x]$; there are $x^n$.

4. Group the functions by the set partition of $[n]$ into the fibres $f^{-1}(y)$. A partition with $k$ blocks arises from $(x)_k=x(x-1)\cdots(x-k+1)$ functions: assign distinct values to the blocks in order.

5. So $x^n=\sum_kS(n,k)(x)_k$. $\blacksquare$

:::

::: {#cor-stirling-inverse .corollary name="The two Stirling matrices are inverse to each other"}

The polynomials $1,x,x^2,\dots$ and $(x)_0,(x)_1,(x)_2,\dots$ are both bases of $\mathbb R[x]$, and @thm-stirling-polynomials says that $s(n,k)$ and $S(n,k)$ are the two change-of-basis coefficients. Hence the infinite lower-triangular matrices $\bigl(s(n,k)\bigr)$ and $\bigl(S(n,k)\bigr)$ are inverse to each other.

:::

::: {#prp-stirling-recurrences .proposition name="Recurrences"}

For $n,k\ge0$,
$$
c(n+1,k)=c(n,k-1)+n\,c(n,k),\qquad S(n+1,k)=S(n,k-1)+k\,S(n,k).
$$

:::

::: {.proof}

1. *First kind.* Take a permutation of $[n+1]$ with $k$ cycles and remove $n+1$ from its cycle notation. If $n+1$ was a fixed point we get a permutation of $[n]$ with $k-1$ cycles. Otherwise we get one with $k$ cycles, and $n+1$ stood right after one of the $n$ elements. This is reversible.

2. *Second kind.* Remove $n+1$ from its block. If it was alone, we get a partition of $[n]$ into $k-1$ blocks. Otherwise we get a partition into $k$ blocks and $n+1$ was added to one of the $k$ blocks. $\blacksquare$

:::

::: {#exm-stirling-triangles .example name="The triangles"}

Rows $n=1,\dots,5$ of $S(n,k)$: $1;\ 1,1;\ 1,3,1;\ 1,7,6,1;\ 1,15,25,10,1$. Rows of $c(n,k)$: $1;\ 1,1;\ 2,3,1;\ 6,11,6,1;\ 24,50,35,10,1$.

:::

::: {#fig-stirling-numbers-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[lab] at (1.6,0.7) {$c(n,k)$};
\node[lab] at (1.60,0.00) {$1$};
\node[lab] at (1.15,-0.55) {$1$};
\node[lab] at (2.05,-0.55) {$1$};
\node[lab] at (0.70,-1.10) {$2$};
\node[lab] at (1.60,-1.10) {$3$};
\node[lab] at (2.50,-1.10) {$1$};
\node[lab] at (0.25,-1.65) {$6$};
\node[lab] at (1.15,-1.65) {$11$};
\node[lab] at (2.05,-1.65) {$6$};
\node[lab] at (2.95,-1.65) {$1$};
\node[lab] at (-0.20,-2.20) {$24$};
\node[lab] at (0.70,-2.20) {$50$};
\node[lab] at (1.60,-2.20) {$35$};
\node[lab] at (2.50,-2.20) {$10$};
\node[lab] at (3.40,-2.20) {$1$};
\node[lab] at (6.80,0.7) {$S(n,k)$};
\node[lab] at (6.80,0.00) {$1$};
\node[lab] at (6.35,-0.55) {$1$};
\node[lab] at (7.25,-0.55) {$1$};
\node[lab] at (5.90,-1.10) {$1$};
\node[lab] at (6.80,-1.10) {$3$};
\node[lab] at (7.70,-1.10) {$1$};
\node[lab] at (5.45,-1.65) {$1$};
\node[lab] at (6.35,-1.65) {$7$};
\node[lab] at (7.25,-1.65) {$6$};
\node[lab] at (8.15,-1.65) {$1$};
\node[lab] at (5.00,-2.20) {$1$};
\node[lab] at (5.90,-2.20) {$15$};
\node[lab] at (6.80,-2.20) {$25$};
\node[lab] at (7.70,-2.20) {$10$};
\node[lab] at (8.60,-2.20) {$1$};
\end{tikzpicture}
\end{center}
```

The triangles of the Stirling numbers of the first kind $c(n,k)$ (left) and of the second kind $S(n,k)$ (right). Each entry is $c(n,k)=c(n-1,k-1)+(n-1)c(n-1,k)$, respectively $S(n,k)=S(n-1,k-1)+kS(n-1,k)$.

:::
