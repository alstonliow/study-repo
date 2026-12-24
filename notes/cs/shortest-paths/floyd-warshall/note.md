---
title: "Floyd–Warshall Algorithm"
sources: [mit6006-17, mit6006r-17, clrs3e-25]
requires: [cs/algorithm-design/more-dynamic-programs, cs/shortest-paths/all-pairs-shortest-paths, cs/shortest-paths/bellman-ford]
aliases: [cs/algorithm-design/floyd-warshall]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 17 and Recitation 17, in our own wording; examples our own (checked by computation); proofs written out in steps. Split from cs/algorithm-design/more-dynamic-programs on 2026-11-25 (one problem per note, SPEC §8.6). -->

What is the shortest distance between every two vertices, if edges may have negative weights? Floyd–Warshall answers this with three nested loops. The other all-pairs algorithms are compared in @sec-cs-shortest-paths-all-pairs-shortest-paths.

A five-vertex graph is worked through in @exm-floyd-warshall-five-vertices.

Shortest paths in a graph with cycles do not form an acyclic family of subproblems: $\delta(s,v)$ may depend on $\delta(s,u)$ and the other way round. *Expanding* the subproblems with the number of edges makes them acyclic.

::: {#exm-bellman-ford-dp .example name="Bellman–Ford as a dynamic program"}

1. *Subproblems:* $\delta_k(s,v)$, the least weight of a walk from $s$ to $v$ with at most $k$ edges (@def-k-edge-distance), for $v\in V$ and $0\le k\le|V|$.
2. *Relation:* guess the last edge: $\delta_k(s,v)=\min\bigl(\{\delta_{k-1}(s,u)+w(u,v):(u,v)\in E\}\cup\{\delta_{k-1}(s,v)\}\bigr)$.
3. *Order:* increasing $k$. 4. *Base:* $\delta_0(s,s)=0$, $\delta_0(s,v)=\infty$ for $v\ne s$.
5. *Original:* $\delta(s,v)=\delta_{|V|-1}(s,v)$ unless some witness shows $-\infty$ (@lem-witnesses).
6. *Time:* $\sum_{k=0}^{|V|}\sum_vO(1+\deg^-(v))=O(|V|(|V|+|E|))$.

This is exactly Bellman–Ford (@thm-bellman-ford), computed in a different order.

:::

For all pairs, the same idea costs $|V|$ times as much, $O(|V|^2|E|)$. A cleverer choice of subproblems has constant branching.

::: {#thm-floyd-warshall .theorem name="Floyd–Warshall"}

Let $G$ have vertices $1,\dots,|V|$ and no negative-weight cycle. Let $d(u,v,k)$ be the least weight of a path from $u$ to $v$ all of whose *intermediate* vertices (other than $u$ and $v$) lie in $\{1,\dots,k\}$. Then $d(u,u,0)=0$, $d(u,v,0)=w(u,v)$ if $(u,v)\in E$ and $\infty$ otherwise, and for $k\ge1$
$$d(u,v,k)=\min\bigl\{d(u,v,k-1),\ d(u,k,k-1)+d(k,v,k-1)\bigr\}.$$
Computing all $d(u,v,k)$ in order of increasing $k$ gives $\delta(u,v)=d(u,v,|V|)$ in $\Theta(|V|^3)$ time.

:::

::: {.proof}

1. Without negative-weight cycles, a lightest walk can be taken to be a path (as in @lem-simple-shortest-paths), so $\delta(u,v)=d(u,v,|V|)$, and minimising over walks or over paths with the same intermediate vertices gives the same value.

2. *Base:* with no intermediate vertex allowed, a path from $u$ to $v$ is empty ($u=v$) or a single edge.

3. *Relation.* Take a lightest path $\pi$ from $u$ to $v$ with intermediate vertices in $\{1,\dots,k\}$. If $k$ is not on $\pi$ as an intermediate vertex, its weight is $d(u,v,k-1)$. Otherwise $k$ appears once, and splits $\pi$ into a path from $u$ to $k$ and a path from $k$ to $v$, both with intermediate vertices in $\{1,\dots,k-1\}$, so its weight is at least $d(u,k,k-1)+d(k,v,k-1)$. Conversely, both options in the minimum are weights of walks with intermediate vertices in $\{1,\dots,k\}$, so they are at least $d(u,v,k)$ by step 1.

4. *Time:* $|V|^2(|V|+1)$ subproblems with $O(1)$ work each.

:::

```{=latex}
\begin{algorithm}
\caption{Floyd–Warshall}
\begin{algorithmic}
\INPUT Weighted digraph on vertices $1,\dots,n$ with no negative-weight cycle
\OUTPUT $d(u,v)=\delta(u,v)$ for all $u,v$
\FOR{$u=1$ to $n$}
    \FOR{$v=1$ to $n$}
        \STATE $d(u,v)\gets0$ if $u=v$; $w(u,v)$ if $(u,v)\in E$; $\infty$ otherwise
    \ENDFOR
\ENDFOR
\FOR{$k=1$ to $n$}
    \FOR{$u=1$ to $n$}
        \FOR{$v=1$ to $n$}
            \STATE $d(u,v)\gets\min\{d(u,v),\ d(u,k)+d(k,v)\}$
        \ENDFOR
    \ENDFOR
\ENDFOR
\RETURN $d$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-floyd-warshall-1 .animation}
Floyd–Warshall on the five-vertex digraph of the example: for each intermediate vertex $k$ the matrix is updated through $k$, and the changed entries are shown.
:::

::: {#fig-more-dynamic-programs-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (u) at (0,0) {$u$};
\node[small vertex, fill=accentLight, draw=accent] (k) at (2.5,1.1) {$k$};
\node[small vertex] (v) at (5,0) {$v$};
\draw[->, emph] (u) to[bend left=10] node[edge label] {$d(u,k,k-1)$} (k);
\draw[->, emph] (k) to[bend left=10] node[edge label] {$d(k,v,k-1)$} (v);
\draw[->] (u) to[bend right=15] node[edge label] {$d(u,v,k-1)$} (v);
\node[lab,tick] at (2.5,-1.1) {intermediate vertices in $\{1,\dots,k-1\}$ on every path drawn};
\end{tikzpicture}
\end{center}
```

The Floyd–Warshall relation. A lightest path from $u$ to $v$ with intermediate vertices in $\{1,\dots,k\}$ either avoids $k$ (lower path) or passes through $k$ once, splitting into two paths that use only $\{1,\dots,k-1\}$ (upper path).

:::

This matches Johnson's algorithm (@thm-johnson) on dense graphs and is much simpler to implement.

## One table, and negative cycles

The theorem uses one table for every $k$, the algorithm only one in all.

::: {#prp-floyd-warshall-one-table .proposition name="One table is enough"}

If $G$ has no negative-weight cycle, then after round $k$ the entry $d(u,v)$ of the algorithm equals $d(u,v,k)$.

:::

::: {.proof}

Let this hold after round $k-1$. Without a negative-weight cycle $d(k,k)=0$. So in round $k$ the entries of column $k$ do not change:
$$\min\{d(u,k),\ d(u,k)+d(k,k)\}=d(u,k),$$
and in the same way those of row $k$ do not change. Every update of round $k$ reads $d(u,k)$ and $d(k,v)$, so it reads values of round $k-1$, as the relation demands.

:::

::: {#prp-floyd-warshall-negative-cycle .proposition name="Finding a negative cycle"}

Run the algorithm on any weighted digraph, with $d(u,u)$ starting at the smaller of $0$ and the weight of a loop at $u$. At the end $d(u,u)<0$ for some $u$ if and only if $G$ has a negative-weight cycle.

:::

::: {.proof}

1. Every finite entry $d(u,v)$ is the weight of some walk from $u$ to $v$: this holds at the start, and an update joins two walks. So $d(u,u)<0$ gives a closed walk of negative weight, which contains a negative-weight cycle.

2. After round $k$, $d(u,v)$ is at most the weight of every path from $u$ to $v$ with intermediate vertices in $\{1,\dots,k\}$. This follows by induction as in @thm-floyd-warshall, because entries only go down: a path through $k$ splits into two paths whose weights bound $d(u,k)$ and $d(k,v)$.

3. Let $C$ be a negative-weight cycle. A loop is seen at the start. Otherwise let $k$ be the largest vertex of $C$ and $u$ another one. The two parts of $C$ from $u$ to $k$ and from $k$ to $u$ have intermediate vertices below $k$. By step 2, round $k$ makes $d(u,u)\le d(u,k)+d(k,u)\le w(C)<0$.

:::

## Writing it

1. The loop over $k$ is the *outer* one. With $k$ innermost the single edges $1\to2$, $2\to4$, $4\to3$ already give a wrong result: $d(1,3)$ is computed before $d(1,4)$ and stays $\infty$.
2. Start with $d(u,u)=0$, and take the smallest weight if several edges join the same two vertices.
3. Skip the update if $d(u,k)$ or $d(k,v)$ is `INF`. Otherwise `INF` plus a negative weight looks like a distance.
4. With negative cycles the entries can grow in size exponentially with $k$ and overflow. Replace entries below $-$`INF` by $-$`INF`.
5. *Paths.* Keep a matrix of predecessors: $\Pi(u,v)$ is the vertex before $v$ on the path found, $u$ for a single edge $(u,v)$ and none for $u=v$. Whenever $d(u,v)$ is lowered through $k$, set $\Pi(u,v)\gets\Pi(k,v)$.

The vertices may be numbered in any way. So they can be allowed as intermediate vertices one after another in any order, and after the rounds for a set $S$ the table holds the least weights of paths whose intermediate vertices lie in $S$.
