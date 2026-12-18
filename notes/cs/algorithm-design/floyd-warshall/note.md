---
title: "Floyd–Warshall Algorithm"
sources: [mit6006-17, mit6006r-17, clrs3e-25]
requires: [cs/algorithm-design/more-dynamic-programs, cs/graph-algorithms/all-pairs-shortest-paths, cs/graph-algorithms/bellman-ford]
status: draft
---

<!-- Added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 17 and Recitation 17, in our own wording; examples our own (checked by computation); proofs written out in steps. Split from cs/algorithm-design/more-dynamic-programs on 2026-11-25 (one problem per note, SPEC §8.6). -->

Shortest paths in general graphs, single-source (Bellman–Ford) and all-pairs (Floyd–Warshall), as dynamic programs. Bellman–Ford (@sec-cs-graph-algorithms-bellman-ford) and the other all-pairs algorithms (@sec-cs-graph-algorithms-all-pairs-shortest-paths) have their own notes.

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

```{=latex}
\begin{algorithm}
\caption{Bellman–Ford as a dynamic program}
\begin{algorithmic}
\INPUT Weighted digraph $G=(V,E,w)$, source $s$
\OUTPUT $\delta_k(s,v)$ for all $v\in V$ and $0\le k\le|V|$
\STATE $\delta_0(s,s)\gets0$; $\delta_0(s,v)\gets\infty$ for every $v\ne s$
\FOR{$k=1$ to $|V|$}
    \FOR{$v\in V$}
        \STATE $\delta_k(s,v)\gets\delta_{k-1}(s,v)$
        \FOR{$u\in\operatorname{Adj}^-(v)$}
            \STATE $\delta_k(s,v)\gets\min\{\delta_k(s,v),\ \delta_{k-1}(s,u)+w(u,v)\}$
        \ENDFOR
    \ENDFOR
\ENDFOR
\RETURN all $\delta_k(s,v)$ \COMMENT{witnesses then give the vertices with $\delta(s,v)=-\infty$}
\end{algorithmic}
\end{algorithm}
```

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
\RETURN $d$ \COMMENT{one table suffices: row and column $k$ do not change in round $k$}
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

This matches Johnson's algorithm (@thm-johnson) on dense graphs and is much simpler to implement. A negative entry $d(u,u,|V|)<0$ reveals a negative-weight cycle.
