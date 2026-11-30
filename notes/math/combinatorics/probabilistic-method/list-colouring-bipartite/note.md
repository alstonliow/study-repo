---
title: "List Colouring of Complete Bipartite Graphs"
sources: [mit18226-1]
requires: [math/combinatorics/probabilistic-method/property-b, math/discrete/graph/colouring]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 1, Section 1.4, in our own wording; proofs written out in steps. -->

In *list colouring* each vertex $v$ of a graph $G$ gets a list $L(v)$ of allowed colours, and a proper colouring must pick $c(v)\in L(v)$. The graph is *$k$-choosable* if it can be coloured whatever the lists of size $k$ are. The *list chromatic number* (choice number) $\operatorname{ch}(G)$ is the least such $k$. Giving every vertex the same list shows $\chi(G)\le\operatorname{ch}(G)$ (@def-chromatic-number).

::: {#exm-k33-not-2-choosable .example name="$K_{3,3}$ is not $2$-choosable"}

Give the three vertices on each side the lists $\{1,2\}$, $\{1,3\}$, $\{2,3\}$. In a list colouring let $C$ be the set of colours used on the left side. No colour lies in all three lists, so $C$ has two different colours $a,b$. The right vertex whose list is $\{a,b\}$ is adjacent to every left vertex, so both its colours are blocked. Hence $\operatorname{ch}(K_{3,3})\ge3$, although $\chi(K_{3,3})=2$. (In fact $\operatorname{ch}(K_{3,3})=3$.)

:::

::: {#thm-ch-upper .theorem name="Upper bound"}

If $n<2^{k-1}$, then $K_{n,n}$ is $k$-choosable. Hence $\operatorname{ch}(K_{n,n})\le\lfloor\log_2n\rfloor+2$.

:::

::: {.proof}

1. Given lists of size $k$, mark every colour $L$ or $R$ independently and uniformly.

2. Each left vertex deletes its colours marked $R$, each right vertex deletes its colours marked $L$. Then no colour survives on both sides.

3. A fixed vertex loses all its $k$ colours with probability $2^{-k}$. By the union bound, some vertex of the $2n$ loses everything with probability at most $2n2^{-k}<1$.

4. So with positive probability every vertex keeps a colour. Pick any surviving colour for each vertex. A left and a right vertex never get the same colour, so the colouring is proper. The last claim follows by taking $k=\lfloor\log_2n\rfloor+2$, for which $2^{k-1}>n$. $\blacksquare$

:::

::: {#thm-ch-lower .theorem name="Lower bound"}

If there is a $k$-uniform hypergraph with $n$ edges that is not $2$-colourable, then $K_{n,n}$ is not $k$-choosable.

:::

::: {.proof}

1. Let the vertex set of the hypergraph be the set of colours. Give the $i$-th vertex on each side of $K_{n,n}$ the $i$-th edge $e_i$ as its list.

2. Suppose a proper list colouring existed, and let $C$ be the set of colours used on the left side. Colour the hypergraph vertices red if they lie in $C$ and blue otherwise.

3. Some edge $e$ is monochromatic. If $e\subseteq C$, the right vertex with list $e$ is adjacent to every left vertex, so it cannot use any colour of $C$, a contradiction. If $e\cap C=\emptyset$, the left vertex with list $e$ has a colour in $C\cap e=\emptyset$, a contradiction.

4. So no proper list colouring exists. $\blacksquare$

:::

::: {#cor-ch-kn-n .corollary name="Choice number of $K_{n,n}$"}

$\operatorname{ch}(K_{n,n})=(1+o(1))\log_2n$.

:::

::: {.proof}

1. The upper bound is @thm-ch-upper.

2. For the lower bound, @thm-m-k-upper gives a non-$2$-colourable $k$-uniform hypergraph with at most $Ck^22^k$ edges; adding edges keeps it non-$2$-colourable, so there is one with exactly $n$ edges whenever $n\ge Ck^22^k$. By @thm-ch-lower, $K_{n,n}$ is then not $k$-choosable.

3. Taking the largest $k$ with $Ck^22^k\le n$ gives $k=\log_2n-O(\log\log n)$, so $\operatorname{ch}(K_{n,n})\ge(1-o(1))\log_2n$. $\blacksquare$

:::

::: {#rmk-list-colouring-bipartite-1 .remark name="Choice number grows with degree"}

Unlike $\chi$, the choice number of any graph of average degree $d$ is at least $(1+o(1))\log_2d$ (Saxton–Thomason 2015, via hypergraph containers; Alon 2000 with a factor $2$ weaker). The graph $K_{n,n}$ shows this is sharp.

:::
