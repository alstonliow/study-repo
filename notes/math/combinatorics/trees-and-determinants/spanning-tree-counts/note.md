---
title: "Counting Spanning Trees by Eigenvalues"
sources: [mit18212-26, mit18212-27]
requires: [math/combinatorics/trees-and-determinants/matrix-tree-theorem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 26-27, in our own wording; proofs written out in steps. The reciprocity theorem of Bedrosian (Problem Set 3) is not covered. -->

::: {#prp-tree-eigenvalues .proposition name="Spanning trees from Laplacian eigenvalues"}

Let $G$ be a connected graph on $n$ vertices with Laplacian eigenvalues $0=\mu_0<\mu_1\le\dots\le\mu_{n-1}$. Then $\tau(G)=\dfrac1n\mu_1\mu_2\cdots\mu_{n-1}$.

:::

::: {.proof}

1. The characteristic polynomial of $L$ is $\det(xI-L)=x\prod_{i\ge1}(x-\mu_i)$; the coefficient of $x$ is $(-1)^{n-1}\prod_{i\ge1}\mu_i$.

2. That coefficient is also $(-1)^{n-1}$ times the sum of the $n$ principal $(n-1)\times(n-1)$ minors of $L$, i.e. of the $L_{(i)}$.

3. By @cor-matrix-tree-undirected each minor equals $\tau(G)$. Hence $\prod\mu_i=n\,\tau(G)$. $\blacksquare$

:::

::: {#thm-complete-bipartite .theorem name="Spanning trees of complete bipartite graphs"}

$\tau(K_{m,n})=m^{\,n-1}n^{\,m-1}$.

:::

::: {.proof}

1. Order the vertices as the $m$ vertices of side $A$ (each of degree $n$) and the $n$ vertices of side $B$ (each of degree $m$).

2. A vector supported on $A$ with coordinate sum $0$ is an eigenvector with eigenvalue $n$ ($m-1$ independent ones); similarly eigenvalue $m$ occurs $n-1$ times for vectors on $B$ with sum $0$.

3. On the $2$-dimensional space of vectors constant on $A$ and on $B$, $L$ acts as $\begin{pmatrix}n&-n\\-m&m\end{pmatrix}$ with eigenvalues $0$ and $m+n$.

4. By @prp-tree-eigenvalues, $\tau=\frac1{m+n}(m+n)\,n^{m-1}m^{n-1}$. $\blacksquare$

:::

::: {#def-cartesian-product-graph .definition name="Product of graphs"}

The *product* $G\times H$ has vertex set $V(G)\times V(H)$ with $(g,h)\sim(g',h)$ if $g\sim g'$ and $(g,h)\sim(g,h')$ if $h\sim h'$. Its Laplacian is $L_G\otimes I+I\otimes L_H$, so its Laplacian eigenvalues are $\lambda_i+\mu_j$ for eigenvalues $\lambda_i$ of $G$ and $\mu_j$ of $H$.

:::

::: {#thm-hypercube-trees .theorem name="Spanning trees of the hypercube"}

The $d$-dimensional cube graph $H_d=K_2\times\dots\times K_2$ has $\tau(H_d)=\dfrac1{2^d}\prod_{k=1}^{d}(2k)^{\binom dk}$.

:::

::: {.proof}

$K_2$ has Laplacian eigenvalues $0,2$. By @def-cartesian-product-graph the eigenvalues of $H_d$ are the sums of $d$ numbers from $\{0,2\}$: $2k$ occurs $\binom dk$ times. Apply @prp-tree-eigenvalues with $n=2^d$. $\blacksquare$

:::

::: {#fig-spanning-tree-counts-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[dot] (q0) at (0,0) {};
\node[dot] (q1) at (1.6,0) {};
\node[dot] (q2) at (0,1.6) {};
\node[dot] (q3) at (1.6,1.6) {};
\node[dot] (q4) at (0.7,0.7) {};
\node[dot] (q5) at (2.3,0.7) {};
\node[dot] (q6) at (0.7,2.3) {};
\node[dot] (q7) at (2.3,2.3) {};
\draw[emph] (q0) -- (q1);
\draw[emph] (q0) -- (q2);
\draw[faint] (q0) -- (q4);
\draw[emph] (q1) -- (q3);
\draw[faint] (q1) -- (q5);
\draw[emph] (q2) -- (q3);
\draw[faint] (q2) -- (q6);
\draw[faint] (q3) -- (q7);
\draw[faint] (q4) -- (q5);
\draw[faint] (q4) -- (q6);
\draw[faint] (q5) -- (q7);
\draw[faint] (q6) -- (q7);
\end{tikzpicture}
\end{center}
```

The cube graph $H_3$ has $8$ vertices, Laplacian eigenvalues $0,2,2,2,4,4,4,6$ and $\tau(H_3)=\frac18\cdot2^3\cdot4^3\cdot6=384$ spanning trees.

:::

::: {#exm-hypercube-trees .example name="Small cubes"}

$\tau(H_2)=\frac14\cdot2^2\cdot4=4$ (the $4$-cycle), $\tau(H_3)=\frac18\cdot2^3\cdot4^3\cdot6=384$, $\tau(H_4)=42467328$.

:::
