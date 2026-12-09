::: {.problem #prob-mit6006s20-6-q1 origin="external" source="mit6006s20-6-q1"}
**Dijkstra Practice**

Consider weighted graph $G=(V,E,w)$ below, which is acyclic and has nonnegative edge weights.

```{=latex}
\begin{center}
\begin{tikzpicture}[graph, x=1.3cm, y=1.3cm]
\node (a) at (0,1) {$a$}; \node (b) at (1,1) {$b$}; \node (c) at (2,1) {$c$};
\node (d) at (0,0) {$d$}; \node (e) at (1,0) {$e$}; \node (f) at (2,0) {$f$};
\draw[->] (a) -- node[edge label, above] {$2$} (b);
\draw[->] (b) -- node[edge label, above] {$1$} (c);
\draw[->] (a) -- node[edge label, left] {$6$} (d);
\draw[->] (d) -- node[edge label, pos=0.35, above left] {$1$} (b);
\draw[->] (b) -- node[edge label, left] {$3$} (e);
\draw[->] (b) -- node[edge label, pos=0.35, above right] {$2$} (f);
\draw[->] (f) -- node[edge label, right] {$1$} (c);
\draw[->] (d) -- node[edge label, below] {$0$} (e);
\draw[->] (e) -- node[edge label, below] {$2$} (f);
\end{tikzpicture}
\end{center}
```

(a) Run both DAG Relaxation and Dijkstra on $G$ from vertex $a$. Each algorithm tries to relax every edge $(u,v)\in E$, but does so in a different order. For each algorithm, write down a list of all edges in **relaxation order**: the order the algorithm tries to relax them. If there is ambiguity on which vertex or outgoing adjacency to process next, process them in **alphabetical order**.

(b) List $\delta(a,v)$ for each $v\in V$ (via either algorithm).

*Note (these notes):* The graph, drawn in the original, is redrawn here.
:::

::: {.problem #prob-mit6006s20-6-q5 origin="external" source="mit6006s20-6-q5"}
**SparkPlug Derby**

LightQueen McNing is a race car that wants to drive to California to compete in a road race: the annual SparkPlug Derby. She has a map depicting:

- the $n$ intersections in the country, where each intersection $x_i$ is marked with its positive integer elevation $e_i$ and whether it contains a gas station; and
- the $r$ roads connecting pairs of them, where each road $r_j$ is marked with the positive integer $t_j$ denoting the driving time it will take LightQueen to drive along it in either direction.

Some intersections connect to many roads, but the average number of roads at any intersection is less than 5. LightQueen needs to get from Carburetor Falls at intersection $s$ to the SparkPlug Derby race track at intersection $t$, subject to the following conditions:

- LightQueen's gas tank has a positive integer capacity $g<n$: it can hold up to $g$ units of gas at a time (starting full). Along the way, she can refill her tank (by any integer amount) at any intersection marked with a gas station. It takes exactly $t_G$ time for her to fill up 1 unit of gas.
- LightQueen uses gas only when driving uphill. Specifically, if she drives on a road from intersection $x_i$ to $x_j$ at elevations $e_i$ and $e_j$ respectively, LightQueen will use exactly $e_j-e_i$ units of gas to travel along it if $e_j>e_i$, and will use zero units of gas otherwise.

Given LightQueen's map, describe an $O(n^2\log n)$-time algorithm to return a fastest route to the race that keeps a strictly positive amount of gas in her tank at all times (if such a route exists).
:::

::: {.problem #prob-mit6006r-13-q2 origin="external" source="mit6006r-13-q2"}
CIA officer Mary Cathison needs to drive to meet with an informant across an unwelcome city. Some roads in the city are equipped with government surveillance cameras, and Mary will be detained if cameras from more than one road observe her car on the way to her informant. Mary has a map describing the length of each road and the locations and ranges of surveillance cameras. Help Mary find the shortest drive to reach her informant, being seen by at most one surveillance camera along the way.
:::

::: {.problem #prob-clrs3e-24-q4 origin="external" source="clrs3e-24-q4"}
**Gabow's scaling algorithm for single-source shortest paths**

A *scaling* algorithm solves a problem by initially considering only the highest-order bit of each relevant input value (such as an edge weight). It then refines the initial solution by looking at the two highest-order bits. It progressively looks at more and more high-order bits, refining the solution each time, until it has examined all bits and computed the correct solution.

In this problem, we examine an algorithm for computing the shortest paths from a single source by scaling edge weights. We are given a directed graph $G=(V,E)$ with nonnegative integer edge weights $w$. Let $W=\max_{(u,v)\in E}\{w(u,v)\}$. Our goal is to develop an algorithm that runs in $O(E\lg W)$ time. We assume that all vertices are reachable from the source.

The algorithm uncovers the bits in the binary representation of the edge weights one at a time, from the most significant bit to the least significant bit. Specifically, let $k=\lceil\lg(W+1)\rceil$ be the number of bits in the binary representation of $W$, and for $i=1,2,\ldots,k$, let $w_i(u,v)=\lfloor w(u,v)/2^{k-i}\rfloor$. That is, $w_i(u,v)$ is the "scaled-down" version of $w(u,v)$ given by the $i$ most significant bits of $w(u,v)$. (Thus, $w_k(u,v)=w(u,v)$ for all $(u,v)\in E$.) For example, if $k=5$ and $w(u,v)=25$, which has the binary representation $\langle 11001\rangle$, then $w_3(u,v)=\langle 110\rangle=6$. As another example with $k=5$, if $w(u,v)=\langle 00100\rangle=4$, then $w_3(u,v)=\langle 001\rangle=1$. Let us define $\delta_i(u,v)$ as the shortest-path weight from vertex $u$ to vertex $v$ using weight function $w_i$. Thus, $\delta_k(u,v)=\delta(u,v)$ for all $u,v\in V$. For a given source vertex $s$, the scaling algorithm first computes the shortest-path weights $\delta_1(s,v)$ for all $v\in V$, then computes $\delta_2(s,v)$ for all $v\in V$, and so on, until it computes $\delta_k(s,v)$ for all $v\in V$. We assume throughout that $|E|\ge|V|-1$, and we shall see that computing $\delta_i$ from $\delta_{i-1}$ takes $O(E)$ time, so that the entire algorithm takes $O(kE)=O(E\lg W)$ time.

**a.** Suppose that for all vertices $v\in V$, we have $\delta(s,v)\le|E|$. Show that we can compute $\delta(s,v)$ for all $v\in V$ in $O(E)$ time.

**b.** Show that we can compute $\delta_1(s,v)$ for all $v\in V$ in $O(E)$ time.

Let us now focus on computing $\delta_i$ from $\delta_{i-1}$.

**c.** Prove that for $i=2,3,\ldots,k$, we have either $w_i(u,v)=2w_{i-1}(u,v)$ or $w_i(u,v)=2w_{i-1}(u,v)+1$. Then, prove that
$$2\delta_{i-1}(s,v)\le\delta_i(s,v)\le2\delta_{i-1}(s,v)+|V|-1$$
for all $v\in V$.

**d.** Define for $i=2,3,\ldots,k$ and all $(u,v)\in E$,
$$\widehat{w}_i(u,v)=w_i(u,v)+2\delta_{i-1}(s,u)-2\delta_{i-1}(s,v)\,.$$
Prove that for $i=2,3,\ldots,k$ and all $u,v\in V$, the "reweighted" value $\widehat{w}_i(u,v)$ of edge $(u,v)$ is a nonnegative integer.

**e.** Now, define $\widehat{\delta}_i(s,v)$ as the shortest-path weight from $s$ to $v$ using the weight function $\widehat{w}_i$. Prove that for $i=2,3,\ldots,k$ and all $v\in V$,
$$\delta_i(s,v)=\widehat{\delta}_i(s,v)+2\delta_{i-1}(s,v)$$
and that $\widehat{\delta}_i(s,v)\le|E|$.

**f.** Show how to compute $\delta_i(s,v)$ from $\delta_{i-1}(s,v)$ for all $v\in V$ in $O(E)$ time, and conclude that we can compute $\delta(s,v)$ for all $v\in V$ in $O(E\lg W)$ time.
:::
