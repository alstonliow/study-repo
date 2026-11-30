---
title: "The Twelvefold Way"
sources: [stanley-ec1-1.9]
requires: [math/combinatorics/permutations-and-statistics/stirling-numbers, math/combinatorics/partitions/integer-partitions]
status: draft
---

<!-- Added 2026-11-30 from Stanley, Enumerative Combinatorics vol. 1 (2nd ed.), Section 1.9, in our own wording; proofs written out in steps. -->

::: {#def-twelvefold-setup .definition name="Counting functions up to symmetry"}

Let $N$ be an $n$-element set ("balls") and $X$ an $x$-element set ("boxes"). A function $f:N\to X$ puts every ball into a box. Two functions $f,g$ are

- *ball-equivalent* if $g=f\circ\pi$ for a permutation $\pi$ of $N$ (the balls are indistinguishable);
- *box-equivalent* if $g=\rho\circ f$ for a permutation $\rho$ of $X$ (the boxes are indistinguishable);
- equivalent in both ways if $g=\rho\circ f\circ\pi$ for some $\pi,\rho$.

Each is an equivalence relation, and injectivity and surjectivity are constant on a class. Choosing *no*, *one* or *both* of the symmetries and *any*, *injective* or *surjective* functions gives $4\cdot3=12$ counting problems.

:::

::: {#thm-twelvefold-way .theorem name="The Twelvefold Way"}

The number of classes of functions $f:N\to X$ with $\#N=n$, $\#X=x$ is as follows. Here $S(n,k)$ is a Stirling number of the second kind (@def-stirling-second-kind), $p_k(n)$ is the number of partitions of $n$ into exactly $k$ parts (@def-integer-partition), and $[n\le x]$ is $1$ if $n\le x$ and $0$ otherwise.

| balls | boxes | any $f$ | injective | surjective |
|:-:|:-:|:-:|:-:|:-:|
| distinct | distinct | $x^n$ | $(x)_n$ | $x!\,S(n,x)$ |
| identical | distinct | $\binom{x+n-1}{n}$ | $\binom xn$ | $\binom{n-1}{x-1}$ |
| distinct | identical | $S(n,0)+\dots+S(n,x)$ | $[n\le x]$ | $S(n,x)$ |
| identical | identical | $p_0(n)+\dots+p_x(n)$ | $[n\le x]$ | $p_x(n)$ |

:::

::: {#fig-twelvefold-way-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \foreach \i/\c in {1/0, 2/1, 3/2} {
    \node[ball] (b\i) at (\c*0.9,1.6) {\small $\i$};
  }
  \foreach \j/\c in {1/0.45, 2/2.25} {
    \draw[bold] (\c-0.6,0) -- (\c-0.6,-0.8) -- (\c+0.6,-0.8) -- (\c+0.6,0);
    \node[lab] at (\c,-1.15) {box $\j$};
  }
  \draw[map, accent] (b1) -- (0.45,0.15);
  \draw[map, accent] (b2) -- (0.45,0.15);
  \draw[map, accent] (b3) -- (2.25,0.15);
  \node[lbl] at (5.2,0.4) {$f=(1,1,2)$};
  \node[lbl, align=left] at (7.7,0.4) {distinct balls, distinct boxes: $2^3=8$\\ identical balls: $\binom{4}{3}=4$ (multisets)\\ identical boxes: $S(3,1)+S(3,2)=4$};
\end{tikzpicture}
\end{center}
```

Three balls in two boxes. One function is drawn; forgetting the names of the balls, of the boxes, or of both turns the $8$ functions into $4$, $4$ or $2$ classes (the last: $p_1(3)+p_2(3)=2$)

:::

::: {.proof}

Number the rows $1,\dots,12$ left to right and top to bottom of the table and read each entry as follows.

1. *Distinct, distinct.* Each of the $n$ balls goes to any of $x$ boxes: $x^n$ functions. Injective: the balls choose boxes one after another, leaving $x,x-1,\dots$ choices, giving $(x)_n$ (@def-falling-factorial). Surjective: a surjection is a partition of $N$ into $x$ blocks (the fibres) together with an assignment of the blocks to the $x$ boxes. There are $S(n,x)$ partitions and $x!$ assignments.

2. *Identical balls, distinct boxes.* A class is determined by the number of balls in each box, that is by a multiset of size $n$ on $X$: $\binom{x+n-1}{n}$ by @thm-stars-and-bars. Injective: every box holds at most one ball, so a class is an $n$-subset of $X$: $\binom xn$. Surjective: every box holds at least one ball; put one ball in each box and distribute the other $n-x$ freely, giving $\binom{x+(n-x)-1}{n-x}=\binom{n-1}{x-1}$.

3. *Distinct balls, identical boxes.* A class is a partition of $N$ into at most $x$ blocks, as the boxes are unlabelled and may stay empty: $\sum_{k\le x}S(n,k)$. Surjective means exactly $x$ blocks: $S(n,x)$. Injective means all blocks are singletons, which is possible iff $n\le x$.

4. *Identical balls, identical boxes.* A class records only the multiset of the numbers of balls in the boxes, that is a partition of $n$ into at most $x$ parts: $\sum_{k\le x}p_k(n)$. Surjective means exactly $x$ parts (all non-zero): $p_x(n)$. Injective forces $n$ boxes with one ball each, again possible iff $n\le x$ (then there is a single class). $\blacksquare$

:::

::: {#prp-twelvefold-stirling-powers .proposition name="Powers in terms of falling factorials"}

$$
x^n=\sum_{k=0}^nS(n,k)\,(x)_k .
$$

:::

::: {.proof}

1. The left-hand side counts all functions $f:N\to X$.

2. Each $f$ is a surjection onto exactly one image $Y=f(N)$. If $\#Y=k$ there are $k!\,S(n,k)$ such surjections (entry 1), and there are $\binom xk$ sets $Y$ of size $k$.

3. Summing, $x^n=\sum_k\binom xk k!\,S(n,k)=\sum_kS(n,k)(x)_k$. $\blacksquare$

:::

::: {#rmk-twelvefold-way-1 .remark name="Change of basis"}

@prp-twelvefold-stirling-powers says the matrix $[S(n,k)]$ is the transition matrix from the basis $(x)_k$ to the basis $x^n$ of $\mathbb{Q}[x]$. The signed Stirling numbers of the first kind give the transition matrix in the other direction, so the two triangular matrices are inverse to each other (@cor-stirling-inverse).

:::
