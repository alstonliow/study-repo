---
title: "Prim's Algorithm"
sources: [mit6046-12, clrs3e-23]
requires: [cs/spanning-trees/minimum-spanning-trees, cs/shortest-paths/dijkstra]
aliases: [cs/graph-optimization/prim, cs/graph-algorithms/prim]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lecture 12, in our own wording; proofs written out in steps. Split from cs/graph-optimization/minimum-spanning-trees on 2026-11-25 (one algorithm per note, SPEC §8.6). -->

Prim's algorithm builds an MST (@def-minimum-spanning-tree) as one tree grown from a start vertex, adding the lightest edge that leaves it; each choice is justified by the cut property (@thm-cut-property).

A run on a nine-vertex graph is worked in @exm-prim-nine-vertices.

::: {#def-prim .definition name="Prim's algorithm"}

Grow one tree from a start vertex $s$. Keep every vertex $v$ not yet in the tree in a min-priority queue with key $d(v)$, the weight of the lightest edge from $v$ to the tree ($\infty$ if none). Repeatedly remove the vertex $u$ with the smallest key, add it to the tree with its lightest edge, and for each neighbour $v$ still in the queue, lower $d(v)$ to $w(u,v)$ if that is smaller.

:::

```{=latex}
\begin{algorithm}
\caption{Prim's algorithm}
\begin{algorithmic}
\INPUT Connected weighted graph $G=(V,E,w)$, start vertex $s$
\OUTPUT A minimum spanning tree, as parent pointers $P$
\STATE $d(s)\gets0$; $d(v)\gets\infty$ for every $v\ne s$; $P(v)\gets$ none for every $v$
\STATE $Q\gets$ changeable priority queue of $V$ keyed by $d$
\WHILE{$Q$ is not empty}
    \STATE $u\gets Q.\mathrm{delete\_min}()$ \COMMENT{add $u$ and the edge $\{P(u),u\}$ to the tree}
    \FOR{$v\in\operatorname{Adj}(u)$}
        \IF{$v\in Q$ and $w(u,v)<d(v)$}
            \STATE $d(v)\gets w(u,v)$; $P(v)\gets u$
            \STATE $Q.\mathrm{decrease\_key}(v,d(v))$
        \ENDIF
    \ENDFOR
\ENDWHILE
\RETURN $P$
\end{algorithmic}
\end{algorithm}
```

With a `std::priority_queue`, which has no `decrease_key`, push a new pair whenever a key drops, and mark a vertex when it joins the tree. Skip a popped vertex that is marked, and never change $d$ or $P$ of a marked vertex. Comparing the popped key with $d(v)$, as in Dijkstra's algorithm, is not enough: with the edges $\{s,a\}$ of weight $5$ and $\{a,b\}$ of weight $1$, the vertex $b$ would lower the key of $a$ again and set $P(a)=b$ while $P(b)=a$.

::: {#fig-prim-2 .animation}
Prim's algorithm from $a$ on the graph of @fig-minimum-spanning-trees-1, one vertex at a time.
:::

::: {#fig-minimum-spanning-trees-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0.00,1.00) {$a$};
\node[small vertex] (b) at (2.00,1.60) {$b$};
\node[small vertex] (c) at (4.00,1.00) {$c$};
\node[small vertex] (d) at (0.60,-0.60) {$d$};
\node[small vertex] (e) at (2.40,-0.20) {$e$};
\node[small vertex] (f) at (4.00,-0.80) {$f$};
\draw[hl] (a) -- node[edge label, pos=0.5] {$4$} (b);
\draw[hl] (a) -- node[edge label, pos=0.5] {$2$} (d);
\draw[faint] (b) -- node[edge label, pos=0.5] {$6$} (c);
\draw[hl] (b) -- node[edge label, pos=0.5] {$3$} (e);
\draw[faint] (d) -- node[edge label, pos=0.5] {$5$} (e);
\draw[hl] (c) -- node[edge label, pos=0.5] {$4$} (e);
\draw[hl] (c) -- node[edge label, pos=0.5] {$3$} (f);
\draw[faint] (e) -- node[edge label, pos=0.5] {$7$} (f);
\draw[faint] (a) -- node[edge label, pos=0.5] {$8$} (e);
\draw[faint] (b) -- node[edge label, pos=0.5] {$9$} (d);
\node[lab,tick] at (-0.45,1.00) {1};
\node[lab,tick] at (0.15,-0.60) {2};
\node[lab,tick] at (2.00,2.02) {3};
\node[lab,tick] at (2.45,-0.62) {4};
\node[lab,tick] at (4.45,1.00) {5};
\node[lab,tick] at (4.45,-0.80) {6};
\end{tikzpicture}
\end{center}
```

Prim's algorithm from $a$ on the graph of @fig-minimum-spanning-trees-1. Small numbers give the order in which vertices leave the queue, with the key at that moment: $a, d\,(2), b\,(4), e\,(3), c\,(4), f\,(3)$. Each key is the weight of the highlighted edge that joins the vertex to the tree, so the tree is the same as Kruskal's, of weight $16$. The key of $e$ drops from $8$ to $5$ to $3$ before $e$ is removed.

:::

::: {#thm-prim .theorem name="Prim's algorithm"}

Prim's algorithm returns an MST. With a binary heap it runs in $O(|E|\log|V|)$ time, and with a Fibonacci heap (@sec-cs-heaps-fibonacci-heaps) in $O(|E|+|V|\log|V|)$.

:::

::: {.proof}

1. *The keys.* For every $v$ still in the queue, $d(v)$ is the least weight of an edge from $v$ to the tree. This holds at the start, when the tree is empty and every key except that of $s$ is $\infty$. When $u$ joins the tree, the only new edge from $v$ to the tree is $\{u,v\}$, and $d(v)$ is lowered to its weight if that is smaller. (The key of $s$ only makes $s$ the first vertex.)

2. *The choice.* Let $T$ be the set of vertices in the tree. The cut $(T,V\setminus T)$ respects the edges chosen so far. The vertex with the smallest key comes with a lightest edge that crosses this cut. By @thm-cut-property and induction the chosen edges always lie in some MST, and after $|V|-1$ steps they form one.

3. *Time.* The operations are those of Dijkstra's algorithm (@prp-dijkstra-time): $|V|$ `delete_min`s and at most $|E|$ `decrease_key`s.

:::

The key is the weight of one edge, not a distance from $s$ as in Dijkstra's algorithm. In a triangle with $w(s,a)=w(s,b)=2$ and $w(a,b)=1$, Prim's algorithm returns a tree of weight $3$, while the shortest paths from $s$ form a tree of weight $4$.

With a plain array of keys instead of a priority queue, each `delete_min` scans $|V|$ entries and each `decrease_key` writes one, so the time is $O(|V|^2+|E|)=O(|V|^2)$. On dense graphs, with $|E|$ of order $|V|^2$, this beats the binary heap.
