---
title: "Rook Polynomials and Ferrers Boards"
sources: [stanley-ec1-2.3, stanley-ec1-2.4]
requires: [math/combinatorics/foundations/inclusion-exclusion, math/combinatorics/permutations-and-statistics/set-partitions-and-rooks]
status: draft
---

<!-- Added 2026-11-30 from Stanley, Enumerative Combinatorics vol. 1 (2nd ed.), Sections 2.3-2.4, in our own wording; proofs written out in steps. -->

::: {#def-board-rook-numbers .definition name="Board and rook numbers"}

A *board* is a finite set $B$ of cells $(i,j)$ of the grid $[n]\times[n]$ (column $i$, row $j$). A *placement* of $k$ non-attacking rooks on $B$ is a $k$-subset of $B$ with no two cells in the same row or column. Let $r_k(B)$ be the number of such placements, so $r_0(B)=1$ and $r_1(B)=\#B$.

:::

::: {#thm-restricted-positions .theorem name="Permutations with restricted positions"}

Let $B\subseteq[n]\times[n]$ be a set of forbidden cells. The number of permutations $w$ of $[n]$ with $(i,w(i))\notin B$ for all $i$ is
$$
N_n(B)=\sum_{k=0}^n(-1)^k\,r_k(B)\,(n-k)!.
$$

:::

::: {.proof}

1. A permutation $w$ is the same as a placement of $n$ non-attacking rooks on $[n]\times[n]$, one per column, the rook of column $i$ in row $w(i)$. The permutation is *good* if none of its rooks lies on $B$.

2. For a set $T\subseteq B$ of cells, let $A_T$ be the set of permutations whose rooks cover all of $T$. If $T$ is not a non-attacking placement then $A_T=\varnothing$. If $\#T=k$ and $T$ is non-attacking, there are $(n-k)!$ ways to complete $T$ to a permutation.

3. Inclusion-exclusion (@thm-inclusion-exclusion) over the cells of $B$ gives $N_n(B)=\sum_{T\subseteq B}(-1)^{\#T}\#A_T=\sum_k(-1)^k r_k(B)(n-k)!$. $\blacksquare$

:::

::: {#exm-rook-derangements .example name="Derangements"}

Take $B=\{(i,i)\}$, the diagonal. Placing $k$ rooks on it means choosing $k$ of the $n$ cells, so $r_k=\binom nk$ and $N_n(B)=\sum_k(-1)^k\binom nk(n-k)!=n!\sum_k(-1)^k/k!$, the number of derangements.

:::

::: {#def-ferrers-board .definition name="Ferrers board"}

A *Ferrers board* with column heights $b_1\le b_2\le\dots\le b_m$ is the board consisting of the cells $(i,j)$ with $1\le i\le m$ and $1\le j\le b_i$ (columns are bottom-justified). The shape is a Young diagram turned upside down.

:::

::: {#thm-ferrers-board .theorem name="Rook numbers of a Ferrers board"}

For a Ferrers board $B$ with column heights $b_1\le\dots\le b_m$ and every $x\in\mathbb{N}$,
$$
\sum_{k=0}^m r_k(B)\,(x)_{m-k}=\prod_{i=1}^m\,(x+b_i-i+1).
$$

:::

::: {#fig-rook-polynomials-and-ferrers-boards-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.7cm,y=0.7cm]
  \foreach \i/\h in {1/1, 2/2, 3/2, 4/4} {
    \foreach \j in {1,...,\h} { \draw[cell frame] (\i-1,\j-1) rectangle (\i,\j); }
  }
  \foreach \i/\j in {1/1, 2/2, 4/3} { \node[ball] at (\i-0.5,\j-0.5) {}; }
  \foreach \i/\h in {1/1, 2/2, 3/2, 4/4} { \node[tick] at (\i-0.5,-0.4) {$b_{\i}{=}\h$}; }
  \node[lbl, anchor=west] at (4.6,2.0) {rooks: $r_k(B)\,(x)_{4-k}$ placements,};
  \node[lbl, anchor=west] at (4.6,1.2) {one rook in every column of $B\cup C$};
  \draw[hl] (0,-1.9) rectangle (4,-0.9);
  \node[lab] at (2,-1.4) {$C$: $x$ extra rows};
\end{tikzpicture}
\end{center}
```

A Ferrers board with column heights $1,2,2,4$ and three non-attacking rooks on it. The proof stacks it on top of a rectangle $C$ with $x$ rows, and counts the ways to put one rook in each column in two ways

:::

::: {.proof}

1. Put $B$ on top of an $m\times x$ rectangle $C$ to form a board $B\cup C$ whose column $i$ has height $x+b_i$. Count the placements of $m$ non-attacking rooks on $B\cup C$ (necessarily one in each column).

2. *First count.* Fill the columns from left to right. Because $b_1\le\dots\le b_m$, the $i-1$ rooks already placed lie in rows that all occur in column $i$. So column $i$ offers $x+b_i-(i-1)$ free cells. The total is $\prod_i(x+b_i-i+1)$.

3. *Second count.* Let $k$ be the number of rooks lying in $B$. They form a non-attacking placement on $B$, in $r_k(B)$ ways. The remaining $m-k$ columns have their rooks in $C$, in distinct rows chosen from the $x$ rows of $C$, in $(x)_{m-k}$ ways, and these rows are different from the rows of $B$. So the total is $\sum_kr_k(B)(x)_{m-k}$.

4. The two counts agree. $\blacksquare$

:::

::: {#cor-ferrers-polynomial .corollary name="Rook numbers from factors"}

Both sides of @thm-ferrers-board are polynomials in $x$ that agree for all $x\in\mathbb{N}$, so the identity holds as polynomials. Expanding the right-hand side in the basis $(x)_j$ gives all $r_k(B)$. In particular, if $B$ and $B'$ are Ferrers boards with the same number of columns, they have the same rook numbers iff the multisets $\{b_i-i\}$ coincide.

:::

::: {#exm-staircase-stirling .example name="The staircase board and Stirling numbers"}

For the staircase with heights $b_i=i-1$ (that is $0,1,\dots,m-1$) every factor is $x+(i-1)-i+1=x$, so the right-hand side is $x^m$ and, by @prp-twelvefold-stirling-powers,
$$
\sum_kr_k\,(x)_{m-k}=x^m=\sum_{j}S(m,j)(x)_j,
$$
so $r_k=S(m,m-k)$. This is the count of rook placements on the staircase $\Delta_m$ from @thm-stirling-rooks, now obtained from the factorisation instead of a bijection.

:::
