---
title: "Systems of Difference Constraints"
sources: [cs97si-7, clrs3e-24]
requires: [cs/shortest-paths/bellman-ford]
aliases: [cs/graph-algorithms/difference-constraints]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 from Stanford CS 97SI (Winter 2011-12), Lecture 7, in our own wording; proofs written out in steps. The examples and figure are our own; values checked by computation. -->
<!-- 2026-12-30: the statement on the largest difference x_t - x_s and its proof are our own, checked by brute force. -->

Given bounds on differences, such as $x_2-x_1\le3$ and $x_3-x_2\le-2$, can all of them hold at once, and for which values? Each bound looks like the triangle inequality of shortest paths. So the system is a graph, and Bellman–Ford (@thm-bellman-ford) either solves it or proves that it has no solution.

::: {#def-difference-constraints .definition name="System of difference constraints, constraint graph"}

A *system of difference constraints* on real variables $x_1,\dots,x_n$ is a finite set of inequalities

$$
x_j-x_i\le c_{ij}.
$$

Its *constraint graph* has vertices $0,1,\dots,n$, an edge $i\to j$ of weight $c_{ij}$ for every constraint, and an edge $0\to i$ of weight $0$ for every $i$.

:::

::: {#thm-difference-constraints .theorem name="Solving difference constraints"}

Let $\delta(v)$ be the shortest-path distance from $0$ in the constraint graph. If the graph has no negative cycle, then $x_i=\delta(i)$ is a solution of the system. If it has a negative cycle, the system has no solution. So one run of Bellman–Ford from $0$ decides the system in $O(nm)$ time for $m$ constraints.

:::

::: {.proof}

1. *Distances are finite.* Every vertex is reachable from $0$ by its edge of weight $0$, so without negative cycles every $\delta(i)$ is a real number with $\delta(i)\le0$.

2. *Solution.* For each edge $i\to j$ the triangle inequality of shortest paths gives $\delta(j)\le\delta(i)+c_{ij}$, which is exactly the constraint $x_j-x_i\le c_{ij}$ for $x=\delta$.

3. *Infeasible.* A negative cycle $v_1\to v_2\to\dots\to v_k\to v_1$ cannot pass through $0$, which has no incoming edges, so all its edges are constraints. Adding the inequalities $x_{v_{t+1}}-x_{v_t}\le c_{v_tv_{t+1}}$ around the cycle, the left sides cancel and give $0\le(\text{cycle weight})<0$, a contradiction. So no $x$ satisfies the system.

4. *Time.* The graph has $n+1$ vertices and $m+n$ edges; Bellman–Ford costs $O((n+1)(m+n))=O(nm)$ when every variable occurs in some constraint.

:::

::: {#exm-difference-constraints-1 .example name="Feasible and infeasible"}

The constraints $x_2-x_1\le3$, $x_3-x_2\le-2$, $x_3-x_1\le2$, $x_4-x_3\le1$, $x_1-x_4\le-1$, $x_4-x_2\le0$ give the distances $\delta=(-2,0,-2,-1)$ from $0$, a solution: for example $x_3-x_2=-2$ and $x_1-x_4=-1$ hold with equality. Adding $x_1-x_3\le-2$ makes $1\to2\to3\to1$ a cycle of weight $3-2-2=-1$: summing those three constraints gives $0\le-1$, so the larger system is infeasible.

:::

::: {#fig-difference-constraints-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.7cm,y=1.3cm,>=Stealth]
\node[small vertex] (0) at (0,0.75) {$0$};
\node[small vertex, fill=accentLight] (1) at (1.3,1.5) {$1$};
\node[small vertex, fill=accentLight] (2) at (2.8,1.5) {$2$};
\node[small vertex, fill=accentLight] (3) at (2.8,0) {$3$};
\node[small vertex] (4) at (1.3,0) {$4$};
\foreach \v in {1,2,3,4} \draw[->,faint] (0) -- (\v);
\draw[->,hl] (1) -- node[edge label] {$3$} (2);
\draw[->,hl] (2) -- node[edge label] {$-2$} (3);
\draw[->] (1) to[bend left=12] node[edge label,pos=0.35] {$2$} (3);
\draw[->] (3) -- node[edge label] {$1$} (4);
\draw[->] (4) -- node[edge label] {$-1$} (1);
\draw[->] (2) -- node[edge label,pos=0.7] {$0$} (4);
\draw[->,hl,dashed] (3) to[bend left=40] node[edge label,pos=0.6] {$-2$} (1);
\node[lab,tick,above left=5pt] at (1) {$\delta=-2$}; \node[lab,tick,above right=5pt] at (2) {$\delta=0$}; \node[lab,tick,below right=5pt] at (3) {$\delta=-2$}; \node[lab,tick,below left=5pt] at (4) {$\delta=-1$};
\end{tikzpicture}
\end{center}
```

The constraint graph of @exm-difference-constraints-1 (faint edges of weight $0$ from the source), labelled with the distances $\delta$. The dashed edge is the extra constraint $x_1-x_3\le-2$, which closes the negative cycle $1\to2\to3\to1$.

:::

A system in five unknowns is worked in @exm-difference-constraints-five-variables. The whole method is the graph of @def-difference-constraints followed by one Bellman–Ford run:

```{=latex}
\begin{algorithm}
\caption{Solving difference constraints}
\begin{algorithmic}
\INPUT Constraints $x_j-x_i\le c_{ij}$ on $x_1,\dots,x_n$
\STATE build $G$: an edge $i\to j$ of weight $c_{ij}$ for every constraint, an edge $0\to i$ of weight $0$ for every $i$
\STATE run Bellman–Ford on $G$ from $0$
\IF{it finds a negative cycle}
    \RETURN no solution
\ENDIF
\RETURN $x_i=\delta(i)$ for $i=1,\dots,n$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-difference-constraints-2 .animation}
Bellman–Ford on the constraint graph of @exm-difference-constraints-1 (without the extra constraint): after the passes the distances $\delta=(-2,0,-2,-1)$ are the solution.
:::

::: {#fig-difference-constraints-3 .animation algorithm="Solving difference constraints"}
The same graph with the extra constraint $x_1-x_3\le-2$ of @exm-difference-constraints-1: the passes never settle, and the cycle $1\to2\to3\to1$ of weight $-1$ shows that there is no solution.
:::

Constraints $x_j-x_i\ge c$ become $x_i-x_j\le-c$, and $x_j-x_i=c$ becomes two constraints. Adding one constant to every variable keeps a solution a solution. With integer $c_{ij}$ the solution $x_i=\delta(i)$ is integral.

**How large can a difference be?** First test from vertex $0$ that the system is feasible. Then drop vertex $0$. The largest value of $x_t-x_s$ over all solutions is the distance $\delta(s,t)$ from $s$ to $t$. If $t$ is not reachable from $s$, the difference has no upper bound.

1. *Upper bound.* Adding the constraints along a path from $s$ to $t$ gives $x_t-x_s\le$ its weight. So $x_t-x_s\le\delta(s,t)$.

2. *Equality is possible.* Add the constraint $x_s-x_t\le-\delta(s,t)$, an edge $t\to s$. A cycle through this edge is the edge plus a path from $s$ to $t$, so its weight is at least $0$. The larger system is still feasible, and its solutions have $x_t-x_s\ge\delta(s,t)$.

3. *Unreachable $t$.* Add $x_s-x_t\le-M$ for any $M$. Without a path from $s$ to $t$ the new edge closes no cycle, so the system stays feasible with $x_t-x_s\ge M$.

Testing from $s$ alone is not enough. A run from $s$ does not see a negative cycle that $s$ cannot reach.
