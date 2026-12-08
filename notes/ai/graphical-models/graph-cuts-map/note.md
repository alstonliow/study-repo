---
title: "MAP Inference by Graph Cuts"
sources: [cs228-5]
requires: [ai/graphical-models/markov-random-fields, cs/graph-optimization/maximum-flow]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "MAP inference", graph cuts part, in our own wording; the three-node example is our own and was checked by enumeration in Python. -->

MAP inference, $\arg\max_x\sum_c\theta_c(x_c)$ with $\theta_c=\log\phi_c$, is easier than marginals because $\log Z$ does not depend on $x$ and drops out. Max-product (@def-max-product) solves it on trees; for some models with many loops, such as binary image segmentation, a reduction to minimum cut gives the exact answer.

::: {#def-potts-energy .definition name="Binary Potts-type energy"}

Take binary variables $x_u\in\{0,1\}$ with $p(x)\propto\exp(-E(x))$ and
$$
E(x)=\sum_uE_u(x_u)+\sum_{(u,v)\in\mathcal E}\lambda_{uv}\,\mathbf 1[x_u\ne x_v],\qquad\lambda_{uv}\ge0,
$$
so MAP is the minimisation of $E$. Subtracting $\min E_u$ from $E_u$ changes $p$ only by a constant factor, so assume $E_u\ge0$ with $E_u(0)=0$ or $E_u(1)=0$ for each $u$. The pairwise term penalises disagreement between neighbours, as in image segmentation where adjacent pixels should share a label.

:::

::: {#thm-graph-cut-map .theorem name="MAP as a minimum cut"}

Build a graph from the model's graph with weights $\lambda_{uv}$ on its edges, a source $s$ and a sink $t$. Join $s$ to every $u$ with $E_u(0)=0$ by an edge of weight $E_u(1)$, and every $v$ with $E_v(1)=0$ to $t$ by an edge of weight $E_v(0)$. Then the minimum cost of an $s$–$t$ cut equals $\min_xE(x)$, and a minimum cut with $s$-side $S$ yields a minimiser by $x_u=0$ for $u\in S$, $x_u=1$ otherwise.

:::

::: {.proof}

1. Every $s$–$t$ cut is determined by the set $S\ni s$, and labelling $x_u=0$ for $u\in S$, $x_u=1$ for $u\notin S$ gives a bijection between cuts and assignments.
2. An edge $u\text{–}v$ of the model crosses the cut exactly when $x_u\ne x_v$, contributing $\lambda_{uv}=\lambda_{uv}\mathbf 1[x_u\ne x_v]$.
3. The edge $s\to u$ (present when $E_u(0)=0$) crosses the cut exactly when $u\notin S$, that is $x_u=1$, contributing $E_u(1)=E_u(x_u)$; if $x_u=0$ then $E_u(0)=0$ is also matched by no cost. The edge $v\to t$ crosses exactly when $v\in S$, that is $x_v=0$, contributing $E_v(0)=E_v(x_v)$, while $x_v=1$ costs $E_v(1)=0$.
4. So the cost of the cut equals $E(x)$, and minimising over cuts minimises over assignments. A minimum cut is found by max-flow min-cut (@thm-max-flow-min-cut).

:::

Unlike the junction tree (@thm-junction-tree-exact) this works whatever the treewidth. It extends to other submodular pairwise energies.

::: {#exm-graph-cut-small .example name="Three variables on a path"}

Variables $u\text{–}v\text{–}w$ with $\lambda=2$ on both edges, $E_u=(0,3)$, $E_v=(2,0)$, $E_w=(0,1)$ (values at $x=0,1$). The graph has $s\to u$ of weight $3$, $s\to w$ of weight $1$, and $v\to t$ of weight $2$, plus the two edges of weight $2$. Enumerating all eight assignments, the minimum energy is $E(0,0,0)=2$ (the next lowest is $E(0,1,1)=3$). The cut $S=\{s,u,v,w\}$ crosses only $v\to t$ at cost $2$, which is minimal, in agreement with the theorem.

:::

::: {#fig-graph-cuts-map-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (s) at (0,1) {$s$};
\node[small vertex] (u) at (2,2) {$u$};
\node[small vertex] (v) at (4,1) {$v$};
\node[small vertex] (w) at (2,0) {$w$};
\node[small vertex] (t) at (6,1) {$t$};
\draw[->] (s) -- node[lab,above] {$3$} (u);
\draw[->] (s) -- node[lab,below] {$1$} (w);
\draw (u) -- node[lab,above] {$2$} (v);
\draw (w) -- node[lab,below] {$2$} (v);
\draw[->,hl] (v) -- node[lab,above] {$2$} (t);
\end{tikzpicture}
\end{center}
```

The augmented graph of the example; the highlighted edge is the minimum cut.

:::
