::: {.problem #prob-clrs3e-22-q3 origin="external" source="clrs3e-22-q3"}
**Euler tour**

An *Euler tour* of a strongly connected, directed graph $G=(V,E)$ is a cycle that traverses each edge of $G$ exactly once, although it may visit a vertex more than once.

**a.** Show that $G$ has an Euler tour if and only if $\text{in-degree}(v)=\text{out-degree}(v)$ for each vertex $v\in V$.

**b.** Describe an $O(E)$-time algorithm to find an Euler tour of $G$ if one exists. (*Hint:* Merge edge-disjoint cycles.)
:::
