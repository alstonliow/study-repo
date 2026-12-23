---
title: "Graph Modelling"
sources: []
requires: [cs/graph-algorithms/breadth-first-search]
status: draft
---

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24: techniques that many problems use get their own notes). No registered source; TODO: add a source if one is integrated later. -->

How is a board or a maze searched as a graph, and how does one search give the distance to the nearest of several starting points? The first applies when each position has a few neighbours that can be computed from the position itself; the second when every one of the starting points counts as distance $0$.

## A grid as a graph

::: {#def-grid-graph .definition name="Grid graph"}

A grid has $n$ rows and $m$ columns, and some of its cells are blocked. Its *grid graph* has one vertex for each free cell $(i,j)$, $0\le i<n$, $0\le j<m$, and an edge between two free cells that share a side:
$$\{(i,j),(i',j')\}\in E\iff\lvert i-i'\rvert+\lvert j-j'\rvert=1.$$

:::

No adjacency lists need to be stored: the neighbours of $(i,j)$ are those cells $(i+a,j+b)$ with $(a,b)\in\{(-1,0),(1,0),(0,-1),(0,1)\}$ that lie inside the grid and are free. There are at most $nm$ vertices and $4nm$ pairs (cell, offset), so a breadth-first search (@def-bfs) takes $O(nm)$ time (@thm-bfs). Another rule of movement changes only the set of offsets; if the set does not contain $(-a,-b)$ together with $(a,b)$, the edges are directed.

## Several sources at once

::: {#thm-multi-source-bfs .theorem name="Breadth-first search from several sources"}

Let $G=(V,E)$ be a graph or digraph and $S\subseteq V$ a nonempty set. Run breadth-first search with a queue, but start with every $s\in S$ in the queue and $d(s)=0$. It computes
$$d(v)=\min_{s\in S}\delta(s,v)\qquad(v\in V),$$
with $d(v)=\infty$ if no source reaches $v$, in $O(|V|+|E|)$ time.

:::

::: {.proof}

1. Read each undirected edge as two directed ones. Add a new vertex $\sigma$, the *super source*, with an edge $\sigma\to s$ for every $s\in S$, and call the result $G'$.

2. $\delta_{G'}(\sigma,v)\le1+\min_{s\in S}\delta(s,v)$: the edge $\sigma\to s$ to a nearest source $s$, followed by a shortest walk from $s$ to $v$, is a walk of length $1+\delta(s,v)$.

3. $\delta_{G'}(\sigma,v)\ge1+\min_{s\in S}\delta(s,v)$: a walk from $\sigma$ to $v\in V$ starts with an edge $\sigma\to s$ and never returns to $\sigma$, which no edge enters. So the rest is a walk of $G$ from $s$ to $v$, of length at least $\delta(s,v)$.

4. Search $G'$ from $\sigma$ (@def-bfs). Its first step removes $\sigma$, appends every $s\in S$ to the queue and sets $d(s)=1$. From then on the queue is that of the search from all of $S$, every value of $d$ is one larger, and $\sigma$ is never appended again. So the two searches take the same steps, and by @thm-bfs and steps 2 and 3
$$d(v)=\delta_{G'}(\sigma,v)-1=\min_{s\in S}\delta(s,v).$$

:::

```{=latex}
\begin{algorithm}
\caption{Breadth-first search from several sources}
\begin{algorithmic}
\INPUT Graph $G=(V,E)$ as adjacency lists, a nonempty set $S$ of sources
\OUTPUT Distances $d$ from the nearest source and parents $P$
\STATE $d(v)\gets\infty$ and $P(v)\gets$ none for every $v\in V$
\STATE $Q\gets$ empty queue
\FOR{$s\in S$}
    \STATE $d(s)\gets0$; append $s$ to $Q$
\ENDFOR
\WHILE{$Q$ is not empty}
    \STATE $u\gets$ remove the first vertex of $Q$
    \FOR{$v\in\operatorname{Adj}(u)$}
        \IF{$d(v)=\infty$}
            \STATE $d(v)\gets d(u)+1$; $P(v)\gets u$; append $v$ to $Q$
        \ENDIF
    \ENDFOR
\ENDWHILE
\RETURN $d,P$
\end{algorithmic}
\end{algorithm}
```

Following the parents from a reached $v$ lowers $d$ by one at each step, so it ends at a source with $d=0$: the parents give a shortest path to a nearest source.

::: {#fig-graph-modelling-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.6cm,y=0.6cm]
\foreach \j/\i in {3/0,1/1,3/2,4/2,0/3} { \filldraw[draw=rule,fill=muted] (\j,-\i) rectangle ++(1,-1); }
\foreach \j/\i in {0/0,5/3} { \filldraw[hl cell] (\j,-\i) rectangle ++(1,-1); }
\foreach \j in {0,...,6} { \draw[rule] (\j,0) -- (\j,-4); }
\foreach \i in {0,...,4} { \draw[rule] (0,-\i) -- (6,-\i); }
\foreach \j/\i/\v in {0/0/0, 1/0/1, 2/0/2, 4/0/4, 5/0/3, 0/1/1, 2/1/3, 3/1/4, 4/1/3, 5/1/2, 0/2/2, 1/2/3, 2/2/4, 5/2/1, 1/3/4, 2/3/3, 3/3/2, 4/3/1, 5/3/0}
  { \node[lab] at (\j+0.5,-\i-0.5) {$\v$}; }
\end{tikzpicture}
\end{center}
```

A grid with blocked cells (dark) and two sources (highlighted, $d=0$). Each number is the distance to the nearer source; the two waves meet in the cell with $4$ in the second row, four steps from either source.

:::

Typical traps:

- Test that a neighbour lies inside the grid before reading the cell.
- Set $d(v)$ when $v$ is appended to the queue, not when it is removed; otherwise a vertex can be appended many times.
- Put all sources in the queue before the first removal. One search per source costs $|S|$ times as much, and running them one after another on the same array $d$, each visiting only unreached vertices, gives distances to the first source that reached a vertex, not to the nearest.
