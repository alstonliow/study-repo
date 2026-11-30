---
title: "Cayley's Formula"
sources: [mit18212-22, mit18212-23]
requires: [math/discrete/graph/forests-and-spanning-trees, math/combinatorics/foundations/combinations]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 22-23, in our own wording (proofs of Renyi 1967 and Prufer 1918); proofs written out in steps. The Joyal / Egecioglu-Remmel proof is only mentioned. -->

::: {#thm-cayley .theorem name="Cayley's formula"}

The number of labelled trees on the vertex set $[n]$ is $n^{n-2}$.

:::

For $n=3$ there are $3$ labelled trees (a path with any one of the vertices in the middle), and only one unlabelled tree. Two proofs follow; the first generalizes the statement to make an induction possible.

::: {#def-tree-weight .definition name="Weight of a tree"}

For a tree $T$ on $[n]$ let $x^T=\prod_{i=1}^nx_i^{\deg_T(i)-1}$ and $F_n(x_1,\dots,x_n)=\sum_Tx^T$, summed over all labelled trees on $[n]$. Leaves contribute exponent $0$.

:::

::: {#thm-renyi .theorem name="A generating polynomial for trees (Rényi)"}

$F_n(x_1,\dots,x_n)=(x_1+\dots+x_n)^{n-2}$ for $n\ge1$ for $n\ge2$.

:::

::: {.proof}

1. *Degree.* A tree on $[n]$ has $n-1$ edges, so $\sum_i\deg(i)=2n-2$ and every monomial $x^T$ is homogeneous of degree $2n-2-n=n-2$. Put $R_n=F_n-(x_1+\dots+x_n)^{n-2}$, which is $0$ or homogeneous of degree $n-2$.

2. *Base.* $F_2=1=(x_1+x_2)^0$.

3. *Setting a variable to zero.* Let $n\ge3$. In $F_n$ with $x_n=0$ only the trees in which $n$ has degree $1$ survive, i.e. $n$ is a leaf attached to one of the other vertices. Such a tree is a tree $T'$ on $[n-1]$ together with the choice of the neighbour $i$ of $n$; the weight is $x^{T'}x_i$ (the degree of $i$ goes up by one). Summing over $i$ gives $F_n|_{x_n=0}=F_{n-1}(x_1,\dots,x_{n-1})\,(x_1+\dots+x_{n-1})$.

4. By the induction hypothesis this is $(x_1+\dots+x_{n-1})^{n-3}(x_1+\dots+x_{n-1})=(x_1+\dots+x_n)^{n-2}|_{x_n=0}$, so $R_n|_{x_n=0}=0$. By symmetry $R_n|_{x_i=0}=0$ for every $i$.

5. If $R_n\ne0$ it contains a monomial $x_1^{a_1}\cdots x_n^{a_n}$ with $\sum a_i=n-2<n$, so some $a_i=0$. Setting $x_i=0$ would not kill this monomial (only monomials containing $x_i$ vanish), contradicting step 4. Hence $R_n=0$. $\blacksquare$

:::

::: {.proof}

Proof of @thm-cayley.

Set all $x_i=1$ in @thm-renyi: the left side counts all labelled trees and the right side is $n^{n-2}$. $\blacksquare$

:::

::: {#def-prufer .definition name="Prüfer code"}

For a tree $T$ on $[n]$, $n\ge2$, repeat $n-2$ times: take the leaf with the smallest label, write down the label of its neighbour, and delete the leaf. The sequence $(c_1,\dots,c_{n-2})\in[n]^{n-2}$ is the *Prüfer code* of $T$.

:::

::: {#thm-prufer .theorem name="Prüfer's bijection"}

The Prüfer code is a bijection from labelled trees on $[n]$ to sequences in $[n]^{n-2}$. Each vertex $v$ appears $\deg(v)-1$ times in the code. So the number of trees with prescribed degrees $d_1,\dots,d_n\ge1$ (with $\sum d_i=2n-2$) is the multinomial coefficient $\binom{n-2}{d_1-1,\dots,d_n-1}$.

:::

::: {.proof}

1. *Occurrences.* Each time a vertex $v$ is recorded, one of its edges is removed because a neighbouring leaf is deleted. Vertex $v$ is never recorded after it has itself become a leaf (it is deleted or remains as one of the last two vertices). Every edge of $v$ but one is removed while $v$ is still not a leaf, so $v$ is recorded exactly $\deg(v)-1$ times. In particular the leaves of $T$ are the labels not occurring in the code.

2. *Decoding.* Given $c=(c_1,\dots,c_{n-2})$ let $L=[n]$. For $t=1,\dots,n-2$: let $\ell$ be the smallest element of $L$ not occurring in $(c_t,\dots,c_{n-2})$, join $\ell$ to $c_t$, and delete $\ell$ from $L$. Finally join the two remaining elements of $L$.

3. The leaf deleted at step $t$ of the encoding is exactly this $\ell$: it is the smallest label that is a leaf of the current tree, i.e. the smallest label of $L$ that is not recorded later. So decoding reverses encoding, which proves that the code is injective.

4. Decoding always produces a tree (each step attaches a new vertex $\ell$ to a vertex that stays in $L$ until after it, so no cycles arise, and there are $n-1$ edges), and its code is $c$. So the code is surjective.

5. The degree statement follows from step 1 and counting sequences with the given multiplicities. $\blacksquare$

:::

::: {#exm-prufer .example name="An eight-vertex tree"}

The tree with edges $2\text{-}8,\ 3\text{-}1,\ 4\text{-}5,\ 6\text{-}5,\ 5\text{-}1,\ 1\text{-}8,\ 7\text{-}8$ has the code $(8,1,5,5,1,8)$: delete the leaves $2,3,4,6,5,1$ in this order, recording $8,1,5,5,1,8$. The vertices $1,5,8$ of degree $3$ occur twice each; the leaves $2,3,4,6,7$ do not occur.

:::

::: {#fig-cayley-formula-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (v5) at (2,2) {$5$};
\node[small vertex] (v4) at (1,1.2) {$4$};
\node[small vertex] (v6) at (3,1.2) {$6$};
\node[small vertex] (v7) at (0,0.4) {$7$};
\node[small vertex] (v8) at (4,0.4) {$8$};
\node[small vertex] (v1) at (2,0.4) {$1$};
\node[small vertex] (v3) at (3.2,-0.6) {$3$};
\node[small vertex] (v2) at (4.6,-0.6) {$2$};
\draw (v5)--(v4);
\draw (v5)--(v6);
\draw (v5)--(v1);
\draw (v1)--(v3);
\draw (v1)--(v8);
\draw (v8)--(v7);
\draw (v8)--(v2);
\end{tikzpicture}
\end{center}
```

A tree on $8$ vertices with Prüfer code $(8,1,5,5,1,8)$: the leaves $2,3,4,6,7$ are exactly the labels missing from the code.

:::

::: {#rmk-cayley-joyal .remark name="Another bijection"}

A third bijective proof (Joyal 1981; Egecioglu–Remmel 1986) roots the tree at $1$ and turns the path from $1$ to $n$ into cycles by cutting it at its left-to-right minima, which maps trees onto the functions $f\colon[n]\to[n]$ with $f(1)=1$, $f(n)=n$: there are $n^{n-2}$ of them.

:::
