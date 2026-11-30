::: {.problem #prob-mit18226f22-8-q5 origin="external" source="mit18226f22-8-q5"}
Prove that there is some constant $c>0$ so that, with probability $1-o(1)$, $G(n,1/2)$ has a bipartite subgraph with at least $n^2/8+cn^{3/2}$ edges.
:::

::: {.problem #prob-mit18226f22-8-q6 origin="external" source="mit18226f22-8-q6"}
Let $k\le n/2$ be positive integers and $G$ an $n$-vertex graph with average degree at most $n/k$. Prove that a uniform random $k$-element subset of the vertices of $G$ contains an independent set of size at least $ck$ with probability at least $1-e^{-ck}$, where $c>0$ is a constant.
:::

::: {.problem #prob-mit18226f22-8-q12 origin="external" source="mit18226f22-8-q12"}
Let $Q$ be a subset of the unit sphere in $\mathbb R^n$. Let $\boldsymbol x\in[-1,1]^n$ be a random vector with independent random coordinates. Let $X=\sup_{\boldsymbol q\in Q}\langle\boldsymbol x,\boldsymbol q\rangle$. Let $t>0$. Prove that
$$\mathbb P(|X-\mathbb MX|\ge t)\le4e^{-ct^2}$$
where $c>0$ is some constant.
:::

::: {.problem #prob-mit18226f22-8-q13 origin="external" source="mit18226f22-8-q13"}
*First passage percolation.* Prove that there are constants $c,C>0$ so that the following holds. Let $G$ be a graph, and let $u$ and $w$ be two distinct vertices with distance at most $\ell$ between them. Every edge of $G$ is independently assigned some random weight in $[0,1]$ (not necessarily uniform or identically distributed). The weight of a path is defined to be the sum of the weights of its edges. Let $X$ be the minimum weight of a path from $u$ to $w$ using at most $\ell$ edges. Prove that there is some $m\in\mathbb R$ so that
$$\mathbb P(|X-m|\ge t)\le Ce^{-ct^2/\ell}.$$
:::

::: {.problem #prob-mit18226f22-8-q14 origin="external" source="mit18226f22-8-q14"}
*Second largest eigenvalue of a random matrix.* Let $A$ be an $n\times n$ random symmetric matrix whose entries on and above the diagonal are independent and in $[-1,1]$. Show that the second largest eigenvalue $\lambda_2(A)$ satisfies
$$\mathbb P(|\lambda_2(A)-\mathbb E\lambda_2(A)|\ge t)\le Ce^{-ct^2},$$
for every $t\ge0$, where $C,c>0$ are constants.
:::

::: {.problem #prob-mit18226f22-8-q15 origin="external" source="mit18226f22-8-q15"}
*Longest common subsequence.* Let $(a_1,\dots,a_n)$ and $(b_1,\dots,b_m)$ be two random sequences with independent entries (not necessarily identically distributed). Let $X$ denote the length of the longest common subsequence, i.e., the largest $k$ such that there exist $i_1<\cdots<i_k$ and $j_1<\cdots<j_k$ with $x_{i_1}=y_{j_1},\dots,x_{i_k}=y_{j_k}$. Show that, for all $t\ge0$,
$$\mathbb P(X\ge\mathbb MX+t)\le2\exp\Bigl(\frac{-ct^2}{\mathbb MX+t}\Bigr)\quad\text{and}\quad\mathbb P(X\le\mathbb MX-t)\le2\exp\Bigl(\frac{-ct^2}{\mathbb MX}\Bigr)$$
where $c>0$ is some constant.
:::
