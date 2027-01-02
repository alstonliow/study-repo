---
title: "Trees"
sources: [fit1058-cn-12.1, fit1058-cn-12.2, cs70-5.4.2]
requires: [math/discrete/graph/connectivity]
status: draft
---

<!-- Migrated from 1058note notes/chapters/10-graph-theory.tex: Trees; Properties of trees. -->
<!-- 2027-01-02: opening added; the six remarks turned into prose or dropped. -->

How few edges can hold a graph together? A connected graph with no edge to spare is a *tree*, and then the number of edges, the paths between vertices and the effect of adding or deleting an edge are all fixed.

## Trees

::: {#def-tree .definition name="Tree"}

A *tree* is a connected graph with no cycles.

:::

::: {#fig-trees-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[dotgraph]
\node (r) at (2,3) {};
\node (a) at (0.5,1.8) {};
\node (b) at (2,1.8) {};
\node (c) at (3.5,1.8) {};
\node (d) at (0,0.5) {};
\node (e) at (1,0.5) {};
\node (f) at (3.5,0.5) {};
\draw (r)--(a) (r)--(b) (r)--(c) (a)--(d) (a)--(e) (c)--(f);
\end{tikzpicture}
\end{center}
```

A tree

:::

## Properties of trees

::: {#def-minimal-connected-graph .definition name="Minimal connected graph"}

A connected graph $G$ is *minimal connected* if deleting any one of its edges disconnects it.

:::

::: {#thm-cn-thm-66 .theorem name="Trees are minimal connected graphs"}

A graph $G$ is a tree if and only if it is a minimal connected graph.

:::

::: {.proof}

($\Rightarrow$) Let $G$ be a tree, and suppose, for contradiction, that some edge $e=\{v,w\}$ can be deleted without disconnecting $G$. Then there is a path from $v$ to $w$ avoiding $e$, and adding $e$ to it gives a cycle, contradicting that $G$ has no cycles.

($\Leftarrow$) Let $G$ be minimal connected, and suppose, for contradiction, that $G$ has a cycle $C$; let $e$ be an edge of $C$. Any walk that uses $e$ can go the other way around $C$ instead, so deleting $e$ leaves the graph connected. This contradicts minimality.

:::

It follows that any two vertices of a tree are joined by exactly one path: two different paths would together contain a cycle.

Among trees on $n$ vertices two are extreme. The path $P_{n-1}$ has the longest possible path (length $n-1$) and the smallest possible maximum degree ($2$). The star $K_{1,n-1}$ has the shortest paths (length at most $2$) and the largest possible maximum degree ($n-1$).

::: {#fig-trees-2}

```{=latex}
\begin{center}
\begin{tikzpicture}[dotgraph]
\node (p1) at (0,0) {};
\node (p2) at (1,0) {};
\node (p3) at (2,0) {};
\node (p4) at (3,0) {};
\node (p5) at (4,0) {};
\draw (p1)--(p2)--(p3)--(p4)--(p5);
\end{tikzpicture}
\qquad
\begin{tikzpicture}[dotgraph]
\node (s0) at (0,0) {};
\node (s1) at (-1.3,1) {};
\node (s2) at (-0.6,1.3) {};
\node (s3) at (0.6,1.3) {};
\node (s4) at (1.3,1) {};
\draw (s0)--(s1) (s0)--(s2) (s0)--(s3) (s0)--(s4);
\end{tikzpicture}
\end{center}
```

$P_4$ (left) and $K_{1,4}$ (right): the two extreme trees on $5$ vertices

:::

::: {#thm-cn-thm-67 .theorem name="Every tree has a leaf"}

Every tree with at least two vertices has a leaf.

:::

::: {.proof}

Take a longest path $v_0,\dots,v_k$ in the tree; $k\ge1$ since there is at least one edge. Any neighbour of $v_k$ other than $v_{k-1}$ is either on the path, giving a cycle, or off it, giving a longer path. Neither is possible, so $\deg(v_k)=1$.

:::

::: {#thm-cn-thm-68 .theorem name="Edges of a tree"}

For every $n\in\mathbb{N}$, every tree on $n$ vertices has $n-1$ edges.

:::

::: {.proof}

We use induction on $n$.

**Base case** ($n=1$): The only tree on one vertex has $0=1-1$ edges.

**Inductive step**: Let $k\ge1$ and assume every tree on $k$ vertices has $k-1$ edges. Let $T$ be a tree on $k+1$ vertices. By @thm-cn-thm-67, $T$ has a leaf $\ell$. Deleting $\ell$ and its one edge gives a graph $S$ that is still connected (no path between other vertices passes through a leaf) and still has no cycles, so $S$ is a tree on $k$ vertices. By the inductive hypothesis $S$ has $k-1$ edges, so $T$ has $(k-1)+1=k$ edges.

By the Principle of Mathematical Induction, the claim holds for all $n$.

:::

So a connected graph on $n$ vertices has at least $n-1$ edges, and has exactly $n-1$ if and only if it is a tree. The proof is left as an exercise (@prob-cs70-5-q3).

## Equivalent definitions

For a graph $G$ on $n$ vertices, the following are equivalent:

1. $G$ is connected and has no cycles (@def-tree);
2. $G$ is connected and has $n-1$ edges;
3. $G$ is connected, and removing any edge disconnects it;
4. $G$ has no cycles, and adding any edge between non-adjacent vertices creates a cycle.

Here $1\iff3$ is @thm-cn-thm-66, $1\implies2$ is @thm-cn-thm-68, and $2\implies1$ follows from the edge count above. For $1\implies4$, the new edge closes the path between its ends. For $4\implies1$, if $G$ were not connected, an edge between two components would create no cycle.

## Rooted trees

::: {#def-rooted-tree .definition name="Rooted tree"}

A *rooted tree* is a tree with one vertex chosen as the *root*. The vertices at distance $k$ from the root form *level* $k$. The *leaves* are the vertices of degree $1$ other than the root, and the other non-root vertices are *internal*. The *depth* of the tree is the largest level that is not empty, that is, the length of a longest path from the root.

:::

Rooted trees describe hierarchies: the folders on a disk, or a search tree, where each comparison moves one level down.
