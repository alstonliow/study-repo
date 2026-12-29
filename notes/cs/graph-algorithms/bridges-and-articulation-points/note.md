---
title: "Bridges and Articulation Points"
sources: []
requires: [cs/graph-algorithms/depth-first-search]
status: draft
---

<!-- Added 2026-11-26 for the CSES graph problems, in our own wording. TODO: add a source. -->

Let $G$ be a connected undirected graph. An edge or vertex is *critical* if deleting it disconnects $G$. A depth-first search finds all critical edges and vertices in $O(|V|+|E|)$ time.

::: {#def-bridge .definition name="Bridge, articulation point"}

A *bridge* is an edge whose deletion disconnects the graph. An *articulation point* (cut vertex) is a vertex whose deletion, with its edges, disconnects the graph.

:::

::: {#def-low-link .definition name="Discovery time and low-link"}

Fix a depth-first search tree and let $\operatorname{tin}(v)$ be the order in which $v$ is discovered. The low-link of $v$ is

$$
\operatorname{low}(v)=\min\bigl(\{\operatorname{tin}(v)\}\cup\{\operatorname{tin}(w): vw\text{ is a back edge}\}\cup\{\operatorname{low}(c): c\text{ a child of }v\}\bigr),
$$

the earliest discovery time reachable from the subtree of $v$ by tree edges downward and at most one back edge.

:::

::: {#thm-bridges .theorem name="Bridges and articulation points by low-links"}

For a DFS tree with root $r$:

1. a tree edge $vc$ ($c$ a child of $v$) is a bridge if and only if $\operatorname{low}(c)>\operatorname{tin}(v)$;
2. a non-root vertex $v$ is an articulation point if and only if some child $c$ has $\operatorname{low}(c)\ge\operatorname{tin}(v)$;
3. the root is an articulation point if and only if it has at least two children.

Back edges are never bridges. All of this is computed in $O(|V|+|E|)$ time.

:::

::: {.proof}

1. *Non-tree edges.* An undirected DFS has only tree edges and back edges (@def-dfs-edge-kinds), so every non-tree edge joins a vertex to an ancestor. It lies on a cycle with tree edges and is not a bridge.

2. *Bridges.* Removing a tree edge $vc$ separates the subtree $T_c$ from the rest unless a back edge leaves $T_c$ to a proper ancestor of $c$, that is, to a vertex discovered no later than $v$. Such an edge exists iff $\operatorname{low}(c)\le\operatorname{tin}(v)$. An edge to $v$ other than the tree edge itself (a parallel edge) counts as a back edge, so the search skips the parent edge by its id, not by its end. Hence $vc$ is a bridge iff $\operatorname{low}(c)>\operatorname{tin}(v)$.

3. *Non-root points.* Removing $v$ separates $T_c$ from the rest iff no back edge leaves $T_c$ to a proper ancestor of $v$, iff $\operatorname{low}(c)\ge\operatorname{tin}(v)$ (the back edge to $v$ itself does not help since $v$ is removed). If every child fails this, each $T_c$ stays connected to the part above $v$.

4. *Root.* The subtrees of different children of $r$ are joined only through $r$ (no edge joins them, since non-tree edges join ancestor and descendant). So removing $r$ leaves as many pieces as $r$ has children.

5. *Time.* Computing $\operatorname{tin}$ and $\operatorname{low}$ is one DFS in which each edge is looked at twice.

:::

::: {#exm-bridges-1 .example name="A bridge between two triangles"}

Take the triangles $\{1,2,3\}$ and $\{4,5,6\}$ joined by the edge $34$. A DFS from $1$ visits $1,2,3,4,5,6$ with discovery times $1,\dots,6$. Then $\operatorname{low}(4)=4>\operatorname{tin}(3)=3$, so $34$ is a bridge, and $3$ and $4$ are articulation points, while the other vertices are not.

:::

::: {#fig-bridges-and-articulation-points-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[graph, x=1.3cm, y=1cm]
\node (1) at (0,0.8) {1}; \node (2) at (0,-0.8) {2}; \node (3) at (1.2,0) {3};
\node (4) at (3,0) {4}; \node (5) at (4.2,0.8) {5}; \node (6) at (4.2,-0.8) {6};
\draw (1)--(2) (2)--(3) (3)--(1) (4)--(5) (5)--(6) (6)--(4);
\draw[hl] (3)--(4);
\end{tikzpicture}
\end{center}
```

@exm-bridges-1: the highlighted edge is the only bridge.

:::

The search below computes both times in one pass ($p$ is the edge by which $v$ was reached) and reports the critical edges and vertices as the tests of @thm-bridges become true. A vertex can pass its test for several children, so articulation points are marks, not a list. On long paths mind the recursion depth (@sec-cs-graph-algorithms-depth-first-search).

```{=latex}
\begin{algorithm}
\caption{Bridges and articulation points}
\begin{algorithmic}
\INPUT Connected graph $G$, root $r$, counters $t,k\gets 0$
\PROCEDURE{DFS}{$v,p$}
    \STATE $t\gets t+1$; $\mathrm{tin}(v)\gets t$; $\mathrm{low}(v)\gets t$
    \FORALL{edges $e=vw\ne p$}
        \IF{$w$ is not yet visited}
            \STATE DFS$(w,e)$
            \STATE $\mathrm{low}(v)\gets\min(\mathrm{low}(v),\mathrm{low}(w))$
            \IF{$\mathrm{low}(w)>\mathrm{tin}(v)$}
                \STATE report $e$ as a bridge
            \ENDIF
            \STATE $k\gets k+1$ if $v=r$ \COMMENT{children of $r$}
            \IF{$\mathrm{low}(w)\ge\mathrm{tin}(v)$ and $v\ne r$}
                \STATE mark $v$ as an articulation point
            \ENDIF
        \ELSE
            \STATE $\mathrm{low}(v)\gets\min(\mathrm{low}(v),\mathrm{tin}(w))$
        \ENDIF
    \ENDFOR
\ENDPROCEDURE
\STATE DFS$(r,\text{none})$
\STATE mark $r$ if it has two or more children ($k\ge 2$)
\end{algorithmic}
\end{algorithm}
```

::: {#fig-bridges-and-articulation-points-2 .animation}
The search on the graph of @exm-bridges-1: $\operatorname{tin}$ and $\operatorname{low}$ grow on the way down and shrink on the way back, and the tests mark the bridge $34$ and the articulation points $3$ and $4$.
:::

## 2-edge-connected components and the bridge tree

<!-- Added 2026-12-28: components, bridge tree and orientation, our own wording. -->

Without its bridges, what is left of $G$ are pieces that no single edge deletion can break apart. A run in numbers is @exm-bridges-and-articulation-points-bridge-tree.

::: {#def-two-edge-component .definition name="2-edge-connected component, bridge tree"}

Delete all bridges of $G$. The connected components of what remains are the *2-edge-connected components* of $G$. The *bridge tree* has one node for each of them and, for each bridge, an edge joining the nodes of its two ends.

:::

To compute them, find the bridges, then run any search that never crosses a bridge; each new start gives one component. The time is $O(|V|+|E|)$.

::: {#prp-bridge-tree .proposition name="The bridge tree and separated pairs"}

Let $n=|V|$.

1. The bridge tree is a tree.
2. The bridges whose deletion separates $u$ from $x$ are those on the tree path between their nodes. So no edge deletion separates $u$ from $x$ exactly when they are in one component.
3. If the tree edge $vc$ of the DFS is a bridge and $s$ is the number of vertices in the subtree of $c$, then deleting $vc$ separates $s(n-s)$ pairs of vertices.

:::

::: {.proof}

1. A bridge joins two different components: a walk between its ends without bridges would close a cycle through it. The tree is connected because $G$ is. A cycle in the tree, filled in with walks inside the components, would again give a cycle of $G$ through a bridge.

2. Deleting an edge that is not a bridge separates nothing. Deleting a bridge removes one edge of the bridge tree, and each component stays connected. So it separates $u$ from $x$ exactly when that edge is on the path between their nodes.

3. The vertices of the subtree stay joined by tree edges, and so do all the others, which hang from the root. So the two sides have $s$ and $n-s$ vertices.

:::

The sizes $s$ are computed on the way back: $1$ for the vertex, plus the sizes of its children.

::: {#prp-bridge-orientation .proposition name="Strongly connected orientation"}

The edges of a connected undirected graph can be directed so that the digraph is strongly connected if and only if the graph has no bridge. For a graph without bridges, direct every tree edge of a DFS downwards and every other edge from the descendant to the ancestor.

:::

::: {.proof}

1. *Necessity.* Direct a bridge from $a$ to $b$. A walk from $b$ back to $a$ would have to use the bridge from $b$ to $a$, which is not allowed.

2. *From the root.* The root reaches every vertex along tree edges.

3. *To the root,* by induction on $\operatorname{tin}$. Let $c$ be a child of $v$. Since $vc$ is not a bridge, $\operatorname{low}(c)\le\operatorname{tin}(v)<\operatorname{tin}(c)$ (@thm-bridges).

4. So from $c$ a walk goes down tree edges and then along one back edge to an ancestor $w$ with $\operatorname{tin}(w)=\operatorname{low}(c)$. By induction $w$ reaches the root, hence so does $c$.

:::

In a program, direct each edge away from the end that examines it first: tree edges then point downwards, and a back edge is first examined by the descendant.
