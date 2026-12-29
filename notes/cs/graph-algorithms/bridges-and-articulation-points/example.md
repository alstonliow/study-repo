<!-- Added 2026-12-28: a run of low-links, components, bridge tree and orientation on our own graph, computed by a script. -->

::: {#exm-bridges-and-articulation-points-bridge-tree .example name="Low-links, bridge tree and orientation" level="medium"}

*Problem:* The graph has the vertices $1,\dots,9$ and the edges, in this order, $12$, $23$, $31$, $34$, $45$, $56$, $67$, $74$, $68$, $89$ and a second copy of $89$. Find the bridges, the 2-edge-connected components and the separated pairs. Then add the edge $92$ and direct all edges.

*Solution:*

1. Search from $1$, taking edges in the order listed. It visits $1,2,\dots,9$ in this order, so $\operatorname{tin}(v)=v$.

| $v$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
|---|---|---|---|---|---|---|---|---|---|
| $\operatorname{low}(v)$ | 1 | 1 | 1 | 4 | 4 | 4 | 4 | 8 | 8 |
| subtree size | 9 | 8 | 7 | 6 | 5 | 4 | 1 | 2 | 1 |

2. The back edges are $31$, $74$ and the second copy of $89$. The last one gives $\operatorname{low}(9)=8$: it is not the edge by which $9$ was reached.

3. Tree edges with $\operatorname{low}(c)>\operatorname{tin}(v)$ are the bridges: $34$ ($4>3$) and $68$ ($8>6$). The articulation points are $3,4,6,8$.

4. Without the bridges the components are $A=\{1,2,3\}$, $B=\{4,5,6,7\}$, $C=\{8,9\}$. The bridge tree is the path $A-B-C$.

5. Bridge $34$: the subtree of $4$ has $6$ vertices, so it separates $6\cdot3=18$ pairs. Bridge $68$: $2\cdot7=14$ pairs.

6. Add the edge $92$ at the end of the list. The tree stays the same, and the new back edge gives $\operatorname{low}(9)=2$. Now

| $v$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
|---|---|---|---|---|---|---|---|---|---|
| $\operatorname{low}(v)$ | 1 | 1 | 1 | 2 | 2 | 2 | 4 | 2 | 2 |

7. No $\operatorname{low}(c)$ exceeds $\operatorname{tin}(v)$, so there is no bridge. Directing each edge away from the end that examines it first gives $1\to2\to3\to1$, $3\to4\to5\to6\to7\to4$, $6\to8\to9$, $9\to8$ (the second copy) and $9\to2$. From $9$ one gets back to $2$, so the digraph is strongly connected.

:::
