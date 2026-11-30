---
title: "Even Cycle-Free Graphs for C6 and C10"
sources: [mit18225-1.10]
requires: [math/combinatorics/extremal-graph-theory/polarity-graph, math/combinatorics/extremal-graph-theory/forbidding-cycles]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 1.10, in our own wording; proofs written out in steps. History: Benson and Singleton (1966); this construction is Wenger's (1991) in Conlon's simplified form. -->

::: {#def-line-incidence-graph .definition name="The graph $G_{q,k}$"}

Let $q$ be a prime power and $k\ge2$. Let $\mathcal L$ be the set of lines in $\mathbb F_q^k$ whose direction is $(1,t,t^2,\dots,t^{k-1})$ for some $t\in\mathbb F_q$. The bipartite graph $G_{q,k}$ has parts $\mathbb F_q^k$ (points) and $\mathcal L$, with $p\sim\ell$ when $p\in\ell$.

:::

::: {#prp-line-incidence-counts .proposition name="Size of $G_{q,k}$"}

$|\mathcal L|=q^k$, so $G_{q,k}$ has $n=2q^k$ vertices and $q^{k+1}\asymp n^{1+1/k}$ edges.

:::

::: {.proof}

1. A line of $\mathcal L$ is determined by its direction parameter $t$ and a point on it with first coordinate $0$; there are $q$ choices of $t$ and $q^{k-1}$ such points, so $|\mathcal L|=q^k$.

2. Each line has exactly $q$ points, so the number of edges is $q\cdot q^k=q^{k+1}$. $\blacksquare$

:::

::: {#lem-vandermonde-directions .lemma name="Independent directions"}

If $t_1,\dots,t_m\in\mathbb F_q$ are distinct and $m\le k$, then the vectors $(1,t_i,\dots,t_i^{k-1})$ are linearly independent.

:::

::: {.proof}

1. The $m\times k$ matrix with these rows contains the $m\times m$ Vandermonde submatrix on the first $m$ columns, with determinant $\prod_{i<j}(t_j-t_i)\ne0$. $\blacksquare$

:::

::: {#thm-even-cycle-free-constructions .theorem name="Tightness for $C_4$, $C_6$ and $C_{10}$"}

For $k\in\{2,3,5\}$, $G_{q,k}$ is $C_{2k}$-free. Hence there is $c>0$ with $\operatorname{ex}(n,C_{2k})\ge c\,n^{1+1/k}$ for all $n$, matching the upper bound of @thm-even-cycle-extremal.

:::

::: {.proof}

1. Suppose $G_{q,k}$ has a $2k$-cycle $p_1,\ell_1,p_2,\ell_2,\dots,p_k,\ell_k$ with distinct points, distinct lines and $p_i,p_{i+1}\in\ell_i$ (indices mod $k$). Let $(1,t_i,\dots,t_i^{k-1})$ be the direction of $\ell_i$.

2. Then $p_{i+1}-p_i=a_i(1,t_i,\dots,t_i^{k-1})$ with $a_i\ne0$, and summing around the cycle,
$$
\sum_{i=1}^ka_i(1,t_i,\dots,t_i^{k-1})=0.
$$

3. By @lem-vandermonde-directions the vectors with distinct values of $t_i$ are independent. So in the sum every value of $t$ that occurs must occur at least twice (otherwise its coefficient would be a single nonzero $a_i$).

4. Consecutive lines $\ell_i,\ell_{i+1}$ are distinct and meet in $p_{i+1}$, so they are not parallel: $t_i\ne t_{i+1}$ (indices mod $k$).

5. So we need a cyclic sequence $t_1,\dots,t_k$ of length $k$ with no two cyclically adjacent terms equal and every occurring value used at least twice. For $k=2$: two terms, adjacent to each other twice, must differ, so each value occurs once. For $k=3$: each value occurs at least twice, so there is only one value, and neighbours are equal. For $k=5$: the values occur $2+3$ times, or all five are equal; two values on a $5$-cycle cannot alternate (an odd cycle is not $2$-colourable), so two neighbours are equal. Hence no $2k$-cycle exists.

6. For the bound take $q$ the largest prime with $2q^k\le n$; then $q\gtrsim n^{1/k}$ by @thm-prime-gaps and $e(G_{q,k})=q^{k+1}\ge c\,n^{1+1/k}$. $\blacksquare$

:::

::: {#rmk-even-cycle-constructions-1 .remark name="Why not $C_8$?"}

For $k=4$ the sequence $t_1,t_2,t_3,t_4=a,b,a,b$ has no equal neighbours and uses each value twice, so the argument breaks down. Whether $\operatorname{ex}(n,C_{2k})=\Theta(n^{1+1/k})$ for other $k$ is open.

:::

::: {#fig-even-cycle-constructions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \foreach \i in {0,...,5} { \node[dot] (c\i) at ({60*\i}:1.4) {}; }
  \foreach \i/\j in {0/1,1/2,2/3,3/4,4/5,5/0} { \draw (c\i)--(c\j); }
  \foreach \i/\t in {0/{$p_1$},1/{$\ell_1$},2/{$p_2$},3/{$\ell_2$},4/{$p_3$},5/{$\ell_3$}} { \node[lab] at ({60*\i}:1.75) {\t}; }
\end{tikzpicture}
\end{center}
```

A $6$-cycle in the incidence graph alternates points $p_i$ and lines $\ell_i$ with $p_i,p_{i+1}\in\ell_i$; the direction vectors would sum to zero

:::
