---
title: "Minimum Spanning Trees"
sources: [mit6046-12, clrs3e-23]
requires: [math/discrete/graph/forests-and-spanning-trees]
aliases: [cs/graph-optimization/minimum-spanning-trees, cs/graph-algorithms/minimum-spanning-trees]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lecture 12, in our own wording; proofs written out in steps. The definition is @def-minimum-spanning-tree. On 2026-11-25 the algorithms moved to their own notes (one algorithm per note, SPEC §8.6); this note is their overview. -->

Let $G=(V,E)$ be a connected undirected graph with edge weights $w$. A *minimum spanning tree* (MST) is a spanning tree (@def-spanning-tree) of least total weight (@def-minimum-spanning-tree). Both classical algorithms are greedy, and both are justified by one property of cuts.

A cut with its safe edge, and two different MSTs, are worked in @exm-mst-cut-nine-vertices.

::: {#def-cut-respect .definition name="Cut, crossing edge"}

A *cut* $(S,V\setminus S)$ is a split of the vertices into two non-empty parts. An edge *crosses* the cut if it has one end in each part. A cut *respects* a set $A$ of edges if no edge of $A$ crosses it.

:::

::: {#thm-cut-property .theorem name="Cut property"}

Let $A$ be a set of edges contained in some MST, let $(S,V\setminus S)$ be a cut that respects $A$, and let $e$ be a lightest edge crossing the cut. Then $A\cup\{e\}$ is contained in some MST.

:::

::: {.proof}

1. Let $T$ be an MST containing $A$. If $e\in T$ we are done; otherwise add $e=\{u,v\}$ to $T$, which creates exactly one cycle (@sec-math-discrete-graph-trees).

2. The cycle crosses the cut at $e$, and since it returns to its start it crosses the cut again at some other edge $e'$ of $T$. As the cut respects $A$, $e'\notin A$.

3. $T'=T-e'+e$ is again a spanning tree (removing $e'$ breaks the only cycle), it contains $A\cup\{e\}$, and $w(T')=w(T)-w(e')+w(e)\le w(T)$ because $e$ is a lightest crossing edge.

4. So $T'$ is an MST containing $A\cup\{e\}$.

:::

The cut property says which edges may be taken. Cycles say which may be left out.

::: {#prp-cycle-property .proposition name="Cycle property"}

Let $e$ be an edge of a cycle $C$ of $G$ such that no edge of $C$ is heavier than $e$. Then some MST does not contain $e$. If every other edge of $C$ is lighter than $e$, no MST contains $e$.

:::

::: {.proof}

1. Let $T$ be an MST that contains $e=\{u,v\}$; if there is none, both claims hold. Removing $e$ from $T$ leaves two trees; let $S$ be the vertex set of the one with $u$.

2. The rest of $C$ is a path from $u$ to $v$, so one of its edges $f$ crosses the cut $(S,V\setminus S)$. The only edge of $T$ that crosses it is $e$, so $f\notin T$.

3. $T'=T-e+f$ joins the two trees again, so it is a spanning tree, and
$$\begin{aligned}
w(T')&=w(T)-w(e)+w(f)\\
&\le w(T).
\end{aligned}$$
So $T'$ is an MST without $e$.

4. If $f$ is lighter than $e$, then $w(T')<w(T)$, which is impossible for an MST $T$. So in that case no MST contains $e$.

:::

A heaviest edge of a cycle can therefore be deleted from $G$: what remains is connected and still contains an MST of $G$.

Together the two properties decide for a single edge whether it can be used.

::: {#prp-mst-edge-test .proposition name="Which edges lie in some MST"}

The edge $e=\{u,v\}$ lies in some MST of $G$ if and only if the edges lighter than $e$ do not connect $u$ and $v$.

:::

::: {.proof}

1. Suppose the lighter edges do not connect $u$ and $v$. Let $S$ be the set of vertices that they connect with $u$. No lighter edge crosses the cut $(S,V\setminus S)$, and $e$ does, so $e$ is a lightest crossing edge. By @thm-cut-property with $A=\emptyset$, some MST contains $e$.

2. Suppose lighter edges form a path from $u$ to $v$. Together with $e$ it is a cycle in which every other edge is lighter than $e$. By @prp-cycle-property no MST contains $e$.

:::

To test all edges, go through them in order of weight with a union-find. For all edges of one weight together, first ask whether their ends are in different sets, and only then join the ends.

An MST also gives the best paths if only the heaviest edge of a path counts.

::: {#prp-mst-bottleneck .proposition name="Smallest largest edge"}

Let $T$ be an MST. The largest weight on the path from $u$ to $v$ in $T$ is the smallest possible among all paths from $u$ to $v$ in $G$.

:::

::: {.proof}

1. Let $e$ be an edge of largest weight on the path in $T$. Removing $e$ from $T$ leaves two trees, one with $u$ and one with $v$.

2. Any path from $u$ to $v$ in $G$ has an edge $f$ that joins the two trees, and $T-e+f$ is a spanning tree. Since $T$ is an MST, $w(f)\ge w(e)$.

:::

## The algorithms

Kruskal's algorithm (@sec-cs-spanning-trees-kruskal) and Prim's algorithm (@sec-cs-spanning-trees-prim) have their own notes.

| algorithm | grows | data structure | time $O(\cdot)$ |
|---|---|---|---|
| Kruskal (@thm-kruskal) | a forest, lightest edge between two trees | union-find | $\lvert E\rvert\log\lvert V\rvert$ |
| Prim (@thm-prim) | one tree, lightest edge leaving it | binary heap | $\lvert E\rvert\log\lvert V\rvert$ |
| Prim (@thm-prim) | one tree, lightest edge leaving it | Fibonacci heap | $\lvert E\rvert+\lvert V\rvert\log\lvert V\rvert$ |

The cut property is the "greedy choice" property, and contracting the chosen edge leaves a smaller MST problem ("optimal substructure"). Problems with this exchange structure in general are called *matroids*, and for them the greedy algorithm is always optimal. Other greedy algorithms, such as the one of @thm-earliest-finish, need a proof of their own. With negative weights nothing changes: only the order of the weights matters.

Sometimes a component may also be started at a vertex $v$ for a price $c_v$, for example by building a power station there. Then add a new vertex and join it to every $v$ by an edge of weight $c_v$. A spanning tree of the new graph chooses the stations and the connections at once.
