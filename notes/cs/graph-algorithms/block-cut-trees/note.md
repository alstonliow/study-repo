---
title: "Block-Cut Trees"
sources: []
requires: [cs/graph-algorithms/bridges-and-articulation-points]
status: draft
---

<!-- Added 2026-12-01 for the CSES advanced graph problems, in our own wording. TODO: add a source. -->

The articulation points of a graph (@sec-cs-graph-algorithms-bridges-and-articulation-points) cut it into biconnected pieces. Arranging the pieces and cut vertices in a tree makes path questions of the form "which vertices must every route pass through?" easy.

::: {#def-bct-block .definition name="Block"}

A *block* (biconnected component) of a connected graph is a maximal subgraph with no articulation point of its own, that is, a maximal set of vertices where any two lie on a common simple cycle, or a single edge that is a bridge. Every edge lies in exactly one block, and two blocks share at most one vertex, which is an articulation point.

:::

::: {#def-bct .definition name="Block-cut tree"}

The *block-cut tree* has one *round* node for each block and one *square* node for each articulation point $v$; the square node of $v$ is joined to the round node of every block containing $v$. (In the variant used for queries, a round node is made for every block and every vertex of the original graph is kept: each block node is joined to all its vertices.)

:::

::: {#thm-bct-tree .theorem name="It is a tree"}

For a connected graph the block-cut tree is a tree with $O(n)$ nodes. It can be built in $O(n+m)$ time by the lowlink depth-first search.

:::

::: {.proof}

1. Two blocks share at most one vertex, and any cycle in the block-cut graph would give a simple cycle in the original graph passing through several blocks, which would merge them into one block. So the graph is acyclic.

2. The original graph is connected, hence so is the block-cut graph, and therefore it is a tree.

3. During the DFS, when a child $c$ of $u$ has $\mathrm{low}(c)\ge\mathrm{tin}(u)$, pop the stack of vertices down to $c$: these vertices together with $u$ form a block. Each vertex is popped once, and each block is created once, so the total size is $O(n)$ and the time $O(n+m)$. $\square$

:::

::: {#thm-bct-cut-vertices-on-path .theorem name="Cut vertices separating two vertices"}

For vertices $s\ne t$, the vertices whose removal disconnects $s$ from $t$ are exactly the square nodes (articulation points) on the tree path between $s$ and $t$, other than $s$ and $t$ themselves.

:::

::: {.proof}

1. Every path from $s$ to $t$ in the graph corresponds to a walk in the block-cut tree between their nodes, so it passes through every cut node on the tree path.

2. Conversely, for each cut node $v$ strictly between them, $s$ and $t$ lie in different components of the tree minus $v$, which corresponds to different components of $G-v$. $\square$

:::

::: {#exm-bct-1 .example name="Two triangles sharing a vertex"}

Triangles $\{1,2,3\}$ and $\{3,4,5\}$ have one articulation point, $3$. The block-cut tree is a path: block $A$, node $3$, block $B$. Removing $3$ separates $1,2$ from $4,5$, and the tree path from $1$ to $4$ contains only $3$.

:::

::: {#rmk-bct-1 .remark name="Queries"}

To list or count the forbidden vertices of many queries, root the tree and use a prefix count of cut nodes along root paths together with the lowest common ancestor (@sec-cs-range-queries-lowest-common-ancestor): the count on $s\to t$ is $c(s)+c(t)-2c(\mathrm{lca})+[\mathrm{lca}\text{ is a cut node}]$ with the appropriate adjustment for $s,t$ themselves. Critical-city problems on a directed graph need dominator trees, not block-cut trees.

:::
