---
title: "Representing Graphs"
sources: [fit1058-cn-11.4, fit1058-cn-11.3]
requires: [math/discrete/graph/basic-definitions, math/discrete/relations/binary-relations]
status: draft
---

<!-- Migrated from 1058note notes/chapters/10-graph-theory.tex: Representing graphs; Graphs and relations. -->

How is a graph written down so that a program can work with it? The input is usually a list of edges. For searching, the neighbours of a vertex must be at hand, and this is what adjacency lists provide.

## Representing graphs

### Edge list

::: {#def-edge-list .definition name="Edge list"}

The *edge list* of $G$ lists the vertex set and every edge $\{v,w\}$ explicitly.

:::

An edge list is short and easy to read in. But to find the neighbours of one vertex, the whole list has to be scanned.

### Adjacency list

::: {#def-adjacency-list .definition name="Adjacency list"}

For each vertex $v$, store the list $N(v)$ of its neighbours. The *adjacency list* of $G$ is the collection of these $n$ lists.

:::

::: {#exm-representing-graphs-2 .example}

The graph of @sec-math-discrete-graph-basic-definitions, with the edges $ab,ac,bc,cd,fg$ and the isolated vertex $e$, has adjacency list
$$a: b,c \qquad b: a,c \qquad c: a,b,d \qquad d: c \qquad e: \text{--} \qquad f: g \qquad g: f$$
From it we read off at once that $N(c)=\{a,b,d\}$, that $e$ has no neighbours, and that the leaves are $d,f,g$.

:::

The adjacency list is the most widely used representation in computers: it is compact, and it makes searching the neighbourhood of a vertex fast, which many graph algorithms need.

It is built from an edge list in one pass: start with $n$ empty lists, and for every edge $\{v,w\}$ append $w$ to $N(v)$ and $v$ to $N(w)$. For a directed edge $(v,w)$ append only $w$ to $N(v)$. In C++ the lists are a `std::vector<std::vector<int>> adj(n + 1)` when the vertices are numbered from $1$, and an undirected edge is added by `adj[v].push_back(w); adj[w].push_back(v);`. Forgetting the second direction of an undirected edge is the most common mistake.

### Adjacency matrix

::: {#def-adjacency-matrix .definition name="Adjacency matrix"}

For $V=\{v_1,\dots,v_n\}$, the *adjacency matrix* is the $n\times n$ matrix $A$ with $A_{ij}=1$ if $v_i\sim v_j$, and $A_{ij}=0$ otherwise.

:::

::: {#exm-representing-graphs-1 .example}

For the graph of @sec-math-discrete-graph-basic-definitions, restricted to $\{a,b,c,d,e\}$ in that order,
$$A =
\begin{pmatrix}
0 & 1 & 1 & 0 & 0 \\
1 & 0 & 1 & 0 & 0 \\
1 & 1 & 0 & 1 & 0 \\
0 & 0 & 1 & 0 & 0 \\
0 & 0 & 0 & 0 & 0
\end{pmatrix}.$$
For instance $a\sim c$ because the entry in row $a$, column $c$ is $1$; the last row is all zero because $e$ is isolated.

:::

::: {#fig-representing-graphs-1}

```{=latex}
\begin{tikzpicture}[graph]
  \node (a) at (0,1.5) {$a$}; \node (b) at (0,0) {$b$}; \node (c) at (1.3,0.75) {$c$};
  \node (d) at (2.6,0.75) {$d$}; \node (e) at (3.6,0.75) {$e$};
  \draw (a)--(b) (a)--(c) (b)--(c) (c)--(d);
  \node[lab, anchor=west, heading] at (4.6,0.75) {$\begin{array}{c|ccccc}
      & a & b & c & d & e\\ \hline
    a & 0 & 1 & 1 & 0 & 0\\
    b & 1 & 0 & 1 & 0 & 0\\
    c & 1 & 1 & 0 & 1 & 0\\
    d & 0 & 0 & 1 & 0 & 0\\
    e & 0 & 0 & 0 & 0 & 0
  \end{array}$};
\end{tikzpicture}
```

The graph on $\{a,b,c,d,e\}$ and its adjacency matrix: row $c$ has $1$s exactly at the neighbours $a$, $b$, $d$

:::

$A$ is symmetric because edges are unordered, and its diagonal is all $0$ because a simple graph has no loops. It is exactly the zero-one matrix of the adjacency relation (@sec-math-discrete-functions-special-functions).

### Which one to choose

Up to a constant factor:
$$\begin{array}{l|ccc}
 & \text{edge list} & \text{adjacency list} & \text{adjacency matrix}\\\hline
\text{space} & n+|E| & n+|E| & n^2\\
\text{test } v\sim w & |E| & \deg(v) & 1\\
\text{list } N(v) & |E| & \deg(v) & n
\end{array}$$
Sparse graphs favour lists. Dense graphs, or computations using matrix algebra, favour matrices. A graph with $10^5$ vertices and $2\cdot10^5$ edges has short lists, while its matrix would have $10^{10}$ entries.

## Graphs and relations

::: {#prp-representing-graphs-1 .proposition}

Simple graphs on $V$ correspond exactly to irreflexive symmetric binary relations on $V$.

:::

::: {.proof}

Given a simple graph $G=(V,E)$, define $R\subseteq V\times V$ by $(v,w)\in R$ iff $\{v,w\}\in E$. Then $R$ is irreflexive, since there are no loops, and symmetric, since $\{v,w\}=\{w,v\}$. Conversely, an irreflexive symmetric $R$ on $V$ gives the simple graph with $E=\{\{v,w\}:(v,w)\in R\}$, and these two constructions undo each other.

:::

Dropping irreflexivity allows loops; dropping symmetry gives directed graphs. An arbitrary binary relation on $V$ (@sec-math-discrete-relations-binary-relations) is the same thing as a directed graph with loops allowed.

## Incidence matrix

::: {#def-incidence-matrix .definition name="Incidence matrix"}

For $V=\{v_1,\dots,v_n\}$ and $E=\{e_1,\dots,e_m\}$, the *incidence matrix* $M$ is the $n\times m$ matrix with $M_{ij}=1$ if $v_i$ is incident with $e_j$, and $M_{ij}=0$ otherwise.

:::

Each column of $M$ contains exactly two $1$s, one for each endpoint of that edge. The matrix needs $n|E|$ space, and finding neighbours means scanning a row and then columns, so it is used in algebra rather than for searching.

::: {#prp-mmt .proposition name="Incidence matrix and adjacency matrix (extra)"}

Let $G$ be a simple graph with adjacency matrix $A$ and incidence matrix $M$, and let $D=\operatorname{diag}\bigl(\deg(v_1),\dots,\deg(v_n)\bigr)$. Then $MM^{\mathsf T}=A+D$.

:::

::: {.proof}

By the definition of matrix multiplication, $(MM^{\mathsf T})_{ij}=\sum_{k}M_{ik}M_{jk}$ counts the edges incident with both $v_i$ and $v_j$. If $i=j$, this counts the edges at $v_i$, which is $\deg(v_i)=D_{ii}$. If $i\ne j$, the only possible such edge is $\{v_i,v_j\}$, so the count is $1$ if $v_i\sim v_j$ and $0$ otherwise, which is $A_{ij}$.

:::
