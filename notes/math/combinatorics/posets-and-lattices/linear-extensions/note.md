---
title: "Linear Extensions and Hook Length Formulas for Posets"
sources: [mit18212-6, mit18212-7]
requires: [math/discrete/relations/partial-orders, math/combinatorics/young-tableaux/hook-length-formula]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 6-7, in our own wording; proofs written out in steps. -->

::: {#def-cover-hasse .definition name="Covering relation and Hasse diagram"}

In a poset $P$, $a$ is *covered by* $b$, written $a\lessdot b$, if $a<b$ and there is no $c$ with $a<c<b$. The *Hasse diagram* of a finite poset is the graph on $P$ with an edge for each covering relation, drawn with $b$ above $a$ whenever $a\lessdot b$. In a finite poset the covering relations determine the order.

:::

::: {#def-linear-extension .definition name="Linear extension"}

A *linear extension* of a finite poset $P$ with $n$ elements is a bijection $f\colon P\to\{1,\dots,n\}$ with $a\le b\Rightarrow f(a)\le f(b)$. Write $e(P)$ for their number.

:::

::: {#exm-linear-extension .example name="A small poset"}

Let $P=\{a,b,c,d,e\}$ with $a\lessdot b,\ a\lessdot c,\ b\lessdot d,\ c\lessdot d,\ c\lessdot e$. One linear extension is $a\mapsto1,\ b\mapsto2,\ c\mapsto3,\ e\mapsto4,\ d\mapsto5$.

:::

::: {#fig-linear-extensions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {$1$}; \node[small vertex] (b) at (-0.9,1) {$2$}; \node[small vertex] (c) at (0.9,1) {$3$};
\node[small vertex] (d) at (-0.9,2) {$5$}; \node[small vertex] (e) at (2.1,2) {$4$};
\draw (a)--(b); \draw (a)--(c); \draw (b)--(d); \draw (c)--(d); \draw (c)--(e);
\node[lab,tick,anchor=east] at (-1.3,0) {$a$}; \node[lab,tick,anchor=east] at (-1.3,1) {$b$}; \node[lab,tick,anchor=west] at (1.3,1) {$c$}; \node[lab,tick,anchor=east] at (-1.3,2) {$d$}; \node[lab,tick,anchor=west] at (2.5,2) {$e$};
\end{tikzpicture}
\end{center}
```

The Hasse diagram of the poset of @exm-linear-extension with the labels of the linear extension $a,b,c,e,d\mapsto1,2,3,4,5$ written in the vertices. Larger elements are drawn higher.

:::

::: {#prp-syt-linear-extension .proposition name="Tableaux are linear extensions"}

Order the boxes of a Young diagram $\lambda$ by $(i,j)\le(i',j')$ iff $i\le i'$ and $j\le j'$. A standard Young tableau of shape $\lambda$ is a linear extension of this poset, so $e(\lambda)=f^\lambda=n!/H(\lambda)$ by @thm-hook-length.

:::

Such a closed formula does not exist for general posets, but it does for rooted trees.

::: {#def-rooted-tree-poset .definition name="Poset of a rooted tree"}

A rooted tree $T$ is a poset in which the root is the smallest element and $a<b$ when $a$ is on the path from the root to $b$. For $a\in T$ let $h(a)$ be the number of vertices in the subtree below $a$, including $a$.

:::

::: {#thm-tree-hook .theorem name="Hook length formula for rooted trees"}

If $T$ is a rooted tree with $n$ vertices then
$$
e(T)=\frac{n!}{\prod_{a\in T}h(a)}.
$$

:::

::: {.proof}

1. Induct on $n$; for $n=1$ both sides are $1$.

2. In a linear extension the root gets the label $1$. Let the root have subtrees $T_1,\dots,T_m$ with $n_1,\dots,n_m$ vertices, $\sum n_i=n-1$.

3. Choose which labels go to which subtree: $\dfrac{(n-1)!}{n_1!\cdots n_m!}$ ways. Within each subtree the labels must give a linear extension of $T_i$, independently, so $e(T)=\dfrac{(n-1)!}{n_1!\cdots n_m!}\prod_ie(T_i)$.

4. By induction $e(T_i)=n_i!/\prod_{a\in T_i}h(a)$, so $e(T)=\dfrac{(n-1)!}{\prod_{a\ne\text{root}}h(a)}=\dfrac{n!}{\prod_{a}h(a)}$, since $h(\text{root})=n$. $\blacksquare$

:::

::: {#exm-tree-hook .example name="A path and a star"}

A chain of $n$ vertices has $h=n,n-1,\dots,1$ and one linear extension. A root with $n-1$ leaf children has $h=n,1,\dots,1$ and $e=(n-1)!$.

:::

::: {#thm-shifted-hook .theorem name="Shifted hook length formula (Thrall, 1952)"}

A *shifted Young diagram* of a partition $\lambda$ into distinct parts has row $i$ shifted by $i-1$ boxes to the right. Its standard fillings (increasing along rows and down columns) number $n!/\prod_{a}h(a)$, where $h(a)$ is the hook length with a "broken leg": the hook of $a=(i,j)$ consists of $a$, the boxes to its right in row $i$, the boxes below it in column $j$ and, if column $j$ ends on the main diagonal, also all boxes of row $j+1$.

:::

<!-- TODO: proof. The lecture only cites it (Thrall 1952; a hook-walk proof is due to Sagan, 1980). -->
