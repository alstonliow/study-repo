::: {.problem #prob-mit18225ps-d-q7 origin="external" source="mit18225ps-d-q7"}
*Spectral gap implies expansion.* Prove that every $d$-regular graph with spectral gap $\kappa$ has edge-expansion ratio $\ge\kappa/2$. (Here the spectral gap is $\kappa=d-\lambda_2$ and the edge-expansion ratio is $h=\min_{S\subseteq V,\,0<|S|\le|V|/2}\frac{e_G(S,V\setminus S)}{|S|}$.)
:::

::: {.problem #prob-mit18225ps-d-q8 origin="external" source="mit18225ps-d-q8"}
*Expansion implies spectral gap.* Let $G=(V,E)$ be a connected $d$-regular graph with spectral gap $\kappa$. Let $x=(x_v)_{v\in V}\in\mathbb R^V$ be an eigenvector associated to the second largest eigenvalue $\lambda_2=d-\kappa$ of the adjacency matrix of $G$. Assume that $x_v>0$ on at most half of the vertex set (or else we replace $x$ by $-x$). Let $y=(y_v)_{v\in V}\in\mathbb R^V$ be obtained from $x$ by replacing all its negative coordinates by zero.

(a) Prove that
$$d-\frac{\langle y,Ay\rangle}{\langle y,y\rangle}\le\kappa.$$
*Hint:* recall that $\lambda_2x_v=\sum_{u\sim v}x_u$.

(b) Let
$$\Theta=\sum_{uv\in E}\bigl|y_u^2-y_v^2\bigr|.$$
Prove that
$$\Theta^2\le2d\bigl(d\langle y,y\rangle-\langle y,Ay\rangle\bigr)\langle y,y\rangle.$$
*Hint:* $y_u^2-y_v^2=(y_u-y_v)(y_u+y_v)$. Apply Cauchy–Schwarz.

(c) Relabel the vertex set $V$ by $[n]$ so that $y_1\ge y_2\ge\cdots\ge y_t>0=y_{t+1}=\cdots=y_n$. Prove that
$$\Theta=\sum_{k=1}^t\bigl(y_k^2-y_{k+1}^2\bigr)\,e([k],[n]\setminus[k]).$$

(d) Prove that for some $1\le k\le t$,
$$\frac{e([k],[n]\setminus[k])}{k}\le\frac{\Theta}{\langle y,y\rangle}.$$

(e) Prove that $G$ has edge-expansion ratio $\le\sqrt{2d\kappa}$.
:::

::: {.problem #prob-mit18225ps-d-q11 origin="external" source="mit18225ps-d-q11"}
*Counting cliques.* For each part below, prove that for every $\epsilon>0$, there exists $\delta>0$ such that the conclusion holds for every $(n,d,\lambda)$-graph $G$ with $d=pn$.

(a) If $\lambda\le\delta p^2n$, then the number of triangles of $G$ is within a $1\pm\epsilon$ factor of $p^3\binom n3$.

(b) If $\lambda\le\delta p^3n$, then the number of $K_4$'s in $G$ is within a $1\pm\epsilon$ factor of $p^6\binom n4$.
:::
