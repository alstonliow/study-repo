::: {.problem #prob-mit18225ps-d-q1 origin="external" source="mit18225ps-d-q1"}
Let $q$ be a prime. Let $S\subseteq\mathbb F_q\cup\{\infty\}$. Construct a graph $G$ on vertex set $\mathbb F_q^2$ where two points are joined if the slope of the line connecting them lies in $S$. Viewed as a sequence of graphs as $q\to\infty$, prove that $G$ is quasirandom as long as $|S|/q$ converges to a limit.
:::

::: {.problem #prob-mit18225ps-d-q3 origin="external" source="mit18225ps-d-q3"}
*Quasirandomness through fixed sized subsets.* Fix $p\in[0,1]$. Let $(G_n)$ be a sequence with $v(G_n)=n$. Write $G=G_n$.

(a) Fix a single $\alpha\in(0,1)$. Suppose
$$e(S)=\frac{p\alpha^2n^2}{2}+o(n^2)\qquad\text{for all }S\subseteq V(G)\text{ with }|S|=\lfloor\alpha n\rfloor.$$
Prove that $G$ is quasirandom.

(b) Fix a single $\alpha\in(0,1/2)$. Write $\overline S=V(G)\setminus S$. Suppose
$$e(S,\overline S)=p\alpha(1-\alpha)n^2+o(n^2)\qquad\text{for all }S\subseteq V(G)\text{ with }|S|=\lfloor\alpha n\rfloor.$$
Prove that $G$ is quasirandom. Furthermore, show that the conclusion is false for $\alpha=1/2$.
:::

::: {.problem #prob-mit18225ps-d-q5 origin="external" source="mit18225ps-d-q5"}
*Triangle counts on induced subgraphs.* Fix $p\in(0,1]$. Let $(G_n)$ be a sequence of graphs with $v(G_n)=n$. Let $G=G_n$. Suppose that for every $S\subseteq V(G)$, the number of triangles in the induced subgraph $G[S]$ is $p^3\binom{|S|}{3}+o(n^3)$. Prove that $G$ is quasirandom.
:::
