::: {.problem #prob-clrs3e-22-q2 origin="external" source="clrs3e-22-q2"}
**Articulation points, bridges, and biconnected components**

Let $G=(V,E)$ be a connected, undirected graph. An *articulation point* of $G$ is a vertex whose removal disconnects $G$. A *bridge* of $G$ is an edge whose removal disconnects $G$. A *biconnected component* of $G$ is a maximal set of edges such that any two edges in the set lie on a common simple cycle. Figure 22.10 illustrates these definitions. We can determine articulation points, bridges, and biconnected components using depth-first search. Let $G_\pi=(V,E_\pi)$ be a depth-first tree of $G$.

**a.** Prove that the root of $G_\pi$ is an articulation point of $G$ if and only if it has at least two children in $G_\pi$.

**b.** Let $v$ be a nonroot vertex of $G_\pi$. Prove that $v$ is an articulation point of $G$ if and only if $v$ has a child $s$ such that there is no back edge from $s$ or any descendant of $s$ to a proper ancestor of $v$.

**c.** Let
$$v.low=\min\begin{cases} v.d\,,\\ w.d : (u,w) \text{ is a back edge for some descendant } u \text{ of } v\,.\end{cases}$$
Show how to compute $v.low$ for all vertices $v\in V$ in $O(E)$ time.

**d.** Show how to compute all articulation points in $O(E)$ time.

**e.** Prove that an edge of $G$ is a bridge if and only if it does not lie on any simple cycle of $G$.

**f.** Show how to compute all the bridges of $G$ in $O(E)$ time.

**g.** Prove that the biconnected components of $G$ partition the nonbridge edges of $G$.

**h.** Give an $O(E)$-time algorithm to label each edge $e$ of $G$ with a positive integer $e.bcc$ such that $e.bcc = e'.bcc$ if and only if $e$ and $e'$ are in the same biconnected component.
:::
