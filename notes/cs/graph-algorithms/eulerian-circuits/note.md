---
title: "Finding Eulerian Circuits"
sources: [cs97si-6]
requires: [math/discrete/graph/euler-and-hamilton, cs/graph-algorithms/depth-first-search]
status: draft
---

<!-- Added 2026-11-26 from Stanford CS 97SI (Winter 2011-12), Lecture 6 (Eulerian circuit and its constructive proof), in our own wording; proofs written out in steps. The example and figure are our own; the trace was checked by computation. -->

<!-- 2026-12-30: path cases, directed conditions and the modelling paragraphs are our own wording; the path algorithm, the orientation and the colouring were checked by script on random multigraphs. -->

How can a program find a walk that uses every edge exactly once? A closed walk of this kind is an *Euler tour*; one with two different ends is an *Euler path*. A connected graph has an Euler tour if and only if every degree is even (@thm-euler-1736). The algorithm is to walk until stuck, then splice in further closed walks from vertices already on the way.

::: {#def-hierholzer .definition name="Hierholzer's algorithm"}

Keep a stack of vertices, starting with $s$, and mark edges as used. While the stack is non-empty, look at its top $v$: if $v$ has an unused edge $vu$, mark it used and push $u$; otherwise pop $v$ and append it to the output. The output, reversed, is the circuit.

:::

```{=latex}
\begin{algorithm}
\caption{Hierholzer's algorithm}
\begin{algorithmic}
\INPUT Connected multigraph $G$ with all degrees even, a start vertex $s$
\OUTPUT An Euler tour as a list of vertices
\STATE $S\gets(s)$; $C\gets()$
\WHILE{$S$ is not empty}
    \STATE $v\gets$ top of $S$
    \IF{$v$ has an unused edge $vu$}
        \STATE mark $vu$ used; push $u$ onto $S$
    \ELSE
        \STATE pop $v$ from $S$; append $v$ to $C$
    \ENDIF
\ENDWHILE
\RETURN $C$ reversed
\end{algorithmic}
\end{algorithm}
```

::: {#fig-eulerian-circuits-2 .animation}
Hierholzer's algorithm on the graph of @exm-eulerian-circuits-1: the stack $S$ and the output $C$.
:::

To program it, give each edge a number, put it in the lists of both ends, and mark the number when the edge is used. Keep for each vertex the position of the next list entry to try, and use the explicit stack: recursion could reach depth $|E|$.

::: {#thm-hierholzer .theorem name="Hierholzer's algorithm"}

If $G$ is connected and every vertex has even degree, Hierholzer's algorithm returns an Euler tour starting and ending at $s$. With a pointer into each adjacency list that skips used edges, it runs in $O(|V|+|E|)$ time.

:::

::: {.proof}

1. *A greedy walk stops only at its start.* Let $H$ be a graph in which every vertex has even degree, and walk from $v$ along unused edges of $H$ until stuck. Each time the walk enters a vertex $x\ne v$, it has used an odd number of the edges at $x$ (one more in than out), so an unused one is left. Hence the walk stops only at $v$, and it is a closed walk.

2. *Claim.* Started with stack $(v)$ on a graph $H$ whose degrees are all even, the algorithm pops $v$ for the last time after using exactly the edges of the component of $v$ in $H$, and the vertices it output, reversed, form a closed walk from $v$ using each of those edges once. We prove this by strong induction on the number of edges of that component.

3. *First phase.* The pushes from $v$ follow a greedy walk $W=w_0w_1\cdots w_m$ with $w_0=w_m=v$ (step 1), and then $w_m$ is popped. Removing the edges of the closed walk $W$ leaves a graph $H_1$ whose degrees are still all even.

4. *Splicing.* Now $w_{m-1}$ is on top. Until $w_{m-1}$ is popped, the algorithm never looks below it, so it behaves exactly as if started with stack $(w_{m-1})$ on $H_1$: by induction it uses the component of $w_{m-1}$ in $H_1$ and outputs a closed walk $T_{m-1}$ through it, reversed. The graph that remains again has all degrees even, and the same holds in turn for $w_{m-2},\dots,w_0$.

5. *Result.* The reversed output is $w_0\,T_0\,w_1\,T_1\cdots$, the walk $W$ with a closed walk spliced in at each of its vertices, so it is a closed walk from $v$ using each consumed edge once. Every edge of $v$'s component is consumed: that component consists of $W$ and the components of $H_1$ that meet $W$, and each of those is consumed when the first of its vertices on $W$ comes to the top.

6. *Conclusion and time.* For connected $G$ with even degrees the claim gives an Euler tour from $s$. Each edge is pushed once, each push is popped once, and the adjacency pointers only move forward, so the work is $O(|V|+|E|)$.

:::

::: {#exm-eulerian-circuits-1 .example name="Two triangles sharing a vertex"}

Take edges $12,23,31,34,45,53$; vertex $3$ has degree $4$, all others degree $2$. From $s=1$ with lists in this order, the stack grows $1,2,3,1$; vertex $1$ is stuck and is output. The top is now $3$, which still has edges: the stack grows $3,4,5,3$, and then everything is output: $3,5,4,3,2,1$. Reversed, the output $1,3,5,4,3,2,1$ gives the circuit $1,2,3,4,5,3,1$.

:::

::: {#fig-eulerian-circuits-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.4cm,y=1.2cm]
\node[small vertex] (1) at (0,0) {$1$};
\node[small vertex] (2) at (0,1.6) {$2$};
\node[small vertex, fill=accentLight] (3) at (1.3,0.8) {$3$};
\node[small vertex] (4) at (2.6,1.6) {$4$};
\node[small vertex] (5) at (2.6,0) {$5$};
\draw[emph,->] (1) -- node[edge label] {$1$} (2);
\draw[emph,->] (2) -- node[edge label] {$2$} (3);
\draw[hl,->] (3) -- node[edge label] {$3$} (4);
\draw[hl,->] (4) -- node[edge label] {$4$} (5);
\draw[hl,->] (5) -- node[edge label] {$5$} (3);
\draw[emph,->] (3) -- node[edge label] {$6$} (1);
\end{tikzpicture}
\end{center}
```

The circuit of @exm-eulerian-circuits-1, edges numbered in tour order. The first walk $1,2,3,1$ missed the highlighted triangle; Hierholzer's algorithm splices it in at vertex $3$.

:::

## Paths and directed graphs

Isolated vertices do not matter: only the edges have to lie in one component (ignoring directions).

| wanted | degree condition | start |
|---|---|---|
| tour | all degrees even | any end of an edge |
| path $s$ to $t$ | only $s$, $t$ odd | $s$ |
| directed tour | $\deg^+=\deg^-$ everywhere | any tail of an edge |
| directed path | one extra edge out at $s$, in at $t$ | $s$ |

A directed path from $s$ to $t\ne s$ needs $\deg^+(s)=\deg^-(s)+1$, $\deg^-(t)=\deg^+(t)+1$ and $\deg^+=\deg^-$ at every other vertex. Here $\deg^+$ counts the edges leaving a vertex.

The same algorithm finds all four, following out-edges in a directed graph, where the final reversal is essential. For a path, the proof above changes in one place. By the count of step 1, the first walk, from $s$, can stop only at $t$. Removing it leaves a tour condition at every vertex, so the closed walks are spliced in as before.

So first test the degree condition, then run the algorithm. All edges were reached exactly when the returned list has $|E|+1$ vertices.

## Using it as a model

**Objects as edges.** Suppose every object must be used exactly once, and neighbours in the answer must match at their ends. Make each object an edge between its two ends. For example, a chain of dominoes whose touching halves carry equal numbers is an Euler path on the numbers. More generally, let each object have a left part and a right part, and let one object follow another exactly when these parts agree. Then the parts are the vertices and each object is a directed edge.

**Pairing the odd vertices.** A graph has an even number of odd vertices. Join them in pairs by extra edges; now all degrees are even, so every component with an edge has an Euler tour. Removing the extra edges cuts these tours into trails.

**Alternate edges.** If a tour has an even number of edges, colour them alternately. Then every vertex gets equally many edges of each colour.
