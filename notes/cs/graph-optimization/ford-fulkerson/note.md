---
title: "The Ford–Fulkerson Method"
sources: [mit6046-13, mit6046-14, mit6046r-7, cs97si-8, mit6854-3, clrs3e-26]
requires: [cs/graph-optimization/maximum-flow, cs/graph-algorithms/breadth-first-search]
status: draft
---

<!-- 2026-12-28: monotonicity of distances proved in full; section on writing the program. Flow decomposition and fattest paths moved to @sec-cs-graph-optimization-flow-decomposition. -->

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lectures 13-14 and Recitation 7, in our own wording; example our own (checked by computation); proofs written out in steps. Split from cs/graph-optimization/maximum-flow on 2026-11-25 (one algorithm per note, SPEC §8.6); Edmonds–Karp, which changes one choice, stays here. -->

The Ford–Fulkerson method finds a maximum flow (@def-flow-network) by pushing flow along augmenting paths (@def-residual-network) until none is left; by max-flow min-cut (@thm-max-flow-min-cut) the flow is then maximum.

Runs on a six-vertex network, including cancelling flow, are worked in @exm-ford-fulkerson-six-vertices (an Edmonds–Karp run with the residual capacities after every augmentation) and @exm-ford-fulkerson-cancellation.

::: {#def-ford-fulkerson .definition name="Ford–Fulkerson method"}

Start with $f=0$. While $G_f$ has an augmenting path $p$, push $c_f(p)$ along it. The *Edmonds–Karp* algorithm chooses a shortest augmenting path (fewest edges), found by BFS.

:::

```{=latex}
\begin{algorithm}
\caption{Ford–Fulkerson method (Edmonds–Karp)}
\begin{algorithmic}
\INPUT Flow network $G=(V,E,c)$, source $s$, sink $t$
\OUTPUT A maximum flow $f$
\STATE $f(u,v)\gets0$ for all $u,v$
\COMMENT{Edmonds–Karp: always take a shortest augmenting path, found by BFS}
\WHILE{$G_f$ has a path $p$ from $s$ to $t$}
    \STATE $c_f(p)\gets\min\{c(u,v)-f(u,v):(u,v)\in p\}$
    \FOR{$(u,v)\in p$}
        \STATE $f(u,v)\gets f(u,v)+c_f(p)$; $f(v,u)\gets f(v,u)-c_f(p)$
    \ENDFOR
\ENDWHILE
\RETURN $f$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-maximum-flow-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (s0) at (0.00,0.00) {$s$};
\node[small vertex] (a0) at (1.40,0.80) {$a$};
\node[small vertex] (b0) at (1.40,-0.80) {$b$};
\node[small vertex] (t0) at (2.80,0.00) {$t$};
\draw[->, hl] (s0) -- node[edge label, pos=0.5] {$3$} (a0);
\draw[->] (s0) -- node[edge label, pos=0.5] {$2$} (b0);
\draw[->] (a0) -- node[edge label, pos=0.5] {$1$} (b0);
\draw[->, hl] (a0) -- node[edge label, pos=0.5] {$2$} (t0);
\draw[->] (b0) -- node[edge label, pos=0.5] {$3$} (t0);
\node[lab,tick] at (1.40,1.55) {push $2$ along $s,a,t$};
\node[small vertex] (s1) at (3.60,0.00) {$s$};
\node[small vertex] (a1) at (5.00,0.80) {$a$};
\node[small vertex] (b1) at (5.00,-0.80) {$b$};
\node[small vertex] (t1) at (6.40,0.00) {$t$};
\draw[->] (s1) to[bend left=25] node[edge label, pos=0.5] {$1$} (a1);
\draw[->, hl] (s1) -- node[edge label, pos=0.5] {$2$} (b1);
\draw[->] (a1) to[bend left=25] node[edge label, pos=0.5] {$2$} (s1);
\draw[->] (a1) -- node[edge label, pos=0.5] {$1$} (b1);
\draw[->, hl] (b1) -- node[edge label, pos=0.5] {$3$} (t1);
\draw[->] (t1) -- node[edge label, pos=0.5] {$2$} (a1);
\node[lab,tick] at (5.00,1.55) {push $2$ along $s,b,t$};
\node[small vertex] (s2) at (7.20,0.00) {$s$};
\node[small vertex] (a2) at (8.60,0.80) {$a$};
\node[small vertex] (b2) at (8.60,-0.80) {$b$};
\node[small vertex] (t2) at (10.00,0.00) {$t$};
\draw[->, hl] (s2) to[bend left=25] node[edge label, pos=0.5] {$1$} (a2);
\draw[->] (a2) to[bend left=25] node[edge label, pos=0.5] {$2$} (s2);
\draw[->, hl] (a2) -- node[edge label, pos=0.5] {$1$} (b2);
\draw[->] (b2) -- node[edge label, pos=0.5] {$2$} (s2);
\draw[->, hl] (b2) to[bend left=25] node[edge label, pos=0.5] {$1$} (t2);
\draw[->] (t2) -- node[edge label, pos=0.5] {$2$} (a2);
\draw[->] (t2) to[bend left=25] node[edge label, pos=0.5] {$2$} (b2);
\node[lab,tick] at (8.60,1.55) {push $1$ along $s,a,b,t$};
\node[small vertex] (s3) at (10.80,0.00) {$s$};
\node[small vertex] (a3) at (12.20,0.80) {$a$};
\node[small vertex] (b3) at (12.20,-0.80) {$b$};
\node[small vertex] (t3) at (13.60,0.00) {$t$};
\draw[->] (a3) -- node[edge label, pos=0.5] {$3$} (s3);
\draw[->] (b3) -- node[edge label, pos=0.5] {$2$} (s3);
\draw[->] (b3) -- node[edge label, pos=0.5] {$1$} (a3);
\draw[->] (t3) -- node[edge label, pos=0.5] {$2$} (a3);
\draw[->] (t3) -- node[edge label, pos=0.5] {$3$} (b3);
\node[lab,tick] at (12.20,1.55) {no augmenting path};
\end{tikzpicture}
\end{center}
```

Ford–Fulkerson on @exm-max-flow-small, choosing shortest augmenting paths as Edmonds–Karp does. Each panel is the residual network $G_f$ (labels are residual capacities) with the augmenting path highlighted. After pushing $2$, $2$ and $1$ units, $t$ is unreachable from $s$, and the flow of value $5$ is maximum; the vertices reachable from $s$, here only $s$, give the minimum cut of @fig-maximum-flow-1.

:::

::: {#cor-integral-flow .corollary name="Integrality"}

If all capacities are integers, Ford–Fulkerson ends with an integer maximum flow, after at most $|f^*|$ augmentations, each found in $O(|E|)$ time.

:::

::: {.proof}

By induction every flow and residual capacity stays an integer, so each augmentation adds at least $1$ to the value, which is bounded by the capacity of any finite cut (@lem-flow-across-cut). So the loop stops. When the loop stops there is no augmenting path, so the flow is maximum by @thm-max-flow-min-cut.

:::

With irrational capacities the plain method may not even terminate, and with bad path choices it can take $|f^*|$ steps on a graph with only four vertices (neither is shown here). Shortest augmenting paths avoid both problems.

::: {#thm-edmonds-karp .theorem name="Edmonds–Karp"}

For all non-negative real capacities, Edmonds–Karp performs at most $|V||E|$ augmentations, so it runs in $O(|V||E|^2)$ time.

:::

The reason: the distance from $s$ to each vertex in $G_f$ never decreases, and it must grow before the same edge can be the bottleneck again.

::: {.proof}

1. *Distances never decrease.* Let $\delta(v)$ and $\delta'(v)$ be the distances from $s$ in $G_f$ before and after one augmentation. Suppose $\delta'(v)<\delta(v)$ for some $v$, and take such a $v$ with smallest $\delta'(v)$; then $v\ne s$. Let $u$ precede $v$ on a shortest path in the new $G_f$, so $\delta'(v)=\delta'(u)+1$, and $\delta'(u)\ge\delta(u)$ by the choice of $v$.

2. If $(u,v)$ was residual before, then $\delta(v)\le\delta(u)+1\le\delta'(u)+1=\delta'(v)$, a contradiction.

3. Otherwise the augmentation pushed along $(v,u)$, an edge of a shortest path, so $\delta(u)=\delta(v)+1$. Then $\delta(v)=\delta(u)-1\le\delta'(u)-1=\delta'(v)-2$, a contradiction.

4. *Critical edges.* Each augmentation removes from $G_f$ an edge $(u,v)$ of its path with $c_f(u,v)=c_f(p)$; call it critical. At that moment $\delta(v)=\delta(u)+1$. It can return only after a later push along $(v,u)$, when the distances $\delta''$ satisfy $\delta''(u)=\delta''(v)+1\ge\delta(v)+1=\delta(u)+2$.

5. *Count.* A critical edge starts at a reachable $u\ne t$, so $\delta(u)\le|V|-2$: one edge is critical at most $|V|/2$ times. Only the at most $2|E|$ pairs joined by an edge of $G$ can be residual. So there are at most $|V||E|$ augmentations, each found by BFS in $O(|E|)$.

:::

## Reading off a minimum cut

<!-- Added 2026-11-26 from Stanford CS 97SI (Winter 2011-12), Lecture 8 (computing a min cut), in our own wording; proof written out in steps. -->

::: {#prp-min-cut-from-residual .proposition name="A minimum cut from the final residual network"}

When the Ford–Fulkerson method stops with flow $f$, let $S$ be the set of vertices reachable from $s$ in $G_f$. Then $(S,V\setminus S)$ is an $s$–$t$ cut (@def-st-cut) of capacity $|f|$, hence a minimum cut. It is found by one more search from $s$, in $O(|V|+|E|)$ time.

:::

::: {.proof}

1. $s\in S$, and $t\notin S$ because the method stopped: there is no augmenting path.

2. Step (3) ⇒ (1) of @thm-max-flow-min-cut applies: $c_f(u,v)=0$ for all $u\in S$, $v\notin S$, so $|f|=c(S,V\setminus S)$. Every edge of $G$ leaving $S$ is saturated, and no edge entering $S$ carries flow.

:::

In @exm-max-flow-small the final residual network has no edge leaving $s$ with spare capacity, so $S=\{s\}$, the cut of capacity $5$ found there.

## Writing the program

Store each edge of capacity $c$ as two entries of the adjacency lists, numbered $e$ (even) and `e^1`, with residual capacities `r[e] = c` and `r[e^1] = 0`. Pushing $d$ is `r[e] -= d; r[e^1] += d`, and BFS follows the entries with `r > 0`, recording which entry reached each vertex.

- *Undirected edge:* one pair with `r[e] = r[e^1] = c`.
- *Parallel edges:* one pair each. *Capacity $\infty$:* any number above the sum of the finite ones (64 bits).
- *Flow:* on a directed edge it is `r[e^1]`; on an undirected one `c - r[e]`, negative meaning the other direction.
- *Minimum cut:* the edges leaving the set $S$ reached by the last BFS.
- *Matching:* the edges from $L$ to $R$ with `r[e^1] = 1`; a minimum vertex cover: @prp-cover-from-residual.
- *Paths* (integral flow): $|f|$ times, walk from $s$ to $t$ along positive flow, using up one unit on each edge; then drop any loops of the walk.
