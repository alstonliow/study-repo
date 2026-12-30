---
title: "Minimum-Cost Maximum Flow"
sources: [cs97si-8]
requires: [cs/graph-optimization/ford-fulkerson, cs/shortest-paths/bellman-ford, cs/shortest-paths/dijkstra]
status: draft
---

<!-- Added 2026-11-26 from Stanford CS 97SI (Winter 2011-12), Lecture 8 (min-cost max-flow), in our own wording; proofs written out in steps. The example and figure are our own; values checked by computation. -->

<!-- 2026-12-30: the potentials version, the modelling list and the run with potentials are our own wording, checked by script against the Bellman-Ford version; the remark became prose. -->

Every edge now has a cost per unit of flow besides its capacity. Among all maximum flows, or all flows of a wanted value $K$, which one costs least? Ford–Fulkerson (@def-ford-fulkerson) still works if every augmenting path is a *cheapest* one.

::: {#def-min-cost-flow .definition name="Min-cost flow, residual costs"}

A flow network $(G,c,s,t)$ (@def-flow-network) with a cost $a(e)$ per unit on every edge $e$ and no two opposite edges $u\to v$ and $v\to u$ (if there are, put a new vertex in the middle of one of them). Then $f(e)\ge0$ on every edge $e$, since the capacity of its reverse is $0$. The cost of a flow $f$ is $\sum_e a(e)f(e)$. In the residual network (@def-residual-network) a forward residual edge $u\to v$ costs $a(u,v)$ and a backward residual edge $v\to u$ costs $-a(u,v)$: sending flow back refunds its cost. A *min-cost max-flow* is a maximum flow of least cost.

:::

::: {#def-successive-shortest-paths .definition name="Successive shortest paths"}

Start with $f=0$. While the residual network has an $s$–$t$ path, find a cheapest one $P$ with respect to the residual costs (with Bellman–Ford, since backward edges have negative costs), push its bottleneck capacity along $P$, and repeat.

:::

```{=latex}
\begin{algorithm}
\caption{Min-cost max-flow by successive shortest paths}
\begin{algorithmic}
\INPUT Network $G$ with capacities $c$, costs $a\ge0$, source $s$, sink $t$
\OUTPUT A min-cost maximum flow $f$
\STATE $f\gets0$
\WHILE{$G_f$ has an $s$--$t$ path}
    \STATE $P\gets$ a cheapest $s$--$t$ path in $G_f$ \COMMENT{Bellman--Ford on residual costs}
    \STATE $b\gets\min_{e\in P}c_f(e)$
    \STATE push $b$ units along $P$
\ENDWHILE
\RETURN $f$
\end{algorithmic}
\end{algorithm}
```

Store each edge and its reverse as a pair of numbers $e$ and $e\oplus1$ (bitwise XOR); the reverse starts with capacity $0$ and cost $-a$. Pushing $b$ units subtracts $b$ from $c_f(e)$ and adds it to $c_f(e\oplus1)$. To rebuild $P$, remember for each vertex the edge that reached it. A run is @exm-min-cost-flow-1.

::: {#lem-min-cost-flow-optimality .lemma name="Negative cycle optimality"}

A flow $f$ of value $v$ has least cost among the flows of value $v$ if and only if its residual network has no cycle of negative cost.

:::

::: {.proof}

1. *If there is a negative cycle*, push $\varepsilon>0$ units around it, with $\varepsilon$ at most its smallest residual capacity. Flow is conserved at every vertex, the value is unchanged, and the cost drops by $\varepsilon$ times the cycle's cost. So $f$ was not cheapest.

2. *If $f$ is not cheapest*, take a cheaper flow $f'$ of the same value. The difference $f'-f$, read as flow on residual edges (an increase on $u\to v$ uses the forward edge, a decrease uses the backward edge), is conserved at every vertex including $s$ and $t$, so it decomposes into cycles of the residual network. Its cost is $\operatorname{cost}(f')-\operatorname{cost}(f)<0$, so one of these cycles has negative cost.

:::

::: {#thm-successive-shortest-paths .theorem name="Successive shortest paths"}

If all costs $a(e)$ are non-negative and the capacities are integers, the method ends with a min-cost maximum flow. Each intermediate flow is cheapest among the flows of its value. With $F$ the maximum flow value, it takes at most $F$ rounds of Bellman–Ford, $O(F\,|V|\,|E|)$ time.

:::

::: {.proof}

1. *Start.* The zero flow has residual network $G$ itself, which has no negative cycle since $a\ge0$.

2. *Invariant: no negative residual cycle.* Suppose $G_f$ has none, and let $d$ be the cheapest-path distances from $s$ in $G_f$. For every residual edge $u\to v$, $d(v)\le d(u)+a_f(u,v)$, with equality on the edges of the cheapest path $P$. After pushing along $P$, the only new residual edges are reverses of edges of $P$, of cost $-a_f(u,v)=d(u)-d(v)$. So every residual edge of the new network satisfies $a_f(u,v)+d(u)-d(v)\ge0$, and around any cycle through vertices reachable from $s$ the terms $d(u)-d(v)$ cancel: such a cycle has non-negative cost. A cycle through a vertex not reachable from $s$ in $G_f$ has no reachable vertex at all, and the push did not touch it, so it keeps its non-negative cost.

3. *Each flow is cheapest for its value*, by @lem-min-cost-flow-optimality and step 2.

4. *Termination and maximality.* Each round raises the flow value by a positive integer, so there are at most $F$ rounds; the method stops when $G_f$ has no $s$–$t$ path, and then $f$ is a maximum flow by the max-flow min-cut theorem (@thm-max-flow-min-cut).

5. *Time.* Each round is one Bellman–Ford run, $O(|V||E|)$, plus $O(|V|)$ for the push.

:::

## Faster rounds: Dijkstra with potentials

Bellman–Ford is slow when there are many rounds. Dijkstra (@def-dijkstra) is faster but needs non-negative lengths. So give every vertex a number $h(v)$, its *potential*, and use the reduced length

$$
a_f(u,v)+h(u)-h(v).
$$

Along any path from $s$ to $t$ the potentials cancel except $h(s)-h(t)$. So the cheapest paths stay the same. Taking $h$ to be the distances of the previous round makes every reduced length non-negative (step 2 of the proof above).

```{=latex}
\begin{algorithm}
\caption{Min-cost flow with potentials}
\begin{algorithmic}
\INPUT Network with costs $a\ge0$, source $s$, sink $t$, value $K$
\OUTPUT Value and cost of the flow sent (at most $K$)
\STATE $f\gets0$; $h(v)\gets0$ for all $v$
\STATE $\mathrm{sent}\gets0$; $\mathrm{cost}\gets0$
\WHILE{$\mathrm{sent}<K$ and $G_f$ has an $s$--$t$ path}
    \STATE $\ell(u,v)\gets a_f(u,v)+h(u)-h(v)$ on the edges of $G_f$
    \STATE $d\gets$ Dijkstra distances from $s$ with lengths $\ell$
    \STATE $h(v)\gets h(v)+d(v)$ for every reached $v$
    \STATE $P\gets$ the $s$--$t$ path that Dijkstra found
    \STATE $b\gets\min(\min_{e\in P}c_f(e),\ K-\mathrm{sent})$
    \STATE push $b$ units along $P$
    \STATE $\mathrm{sent}\gets\mathrm{sent}+b$
    \STATE $\mathrm{cost}\gets\mathrm{cost}+b\,(h(t)-h(s))$
\ENDWHILE
\RETURN $\mathrm{sent}$, $\mathrm{cost}$
\end{algorithmic}
\end{algorithm}
```

If the loop ends with $\mathrm{sent}<K$, no flow of value $K$ exists; $K=\infty$ gives a maximum flow.

Why the lengths stay non-negative: on the edges between reached vertices this is step 2 above, and the reverse edges of $P$ get reduced length $0$. A push only creates edges between reached vertices, so a vertex that was not reached once is never reached later, and its potential does not matter.

With a binary heap the time is $O(K\,|E|\log|V|)$. In a dense network use the array version of Dijkstra, $O(|V|^2+|E|)$ per round.

## Using it as a model

* **Path costs never fall.** After a round the reduced lengths are non-negative, so the next distance from $s$ to $t$ is at least the old one. To minimise the total over all flow values, for instance negated profits, stop before the first path with $h(t)-h(s)\ge0$.
* **Negative costs** are allowed if $G$ has no cycle of negative cost. Start $h$ as the Bellman–Ford distances from $s$ (keep $0$ for unreached vertices).
* **Maximising a total.** Suppose every flow of the wanted value uses exactly $K$ units on a certain class of edges. To maximise the sum of their weights $w\ge0$, use the costs $C-w\ge0$ for a large constant $C$. The maximum is $KC$ minus the minimum cost.
* **Convex costs.** If the $k$-th unit on an edge costs at least as much as the $(k-1)$-st, replace the edge by parallel edges of capacity $1$ with these unit costs. The cheaper ones are used first.

Typical uses are the assignment problem (bipartite matching of least total weight), $k$ disjoint paths of least total length (send $k$ units), and transport problems.
