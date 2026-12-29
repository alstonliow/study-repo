---
title: "Flow Decomposition"
sources: [mit6854-3]
requires: [cs/graph-optimization/ford-fulkerson, cs/shortest-paths/dijkstra]
status: draft
---

<!-- Split from cs/graph-optimization/ford-fulkerson on 2026-12-28 (note above 200 lines); block ids kept. Added 2026-11-26 from MIT 6.854J (Fall 2008, Goemans), Lecture 3 (Sections 2.2-2.3), in our own wording; proofs written out in steps. -->

What does a flow consist of? Every flow is a sum of flows along single paths and cycles. So the flow through one edge can be cancelled by following it back to $s$ and on to $t$, or around a cycle, an integral flow of value $k$ with capacities $1$ contains $k$ edge-disjoint paths, and some augmenting path always carries a large share of what is missing.

::: {#thm-flow-decomposition .theorem name="Flow decomposition"}

Let $f$ be a flow with $|f|\ge0$ (or a circulation, where $|f|=0$) and $k$ the number of edges with $f(u,v)>0$. Then $f$ is a sum of at most $k$ flows, each sending a positive amount along one $s$–$t$ path or around one directed cycle, all on edges with $f>0$.

:::

::: {.proof}

1. *Cycles.* While the edges with positive flow contain a directed cycle $T$, let $\Delta=\min_{e\in T}f(e)>0$ and subtract $\Delta$ along $T$ (and add it on the reverse edges). Conservation and the value stay the same, no positive edge becomes negative, and at least one edge loses its positive flow.

2. *Paths.* Now the positive edges form an acyclic graph. If there are any, take a maximal path $T$ of them. By conservation it can only start and end at $s$ or $t$, and its two ends differ. If it went from $t$ to $s$, then $s$ would have a positive edge in and none out, so $|f|<0$. So $T$ is an $s$–$t$ path, and no positive edge enters $s$.

3. Subtract $\Delta=\min_{e\in T}f(e)$ along $T$. Since $|f|$ is the sum of the positive flows out of $s$, it is at least $\Delta$, so the value of the rest is again at least $0$, and step 2 applies again.

4. Every subtraction takes the positive flow from at least one edge. After at most $k$ of them no edge carries positive flow, and the subtracted pieces add up to $f$.

:::

## Fattest augmenting paths

Edmonds–Karp (@thm-edmonds-karp) takes the shortest augmenting path. The decomposition shows that a *fattest* one, of largest bottleneck $c_f(P)$, is a good choice too.

::: {#thm-fattest-augmenting-path .theorem name="Fattest augmenting paths (Edmonds–Karp)"}

With integer capacities at most $U$, Ford–Fulkerson that always augments along a path of largest bottleneck stops after at most $|E|\lceil\ln(|E|U)\rceil+1$ augmentations. Such a path is found by a variant of Dijkstra's algorithm (@def-dijkstra) in $O(|E|+|V|\log|V|)$, so the total time is $O\big(|E|(|E|+|V|\log|V|)\log(|V|U)\big)$.

:::

::: {.proof}

1. Let $f^*$ be a maximum flow and $f$ the current flow. $f^*-f$ is a flow of value $|f^*|-|f|$ in $G_f$ (it respects the residual capacities). By @thm-flow-decomposition it splits into at most $|E|$ paths and cycles, and the paths carry the whole value, so some $s$–$t$ path carries at least $(|f^*|-|f|)/|E|$. That path is augmenting in $G_f$, so the fattest path does at least as well.

2. Hence one augmentation multiplies the remaining gap $|f^*|-|f|$ by at most $1-1/|E|$. The gap starts at most $|E|U$ (the capacity of the cut around $s$), and after $k$ augmentations it is at most $(1-1/|E|)^k|E|U<e^{-k/|E|}|E|U$.

3. For $k\ge|E|\ln(|E|U)$ the gap is below $1$. All flows are integral, so the gap is $0$.

4. *Finding the path.* Run Dijkstra on $G_f$ with the label $b(v)$ = largest bottleneck of a path from $s$ to $v$ found so far, extracting the vertex of largest label each time and updating $b(w)\gets\max\big(b(w),\min(b(v),c_f(v,w))\big)$. The exchange argument of @thm-dijkstra goes through because $\min$ never increases along a path.

:::

::: {#fig-ford-fulkerson-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (ps) at (0,0) {$s$};
\node[small vertex] (pa) at (2,1.1) {$a$};
\node[small vertex] (pb) at (2,-1.1) {$b$};
\node[small vertex] (pt) at (4,0) {$t$};
\draw[->, hl] (ps) -- node[edge label] {$10$} (pa);
\draw[->, hl] (pa) -- node[edge label] {$10$} (pt);
\draw[->, emph] (ps) -- node[edge label] {$1$} (pt);
\draw[->, emph] (ps) -- node[edge label] {$5$} (pb);
\draw[->, emph] (pb) -- node[edge label] {$5$} (pt);
\end{tikzpicture}
\end{center}
```

The fattest augmenting path $s\,a\,t$ (bottleneck $10$) is not the shortest one, $s\,t$ (bottleneck $1$).

:::
