<!-- Own example (source key eecs126-4, in note.md). -->

::: {#exm-random-walk-on-graph .example name="Random walk on a graph"}
On a connected undirected graph, move from a vertex $v$ to a uniformly random neighbour, $P(u,v)=1/\deg u$ for each edge $uv$. Then $\pi(v)=\deg v/(2|E|)$ satisfies detailed balance: $\pi(u)P(u,v)=1/(2|E|)=\pi(v)P(v,u)$. On a star with centre $c$ and three leaves, $\pi(c)=\tfrac36=\tfrac12$ and each leaf has $\tfrac16$.
:::
