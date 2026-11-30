::: {.problem #prob-mit18212ps-3-q3 origin="external" source="mit18212ps-3-q3"}
Let $G$ be a graph on $n$ vertices, and let $\bar G$ be the complementary graph on the same set of vertices such that two vertices $u\ne v$ are connected by an edge in $\bar G$ if and only if they are not connected by an edge in $G$ (and vice versa).

Let $G^+$ be the extended graph obtained from $G$ by adding a new vertex $0$ connected to all vertices of $G$, and let
$$F_G(x):=\sum_Tx^{\deg_T(0)-1},$$
where the sum is over all spanning trees $T$ of the extended graph $G^+$.

Prove the reciprocity formula for spanning trees
$$F_{\bar G}(x)=(-1)^{n-1}F_G(-x-n).$$
:::

::: {.problem #prob-mit18212ps-3-q4 origin="external" source="mit18212ps-3-q4"}
Prove the following two identities
$$(x+y)^n=\sum_{k=0}^n\binom nk\,y(y+kz)^{k-1}(x-kz)^{n-k},$$
and
$$(x+y)(x+y+nz)^{n-1}=\sum_{k=0}^n\binom nk\,x(x+kz)^{k-1}\,y(y+(n-k)z)^{n-k-1}.$$
Hint: Try to interpret these identities using the directed matrix tree theorem for the directed graph on $n+2$ vertices with two special vertices $A$ and $B$ such that

- there is a directed edge $A\to B$,
- there are directed edges from $A$ and $B$ to all other $n$ vertices,
- all other $n$ vertices are pairwise connected by edges in both directions.
:::
