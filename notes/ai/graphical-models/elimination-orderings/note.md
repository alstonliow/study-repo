---
title: "Elimination Orderings and Treewidth"
sources: [cs228-3]
requires: [ai/graphical-models/markov-random-fields]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Variable elimination", running time and ordering heuristics, in our own wording; the cycle example is our own. -->

Variable elimination (@def-variable-elimination) is exact for any order, but its cost is set by the largest factor it creates (@prp-variable-elimination-cost), and that depends strongly on the order. In an MRF the order has a graph picture.

::: {#def-induced-graph .definition name="Elimination on a graph, induced width, treewidth"}

To eliminate a node $v$ from an undirected graph, join all its neighbours pairwise by *fill edges* and delete $v$. The factor created has the scope $\{v\}\cup N(v)$. For an order $\pi$, the *induced width* is the largest $|N(v)|$ met over the elimination, and the *treewidth* of the graph is the least induced width over all orders.

:::

Along an order $\pi$ the largest factor has $\text{(induced width)}+1$ variables, so VE costs $O(n\,d^{w+1})$ with $d$ values per variable. Finding an optimal order is NP-hard. Three greedy heuristics are used: *min-neighbours* eliminates the node with the fewest neighbours, *min-weight* the one minimising the product of its neighbours' domain sizes, and *min-fill* the one adding the fewest fill edges.

::: {#exm-elimination-cycle .example name="A cycle has treewidth $2$"}

On the cycle $A\text{–}B\text{–}C\text{–}D\text{–}A$, eliminating $A$ joins its neighbours $B,D$ by a fill edge and creates a factor over $\{A,B,D\}$; what remains is the triangle $B,C,D$, in which any node has two neighbours. So the induced width is $2$ and the largest factor has $3$ variables, whatever the starting node. No order gives width $1$, since a graph with a cycle is not a tree. The cycles of a grid of side $m$ force a treewidth of order $m$, which is why exact inference in large grids is infeasible.

:::

::: {#fig-elimination-orderings-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (A) at (0,1.4) {$A$};
\node[small vertex] (B) at (1.6,1.4) {$B$};
\node[small vertex] (C) at (1.6,0) {$C$};
\node[small vertex] (D) at (0,0) {$D$};
\draw (A) -- (B); \draw (B) -- (C); \draw (C) -- (D); \draw (D) -- (A);
\draw[->] (2.4,0.7) -- node[lab,above] {eliminate $A$} (4.4,0.7);
\node[small vertex] (B2) at (5.4,1.4) {$B$};
\node[small vertex] (C2) at (6.2,0) {$C$};
\node[small vertex] (D2) at (4.6,0) {$D$};
\draw (B2) -- (C2); \draw (C2) -- (D2); \draw[hl] (D2) -- (B2);
\end{tikzpicture}
\end{center}
```

Eliminating $A$ adds the fill edge $B\text{–}D$ (highlighted).

:::

The cliques created during elimination, with the family-preservation and running-intersection properties, form a junction tree (@def-junction-tree), so a good order gives a good tree.
