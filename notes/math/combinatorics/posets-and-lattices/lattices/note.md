---
title: "Lattices"
sources: [mit18212-12, mit18212-15]
requires: [math/combinatorics/posets-and-lattices/linear-extensions, math/combinatorics/permutations-and-statistics/set-partitions-and-rooks]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 12 and 15, in our own wording; proofs written out in steps. -->

::: {#def-lattice .definition name="Lattice"}

A *lattice* is a poset $L$ in which any two elements $x,y$ have a unique greatest lower bound, the *meet* $x\wedge y$ (the unique maximal element $\le x,y$), and a unique least upper bound, the *join* $x\vee y$. A finite lattice has a least element $\hat0$ and a greatest element $\hat1$.

:::

::: {#thm-lattice-axioms .theorem name="Axiomatic description"}

In a lattice the operations $\wedge,\vee$ are commutative and associative, satisfy $x\wedge x=x\vee x=x$ and the absorption laws $x\wedge(x\vee y)=x=x\vee(x\wedge y)$, and $x\le y\iff x\wedge y=x\iff x\vee y=y$. Conversely, a set with two operations satisfying these laws is a lattice for the order defined by $x\le y\iff x\wedge y=x$.

:::

<!-- TODO: proof (Problem Set 2, Problem 5; the lecture only states this). -->

::: {#exm-boolean-lattice .example name="The Boolean lattice"}

The *Boolean lattice* $B_n$ consists of the subsets of $[n]$ ordered by inclusion, with $S\wedge T=S\cap T$ and $S\vee T=S\cup T$. Its Hasse diagram is the $n$-dimensional cube. $B_n$ has $\binom nk$ elements of size $k$.

:::

::: {#exm-partition-lattice .example name="The partition lattice"}

The *partition lattice* $\Pi_n$ consists of the set partitions of $[n]$ ordered by refinement: $\pi\le\sigma$ if every block of $\pi$ lies in a block of $\sigma$. Its least element is $1|2|\cdots|n$ and its greatest element is the one-block partition. The meet $\pi\wedge\sigma$ is the common refinement (all non-empty intersections of blocks); the join $\pi\vee\sigma$ merges blocks that are linked by a chain of overlaps alternating between $\pi$ and $\sigma$. For $n=3$: $\hat0=1|2|3$, three atoms $12|3,\ 13|2,\ 23|1$, and $\hat1=123$.

:::

::: {#fig-lattices-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (z) at (0,0) {\tiny $1|2|3$};
\node[box] (a) at (-2.2,1.3) {\tiny $12|3$};
\node[box] (b) at (0,1.3) {\tiny $13|2$};
\node[box] (c) at (2.2,1.3) {\tiny $23|1$};
\node[box] (t) at (0,2.6) {\tiny $123$};
\draw (z)--(a); \draw (z)--(b); \draw (z)--(c); \draw (a)--(t); \draw (b)--(t); \draw (c)--(t);
\end{tikzpicture}
\end{center}
```

The Hasse diagram of the partition lattice $\Pi_3$. It is a lattice but not distributive: the three atoms have pairwise joins equal to $\hat1$ and pairwise meets equal to $\hat0$.

:::

::: {#exm-young-lattice .example name="Young's lattice"}

*Young's lattice* $Y$ consists of all Young diagrams ordered by containment; $\lambda\wedge\mu=\lambda\cap\mu$ and $\lambda\vee\mu=\lambda\cup\mu$ (intersection and union of diagrams are diagrams). Above $\emptyset$ there is one diagram with one box, two with two boxes, three with three boxes, five with four, and so on. For $m,n\ge0$ the diagrams that fit in an $m\times n$ box form a finite sublattice $L(m,n)$, with $\binom{m+n}{m}$ elements (@thm-q-binomial-diagrams).

:::

::: {#prp-lattice-diamonds .proposition name="A diagram covers one more than it is covered by"}

Every Young diagram $\lambda$ is covered in $Y$ by exactly one more diagram than the number of diagrams it covers: it has one more addable than removable box.

:::

::: {.proof}

1. Addable boxes are the outer corners and removable boxes are the inner corners of the boundary path of $\lambda$ (from the bottom of the first column to the end of the first row).

2. Along this path outer and inner corners alternate, starting and ending with an outer corner (the box at the end of the first row, and the box below the first column). Hence there is one more outer corner. $\blacksquare$

:::
