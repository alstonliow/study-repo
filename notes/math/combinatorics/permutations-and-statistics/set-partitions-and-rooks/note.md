---
title: "Set Partitions, Rook Placements and Non-Crossing Partitions"
sources: [mit18212-11]
requires: [math/combinatorics/permutations-and-statistics/stirling-numbers, math/combinatorics/foundations/catalan-numbers, math/combinatorics/foundations/generating-functions]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 11, in our own wording; proofs written out in steps. The non-nesting proof is our own encoding by a Dyck path; the lecture draws the boundary of a shadow. -->

::: {#def-bell-number .definition name="Bell number"}

The *Bell number* $B_n=\sum_kS(n,k)$ is the number of all set partitions of $[n]$.

:::

::: {#def-staircase-board .definition name="Staircase board and rook placement"}

The *staircase board* $\Delta_n$ has the cells $(a,b)$ with $1\le a<b\le n$ (column $a$, row $b$); its rows have lengths $n-1,n-2,\dots,1$. A *rook placement* is a set of cells no two in the same row or column.

:::

::: {#def-arc-diagram .definition name="Arcs of a set partition"}

Draw $1,\dots,n$ on a line and join every two consecutive elements $a<b$ of a block by an arc $(a,b)$. A partition is *non-crossing* if no two arcs satisfy $a<c<b<d$ for arcs $(a,b),(c,d)$, and *non-nesting* if no two arcs satisfy $a<c<d<b$.

:::

::: {#thm-stirling-rooks .theorem name="Set partitions and rook placements"}

Set partitions of $[n]$ with $k$ blocks are in bijection with rook placements of $n-k$ rooks on $\Delta_n$, the rook on $(a,b)$ corresponding to the arc $(a,b)$. Hence $S(n,k)$ is the number of placements of $n-k$ non-attacking rooks on $\Delta_n$ and $B_n$ is the total number of rook placements.

:::

::: {.proof}

1. Given a set partition, the arcs join consecutive elements of blocks. Each element is the smaller end of at most one arc and the larger end of at most one arc, so no two arcs share a column or a row: the arcs form a rook placement. A block of size $m$ contributes $m-1$ arcs, so the total number of arcs is $n-k$.

2. Conversely, given a rook placement, no element is the left end of two arcs or the right end of two arcs, and every arc goes from a smaller to a larger element. So the arcs form disjoint increasing paths. Take the vertex sets of these paths (including isolated points) as blocks.

3. The two constructions are inverse to each other: a block is recovered by joining its elements in increasing order. $\blacksquare$

:::

::: {#fig-set-partitions-and-rooks-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[faint] (0.5,0) -- (7.5,0);
\node[dot] at (1,0) {}; \node[lab,tick] at (1,-0.35) {1};
\node[dot] at (2,0) {}; \node[lab,tick] at (2,-0.35) {2};
\node[dot] at (3,0) {}; \node[lab,tick] at (3,-0.35) {3};
\node[dot] at (4,0) {}; \node[lab,tick] at (4,-0.35) {4};
\node[dot] at (5,0) {}; \node[lab,tick] at (5,-0.35) {5};
\node[dot] at (6,0) {}; \node[lab,tick] at (6,-0.35) {6};
\node[dot] at (7,0) {}; \node[lab,tick] at (7,-0.35) {7};
\draw[emph] (1,0) .. controls (1,2.70) and (7,2.70) .. (7,0);
\draw[emph] (2,0) .. controls (2,0.90) and (4,0.90) .. (4,0);
\draw[emph] (4,0) .. controls (4,0.90) and (6,0.90) .. (6,0);
\end{tikzpicture}
\end{center}
```

The arc diagram of the set partition $\{1,7\},\{2,4,6\},\{3\},\{5\}$ of $[7]$: arcs join consecutive elements of a block. The three arcs are the three rooks of the placement on the staircase board. The arcs $(2,4)$ and $(4,6)$ share an endpoint but neither crosses nor nests, while $(1,7)$ nests around them, so the partition is non-crossing but not non-nesting.

:::

::: {#exm-bell-four .example name="Bell number B4"}

On $\Delta_4$ there is $1$ placement of $0$ rooks, $6$ of $1$ rook, $7$ of $2$ rooks and $1$ of $3$ rooks, matching $S(4,4),S(4,3),S(4,2),S(4,1)=1,6,7,1$, and $B_4=15$.

:::

::: {#thm-non-nesting .theorem name="Non-nesting partitions are counted by Catalan numbers"}

The number of non-nesting set partitions of $[n]$ is $C_n$.

:::

::: {.proof}

1. In a rook placement the arcs have distinct left ends and distinct right ends. The partition is non-nesting iff the arcs, sorted by left end $a_1<\dots<a_r$, have right ends $b_1<\dots<b_r$ in the same order. So non-nesting partitions correspond to pairs $(A,B)$ of subsets of $[n]$ of equal size $r$ with $a_i<b_i$ for all $i$, where $a_i,b_i$ are the $i$-th smallest elements of $A$ and $B$.

2. The condition $a_i<b_i$ for all $i$ is equivalent to $|A\cap[1,m-1]|\ge|B\cap[1,m]|$ for all $m$. (If $b_i\le m$ then $a_i\le m-1$ is needed, and conversely.)

3. Encode $(A,B)$ by a path of $2n$ steps: for $k=1,\dots,n$ the $k$-th pair of steps is (first step $\mathrm D$ if $k\in B$ else $\mathrm U$; second step $\mathrm U$ if $k\in A$ else $\mathrm D$). Every sequence of $2n$ steps arises from exactly one pair $(A,B)$ of subsets.

4. After the first step of pair $m$ the height is $2\bigl(|A\cap[1,m-1]|-|B\cap[1,m]|\bigr)+1$, and after the second step it is $2\bigl(|A\cap[1,m]|-|B\cap[1,m]|\bigr)$. The path has total height $2(|A|-|B|)$.

5. So the condition of step 2 (for all $m$) holds iff the path never goes below $0$ and ends at $0$, i.e. it is a balanced sequence. (The condition after the second step follows from the one after the first.) Hence the number of non-nesting partitions is $C_n$. $\blacksquare$

:::

::: {#thm-non-crossing .theorem name="Non-crossing partitions are counted by Catalan numbers"}

The number of non-crossing set partitions of $[n]$ is $C_n$.

:::

::: {.proof}

1. Let $N_n$ be this number, $N_0=1$, and $N(x)=\sum N_nx^n$. Take a non-crossing partition of $[n]$, $n\ge1$, and let the block containing $1$ be $\{1=b_0<b_1<\dots<b_m\}$.

2. No other block can have elements in two different gaps $(b_{i-1},b_i)$ or in the tail $(b_m,n]$: such a block would cross an arc of the first block. So the elements strictly inside each of the $m$ gaps and in the tail ($m+1$ intervals in all) carry independent non-crossing partitions, and conversely any choice of these gives a non-crossing partition.

3. Hence $N(x)=1+\sum_{m\ge0}x^{m+1}N(x)^{m+1}=1+\dfrac{xN}{1-xN}$.

4. Multiplying by $1-xN$ gives $N-xN^2=1$, i.e. $N=1+xN^2$, the equation of @thm-catalan-gf. So $N_n=C_n$. $\blacksquare$

:::

::: {#exm-non-crossing-three .example name="n = 3"}

All $B_3=5$ partitions of $[3]$ are both non-crossing and non-nesting, $C_3=5$. For $n=4$ the only partition that is not non-crossing is $13|24$, and the only partition that is not non-nesting is $14|23$; so $B_4-1=14=C_4$ in both cases.

:::
