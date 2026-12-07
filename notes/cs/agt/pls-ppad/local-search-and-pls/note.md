---
title: "Local Search Problems and the Class PLS"
sources: [cs364a-19]
requires: [cs/time-complexity/complexity-classes, cs/agt/equilibrium-hierarchy/potential-games]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 19, in our own wording. The local-search heuristic for max cut as an approximation algorithm is @prp-max-cut-local-search; here the question is complexity. -->

Pure equilibria of congestion games are local minima of Rosenthal's potential (@thm-rosenthal), so the complexity theory of local search applies to them.

::: {#exm-max-cut-local-search .example name="Local search for max cut"}

The input is an undirected graph with nonnegative edge weights $w_e$; a feasible solution is a cut $(S,\bar S)$ and the objective is the weight of the cut edges. A *local move* shifts one vertex $v$ to the other side, and changes the objective by
$$
\sum_{u\in S}w_{uv}-\sum_{u\in\bar S}w_{uv}\quad(v\in S\text{ moved to }\bar S):
$$
the weight newly cut minus the weight newly uncut. Local search starts at an arbitrary cut and moves while some move improves; a *local optimum* need not be a global one. For unit weights the objective takes at most $|E|+1$ values, so local search ends in at most $|E|$ moves, although the global maximum is NP-hard. For general weights no polynomial algorithm for a local optimum is known.

:::

NP-completeness is the wrong tool for this (see the TFNP note), so a tailored analogue is used.

::: {#def-pls .definition name="PLS (Johnson–Papadimitriou–Yannakakis)"}

An *abstract local search problem* is specified by three polynomial-time algorithms: one that maps an instance to some feasible solution; one that maps an instance and a feasible solution to its objective value; and one that maps an instance and a feasible solution either to "locally optimal" or to a strictly better solution. The task is to compute a local optimum. *PLS* is the class of all such problems.

:::

Running the algorithms (start, then improve until locally optimal) always terminates, because the objective strictly improves among finitely many solutions, but possibly after exponentially many steps; any other correct method is also allowed.

::: {#def-pls-reduction .definition name="PLS reduction and PLS-completeness"}

A *reduction* from $L_1\in\mathrm{PLS}$ to $L_2\in\mathrm{PLS}$ consists of polynomial-time algorithms $A$, mapping an instance $x$ of $L_1$ to an instance $A(x)$ of $L_2$, and $B$, mapping every local optimum of $A(x)$ to a local optimum of $x$. A problem in PLS is *PLS-complete* if every problem in PLS reduces to it.

:::

A polynomial algorithm for one PLS-complete problem would give one for every problem in PLS, so none exists unless $\mathrm{PLS}\subseteq\mathrm P$, which is considered unlikely (with somewhat less confidence than $\mathrm P\ne\mathrm{NP}$).

::: {#prp-pls-complete-problems .proposition name="PLS-complete problems"}

PLS-complete problems exist: the first one is a problem about Boolean circuits called CircuitFlip (the analogue of Cook's theorem). Computing a local maximum of a max-cut instance with general nonnegative weights is PLS-complete (Schäffer–Yannakakis). All known reductions preserve the unconditional exponential lower bound on the number of steps of local search proved for CircuitFlip, so local search for max cut can take exponentially many iterations.

:::

These are quoted from the literature and not proved in the lecture.

::: {#fig-local-search-and-pls-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.3cm,y=1cm]
\node[small vertex] (a) at (0,0) {}; \node[small vertex] (b) at (1,0.8) {}; \node[small vertex] (c) at (1,-0.8) {};
\node[small vertex] (d) at (2,0) {}; \node[small vertex,hl] (e) at (3,0.8) {}; \node[small vertex] (f) at (3,-0.8) {};
\draw[->] (a)--(b); \draw[->] (a)--(c); \draw[->] (b)--(d); \draw[->] (c)--(d); \draw[->] (d)--(e); \draw[->] (c)--(f);
\node[lab] at (3,1.5) {local optimum (sink)};
\end{tikzpicture}
\end{center}
```

A local search problem as a directed acyclic graph: nodes are feasible solutions, arcs are improving moves, witnesses are sinks. The graph is exponentially large and only accessed through the three algorithms.

:::
