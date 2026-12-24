---
title: "Graph Modelling"
sources: []
requires: [cs/graph-algorithms/breadth-first-search]
aliases: [cs/algorithm-patterns/graph-modelling]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24: techniques that many problems use get their own notes). No registered source; TODO: add a source if one is integrated later. -->

Breadth-first search needs only vertices and edges, and both may be computed on the way instead of being given. The art is to choose the vertices. This note treats boards and mazes, several starting points at once, moves that depend on what was done before, whole puzzle positions, and moves that cost nothing.

## A grid as a graph

::: {#def-grid-graph .definition name="Grid graph"}

A grid has $n$ rows and $m$ columns, and some of its cells are blocked. Its *grid graph* has one vertex for each free cell $(i,j)$, $0\le i<n$, $0\le j<m$, and an edge between two free cells that share a side:
$$\{(i,j),(i',j')\}\in E\iff\lvert i-i'\rvert+\lvert j-j'\rvert=1.$$

:::

No adjacency lists need to be stored: the neighbours of $(i,j)$ are those cells $(i+a,j+b)$ with $(a,b)\in\{(-1,0),(1,0),(0,-1),(0,1)\}$ that lie inside the grid and are free. There are at most $nm$ vertices and $4nm$ pairs (cell, offset), so a breadth-first search (@def-bfs) takes $O(nm)$ time (@thm-bfs). Another rule of movement changes only the set of offsets; if the set does not contain $(-a,-b)$ together with $(a,b)$, the edges are directed.

In a program keep the offsets in an array and loop over them. If the path is asked for as a string of moves such as `U`, `D`, `L`, `R`, store for each cell the offset by which it was entered. Then go back from the target by subtracting these offsets, and reverse the string.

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

## Ahead of a wave

A fire starts in several cells and spreads by one step per minute, while someone tries to escape. Two searches answer whether this is possible: one for the fire, one for the person.

::: {#prp-bfs-ahead-of-wave .proposition name="Staying ahead of a wave"}

Let $t(v)$ be the distance from the nearest source of the wave to $v$. Someone starts at $s$ at time $0$, where $t(s)>0$, moves along at most one edge per step, and may be at $v$ at time $c$ only if $c<t(v)$. Run BFS from $s$, but enter a vertex $v$ only if the new distance satisfies $d(v)<t(v)$. It reaches exactly the vertices that can be reached safely, each one as early as possible.

:::

::: {.proof}

1. The parents of a reached vertex give a walk that is at $v$ at time $d(v)<t(v)$, so it is safe.

2. Conversely, take a safe walk that is at $u_0=s,u_1,\dots,u_k$ at the times $0,1,\dots,k$, where waiting means $u_{j+1}=u_j$. We show $d(u_j)\le j$ by induction on $j$. It holds for $j=0$. If $u_{j+1}=u_j$, then $d(u_{j+1})\le j$. Otherwise $d(u_j)+1\le j+1<t(u_{j+1})$. So when $u_j$ is removed from the queue, $u_{j+1}$ is entered with the distance $d(u_j)+1$, unless it was reached before with a distance that is not larger.

:::

Compute $t$ first, by one search from all sources of the wave.

## A state as a vertex

Where one stands may not decide which moves are allowed: it can also matter what was done before, say whether a blocked cell has already been walked through. Then make that part of the vertex.

::: {#def-state-graph .definition name="State graph"}

Let $G=(V,E)$ be a digraph (an undirected edge counts in both directions) and $Q$ a finite set of *states*, with a rule saying for each edge $(u,v)$ which state $q'$ may follow which state $q$. The *state graph* has the vertex set $V\times Q$ and an edge
$$(u,q)\to(v,q')$$
whenever $(u,v)\in E$ and the rule allows $q'$ after $q$ along it.

:::

A walk in the state graph is a walk of $G$ with a state noted at every vertex, changing as the rule allows, and it has the same length. So a breadth-first search from $(s,q_0)$ finds, for every $v$ and $q$, the fewest moves that reach $v$ in state $q$, in $O(|V|\cdot|Q|+|E|\cdot|Q|^2)$ time.

*One wall may be crossed.* Let $G$ be the grid with all its cells and $Q=\{0,1\}$ the number of blocked cells entered so far: a step into a free cell keeps $q$, a step into a blocked cell turns $0$ into $1$ and is not allowed from $1$. The answer is the smaller of the distances to $(t,0)$ and $(t,1)$.

*One coupon.* Each road has a price, and one coupon halves a single price. The vertex is a city together with "coupon used or not": a road from $u$ to $v$ of price $c$ leads from $(u,\text{unused})$ to $(v,\text{unused})$ at price $c$ and to $(v,\text{used})$ at price $\lfloor c/2\rfloor$, and from $(u,\text{used})$ to $(v,\text{used})$ at price $c$. A cheapest walk from $(s,\text{unused})$ to either copy of $t$ is a cheapest trip with at most one coupon. How to find cheapest walks is the subject of Dijkstra's algorithm (@sec-cs-shortest-paths-dijkstra).

## A whole position as a vertex

In a puzzle the vertex is the position of all pieces, and an edge is one move. No adjacency lists are stored: the neighbours of a position are found by making every allowed move.

Write a position as a string or a tuple, and keep $d$ in a hash map from positions to distances. A position is unreached as long as it is not in the map. On a $2\times2$ board write `2134` for the rows $2\,1$ and $3\,4$, and let a move swap two pieces that share a side. The four moves from `2134` lead to `1234`, `2143`, `3124` and `2431`.

Count the positions before you program. A $3\times3$ board with nine different pieces has $9!=362880$ positions, which is fine. A $4\times4$ board has $16!\approx2\cdot10^{13}$, which is hopeless. If a position contains a number that could grow without bound, first show that values above some limit never help, and do not enter them.

## Weights 0 and 1

Let every edge of a digraph carry a weight $w(u,v)\in\{0,1\}$, let the weight of a walk be the sum over its edges, and let $\delta(v)$ be the least weight of a walk from $s$ to $v$ ($\infty$ if there is none). A plain queue no longer keeps the vertices in order, because an edge of weight $0$ leads to a vertex that is as near as the present one.

::: {#def-zero-one-bfs .definition name="0-1 breadth-first search"}

Keep estimates, $d(s)=0$ and $d(v)=\infty$ otherwise, and a *deque*: a list with adding at either end and removal from the front, each in $O(1)$. Start with the entry $(s,0)$. While the deque is not empty:

1. remove the front entry $(u,k)$, and drop it if $k>d(u)$;
2. otherwise, for every edge $(u,v)$ with $d(u)+w(u,v)<d(v)$, set $d(v)=d(u)+w(u,v)$ and add the entry $(v,d(v))$ at the front if $w(u,v)=0$, at the back if $w(u,v)=1$.

:::

::: {#thm-zero-one-bfs .theorem name="0-1 breadth-first search"}

The search ends with
$$d(v)=\delta(v)\qquad(v\in V),$$
in $O(|V|+|E|)$ time.

:::

::: {.proof}

1. Every finite $d(v)$ is the weight of a walk from $s$ to $v$, so $d(v)\ge\delta(v)$ throughout.

2. From front to back the keys in the deque never decrease, and the last exceeds the first by at most $1$. This holds at the start, and removing the front keeps it. If the entry $(u,k)$ just removed is not dropped, then $k=d(u)$, since no key is below the present estimate. The other keys lie in $[k,k+1]$, so adding keys $k$ at the front and $k+1$ at the back keeps the property.

3. Hence no key added later is below $k$. So $d(u)$ cannot drop any more, no further entry for $u$ appears, and older ones have larger keys and are dropped. Each vertex is expanded at most once, and each edge is examined at most once.

4. The entry made when $d(u)$ got its final value is expanded, because the deque runs empty. From then on $d(v)\le d(u)+w(u,v)$ for every edge $(u,v)$.

5. Adding these inequalities along a walk of weight $\delta(v)$ from $s$ gives $d(v)\le\delta(v)$. With step 1, $d(v)=\delta(v)$.

6. At most $|E|+1$ entries are added, one at the start and at most one for each examined edge, and each is removed once.

:::

## Peeling leaves

In a tree, remove all leaves at once, then all leaves of what remains, and so on. In which round does each vertex disappear? Keep the degree of every vertex in an array and start a queue with all vertices of degree at most $1$, in round $1$. When $v$ is taken from the queue, lower the degree of each of its neighbours. A neighbour whose degree becomes $1$ is a leaf of what remains: it enters the queue with the round of $v$ plus $1$.

Every tree with at least two vertices has a leaf, so all vertices are removed, in $O(|V|)$ time. This is Kahn's algorithm (@def-kahn) for an undirected graph. In a graph with cycles the queue runs empty early, and the vertices left over are those on a cycle or on a path between cycles.
