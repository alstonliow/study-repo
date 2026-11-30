::: {.problem #prob-mit18226f22-8-q1 origin="external" source="mit18226f22-8-q1"}
*Sub-Gaussian tails.* For each part, prove there is some constant $c>0$ so that, for all $\lambda>0$,
$$\mathbb P(|X-\mathbb EX|\ge\lambda\sqrt{\operatorname{Var}X})\le2e^{-c\lambda^2}.$$

(a) $X$ is the number of triangles in $G(n,1/2)$.

(b) $X$ is the number of inversions of a uniform random permutation of $[n]$ (an *inversion* of $\sigma\in S_n$ is a pair $(i,j)$ with $i<j$ and $\sigma(i)>\sigma(j)$).
:::

::: {.problem #prob-mit18226f22-8-q2 origin="external" source="mit18226f22-8-q2"}
Prove that for every $\epsilon>0$ there exists $\delta>0$ and $n_0$ such that for all $n\ge n_0$ and $S_1,\dots,S_m\subset[2n]$ with $m\le2^{\delta n}$ and $|S_i|=n$ for all $i\in[m]$, there exists a function $f:[2n]\to[n]$ so that $(1-e^{-1}-\epsilon)n\le|f(S_i)|\le(1-e^{-1}+\epsilon)n$ for all $i\in[m]$.
:::

::: {.problem #prob-mit18226f22-8-q3 origin="external" source="mit18226f22-8-q3"}
*Simultaneous bisections.* Fix $\Delta$. Let $G_1,\dots,G_m$ with $m=2^{o(n)}$ be connected graphs of maximum degree at most $\Delta$ on the same vertex set $V$ with $|V|=n$. Prove that there exists a partition $V=A\cup B$ so that every $G_i$ has $(1+o(1))e(G_i)/2$ edges between $A$ and $B$.
:::

::: {.problem #prob-mit18226f22-8-q7 origin="external" source="mit18226f22-8-q7"}
Prove that there exists a constant $c>0$ so that the following holds. Let $G$ be a $d$-regular graph and $v_0\in V(G)$. Let $m\in\mathbb N$ and consider a simple random walk $v_0,v_1,\dots,v_m$ where each $v_{i+1}$ is a uniform random neighbor of $v_i$. For each $v\in V(G)$, let $X_v$ be the number times that $v$ appears among $v_0,\dots,v_m$. For that for every $v\in V(G)$ and $\lambda>0$
$$\mathbb P\Bigl(\Bigl|X_v-\frac1d\sum_{w\in N(v)}X_w\Bigr|\ge\lambda+1\Bigr)\le2e^{-c\lambda^2/m}$$
Here $N(v)$ is the neighborhood of $v$.
:::
