---
title: "Distributive Lattices and Order Ideals"
sources: [mit18212-15, mit18212-16]
requires: [math/combinatorics/posets-and-lattices/lattices]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 15-16, in our own wording; proofs written out in steps. -->

::: {#def-distributive-lattice .definition name="Distributive lattice"}

A lattice $L$ is *distributive* if $x\wedge(y\vee z)=(x\wedge y)\vee(x\wedge z)$ and $x\vee(y\wedge z)=(x\vee y)\wedge(x\vee z)$ for all $x,y,z$.

:::

::: {#exm-distributive .example name="Examples and a counterexample"}

$B_n$, $Y$ and $L(m,n)$ are distributive, since union and intersection of sets distribute over each other. The partition lattice $\Pi_n$ for $n\ge3$ is not: with $x=12|3$, $y=13|2$, $z=23|1$ we get $x\vee(y\wedge z)=x$ but $(x\vee y)\wedge(x\vee z)=\hat1$.

:::

::: {#def-order-ideal .definition name="Order ideal"}

An *order ideal* of a poset $P$ is a subset $I\subseteq P$ with: $x\in I$ and $y\le x$ imply $y\in I$. Let $J(P)$ be the poset of order ideals of $P$ ordered by inclusion.

:::

::: {#prp-j-distributive .proposition name="J(P) is distributive"}

For every poset $P$, $J(P)$ is a distributive lattice with $I\wedge I'=I\cap I'$ and $I\vee I'=I\cup I'$.

:::

::: {.proof}

1. The intersection and the union of two order ideals are order ideals.

2. They are therefore the meet and join in $J(P)$, and distributivity follows from that of sets. $\blacksquare$

:::

::: {#thm-birkhoff .theorem name="Birkhoff's fundamental theorem for finite distributive lattices"}

Every finite distributive lattice $L$ is isomorphic to $J(P)$ for a finite poset $P$, namely the subposet of *join-irreducible* elements of $L$ (the elements $x\ne\hat0$ that are not a join $y\vee z$ of two strictly smaller elements). The correspondence $P\mapsto J(P)$ is a bijection between finite posets (up to isomorphism) and finite distributive lattices.

:::

<!-- TODO: proof of L = J(join-irreducibles) (Problem Set 2, Problem 6; the lecture only sketches it). -->

::: {#exm-j-of-v .example name="A small case"}

For the poset $P$ with $a<b$, $a<c$ the order ideals are $\emptyset,\{a\},\{a,b\},\{a,c\},\{a,b,c\}$, and $J(P)$ is a diamond with a tail: $\emptyset\lessdot\{a\}\lessdot\{a,b\},\{a,c\}\lessdot\{a,b,c\}$. The join-irreducible elements of this lattice are exactly the three non-extreme ones $\{a\}$, $\{a,b\}$, $\{a,c\}$, forming a copy of $P$.

:::

::: {#fig-distributive-lattices-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (e) at (0,0) {\tiny $\emptyset$};
\node[box] (a) at (0,1.2) {\tiny $\{a\}$};
\node[box] (ab) at (-1.6,2.4) {\tiny $\{a,b\}$};
\node[box] (ac) at (1.6,2.4) {\tiny $\{a,c\}$};
\node[box] (abc) at (0,3.6) {\tiny $\{a,b,c\}$};
\draw (e)--(a); \draw (a)--(ab); \draw (a)--(ac); \draw (ab)--(abc); \draw (ac)--(abc);
\node[small vertex] (pa) at (4.2,0.8) {$a$};
\node[small vertex] (pb) at (3.4,2.0) {$b$};
\node[small vertex] (pc) at (5.0,2.0) {$c$};
\draw (pa)--(pb); \draw (pa)--(pc); \node[lab,tick] at (4.2,3.0) {$P$};
\node[lab,tick] at (0,4.3) {$J(P)$};
\end{tikzpicture}
\end{center}
```

The poset $P$ (right) and its lattice of order ideals $J(P)$ (left); the three non-extreme elements of $J(P)$ are join-irreducible and form a copy of $P$.

:::

::: {#def-ranked-poset .definition name="Ranked poset"}

A poset $P$ is *ranked* if there is a function $\rho\colon P\to\{0,1,2,\dots\}$ with $\rho(x)=0$ for minimal $x$ and $\rho(y)=\rho(x)+1$ whenever $x\lessdot y$.

:::

::: {#prp-j-ranked .proposition name="Rank of an ideal"}

If $P$ is finite then $J(P)$ is ranked by $\rho(I)=|I|$, and $\rho(I\vee I')+\rho(I\wedge I')=\rho(I)+\rho(I')$.

:::

::: {.proof}

1. If $I\lessdot I'$ in $J(P)$ then $I'\setminus I$ has one element: otherwise adding the elements of $I'\setminus I$ one at a time (in an order compatible with $P$, e.g. a minimal element of $I'\setminus I$ first) gives a chain of ideals strictly between. So $|I'|=|I|+1$.

2. The modularity relation is the inclusion–exclusion identity $|I\cup I'|+|I\cap I'|=|I|+|I'|$. $\blacksquare$

:::

::: {#prp-l-mn .proposition name="Young diagrams in a box as ideals"}

Let $[m]\times[n]$ be the product of two chains (@def-product-poset). Then $J([m]\times[n])\cong L(m,n)$, and the number of elements of rank $i$ is the coefficient of $q^i$ in $\binom{m+n}{m}_q$.

:::

::: {#def-product-poset .definition name="Product of posets"}

For posets $P,Q$ the product $P\times Q$ has elements $(p,q)$ and $(p,q)\le(p',q')$ iff $p\le p'$ and $q\le q'$. Write $[n]$ for a chain with $n$ elements.

:::

::: {.proof}

An order ideal of $[m]\times[n]$ is a set of cells closed under moving up and to the left, i.e. a Young diagram in an $m\times n$ box; inclusion is containment. Its rank is the number of boxes, so the rank numbers are the numbers of diagrams with $i$ boxes, which by @thm-q-binomial-diagrams are the coefficients of $\binom{m+n}{m}_q$. $\blacksquare$

:::
