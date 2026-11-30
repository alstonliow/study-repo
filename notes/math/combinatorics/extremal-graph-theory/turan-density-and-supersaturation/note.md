---
title: "Turán Density and Supersaturation"
sources: [mit18225-1.3]
requires: [math/combinatorics/extremal-graph-theory/turan-theorem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 1.3, in our own wording; proofs written out in steps. The density versions of Ramsey and Szemerédi at the end of that section are problem-set material (not added here). -->

::: {#def-edge-density .definition name="Edge density"}

In this note the *edge density* of an $n$-vertex graph $G$ is $e(G)/\binom n2$. (A clique has density $1$.)

:::

::: {#prp-turan-monotone .proposition name="Monotonicity of extremal numbers"}

For every graph $H$ and $n\ge1$,
$$
\frac{\operatorname{ex}(n+1,H)}{\binom{n+1}{2}}\le\frac{\operatorname{ex}(n,H)}{\binom n2}\qquad(n\ge2).
$$

:::

::: {.proof}

1. Let $G$ be an $H$-free graph on $n+1$ vertices. For every $n$-element set $S\subseteq V(G)$ the graph $G[S]$ is $H$-free, so $e(G[S])\le\operatorname{ex}(n,H)$.

2. Let $S$ be a uniformly random $n$-subset of $V(G)$. Each of the $\binom{n+1}2$ pairs of vertices lies in $S$ with the same probability, so by linearity of expectation $\mathbb E\,e(G[S])\big/\binom n2=e(G)\big/\binom{n+1}{2}$.

3. Therefore $e(G)/\binom{n+1}2\le\operatorname{ex}(n,H)/\binom n2$. Take $G$ extremal. $\blacksquare$

:::

::: {#def-turan-density .definition name="Turán density"}

The *Turán density* of $H$ is
$$
\pi(H)=\lim_{n\to\infty}\frac{\operatorname{ex}(n,H)}{\binom n2}.
$$
By @prp-turan-monotone the sequence is non-increasing and lies in $[0,1]$, so the limit exists. Equivalently, $\pi(H)$ is the smallest number such that for every $\varepsilon>0$ and all large $n$, every $n$-vertex graph with at least $(\pi(H)+\varepsilon)\binom n2$ edges contains $H$.

:::

::: {#exm-turan-density-cliques .example name="Densities of cliques"}

By @thm-turan, $\pi(K_{r+1})=1-1/r$. The Erdős–Stone–Simonovits theorem (@thm-erdos-stone-simonovits) extends this to every graph: $\pi(H)=1-1/(\chi(H)-1)$. In particular $\pi(H)=0$ for every bipartite $H$ (@cor-bipartite-turan-density), and the Petersen graph (chromatic number $3$) has the same density $1/2$ as a triangle.

:::

::: {#fig-turan-density-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.1cm,y=3cm]
  \draw[->] (0,0) -- (6.4,0) node[right,lab]{$n$};
  \draw[->] (0,0) -- (0,1.1) node[above,lab]{$\operatorname{ex}(n,H)/\binom n2$};
  \draw[faint] (0,0.5) -- (6.2,0.5);
  \node[lab,anchor=east] at (0,0.5) {$\pi(H)$};
  \foreach \x/\y in {1/1,2/0.82,3/0.68,4/0.6,5/0.55,6/0.52} { \node[dot] at (\x,\y) {}; }
  \draw[emph] (1,1) -- (2,0.82) -- (3,0.68) -- (4,0.6) -- (5,0.55) -- (6,0.52);
\end{tikzpicture}
\end{center}
```

A non-increasing sequence bounded below converges; the limit is the Turán density (schematic, for a non-bipartite $H$ with $\pi(H)=1/2$)

:::

::: {#thm-supersaturation .theorem name="Supersaturation"}

For every graph $H$ and $\varepsilon>0$ there are $\delta>0$ and $n_0$ such that every graph on $n\ge n_0$ vertices with at least $(\pi(H)+\varepsilon)\binom n2$ edges contains at least $\delta n^{v(H)}$ copies of $H$.

Equivalently: an $n$-vertex graph with $o(n^{v(H)})$ copies of $H$ has edge density at most $\pi(H)+o(1)$.

:::

::: {.proof}

1. By the definition of $\pi(H)$ there is $n_0\ge v(H)$ such that every $n_0$-vertex graph with at least $(\pi(H)+\varepsilon/2)\binom{n_0}{2}$ edges contains $H$.

2. Let $G$ have $n\ge n_0$ vertices and at least $(\pi(H)+\varepsilon)\binom n2$ edges. Choose an $n_0$-subset $S$ of $V(G)$ uniformly at random and let $X=e(G[S])/\binom{n_0}2$. By symmetry $\mathbb EX=e(G)/\binom n2\ge\pi(H)+\varepsilon$.

3. Let $p=\Pr[X\ge\pi(H)+\varepsilon/2]$. As $X\le1$ we have $\pi(H)+\varepsilon\le\mathbb EX\le p+(1-p)(\pi(H)+\varepsilon/2)$, so $p\bigl(1-\pi(H)-\varepsilon/2\bigr)\ge\varepsilon/2$ and hence $p\ge\varepsilon/2$.

4. So at least $(\varepsilon/2)\binom n{n_0}$ sets $S$ have $H\subseteq G[S]$. A fixed copy of $H$ lies in $\binom{n-v(H)}{n_0-v(H)}$ sets $S$. Hence the number of copies of $H$ is at least
$$
\frac{(\varepsilon/2)\binom n{n_0}}{\binom{n-v(H)}{n_0-v(H)}}=\frac\varepsilon2\cdot\frac{\binom n{v(H)}}{\binom{n_0}{v(H)}}=\Omega_{H,\varepsilon}\bigl(n^{v(H)}\bigr).\ \blacksquare
$$

:::

::: {#rmk-turan-density-1 .remark name="Hypergraphs"}

The same definitions work for $r$-uniform hypergraphs $H$: $\operatorname{ex}(n,H)/\binom nr$ is non-increasing in $n$, giving a hypergraph Turán density $\pi(H)$, and supersaturation holds as above. The exact value is known for very few hypergraphs; determining it for the complete $3$-uniform hypergraph on four vertices (the tetrahedron) is a famous open problem.

:::
