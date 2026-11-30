---
title: "Forbidding a Triangle: Mantel's Theorem"
sources: [mit18225-1.1]
requires: [math/discrete/graph/bipartite-graphs, math/discrete/graph/degree]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 1.1, in our own wording; proofs written out in steps. The exercises of that section are not added here. -->

::: {#def-extremal-number .definition name="Extremal number"}

For a graph $H$ the *extremal number* (Turán number) $\operatorname{ex}(n,H)$ is the maximum number of edges in an $n$-vertex graph that contains no subgraph isomorphic to $H$ (an *$H$-free* graph).

:::

::: {#thm-mantel .theorem name="Mantel's theorem"}

Every $n$-vertex triangle-free graph has at most $\lfloor n^2/4\rfloor$ edges, that is, $\operatorname{ex}(n,K_3)=\lfloor n^2/4\rfloor$. Equality holds only for the complete bipartite graph $K_{\lfloor n/2\rfloor,\lceil n/2\rceil}$.

:::

::: {.proof}

1. The graph $K_{\lfloor n/2\rfloor,\lceil n/2\rceil}$ is triangle-free (bipartite) and has $\lfloor n/2\rfloor\lceil n/2\rceil=\lfloor n^2/4\rfloor$ edges (check $n$ even and odd separately).

2. Let $G=(V,E)$ be triangle-free and let $v$ be a vertex of maximum degree. Its neighbourhood $A=N(v)$ is an independent set, since two adjacent neighbours would form a triangle with $v$. Put $B=V\setminus A$.

3. Every vertex has degree at most $\deg v=|A|$. Every edge has an endpoint in $B$, because $A$ is independent. Therefore
$$
|E|\le\sum_{x\in B}\deg x\le|B|\,|A|\le\Bigl(\frac{|A|+|B|}{2}\Bigr)^2=\frac{n^2}{4}.
$$
As $|E|$ is an integer, $|E|\le\lfloor n^2/4\rfloor$.

4. If $|E|=\lfloor n^2/4\rfloor$, all inequalities in step 3 are equalities: $B$ is independent (else $\sum_{x\in B}\deg x$ counts an edge twice and exceeds $|E|$), every vertex of $B$ is joined to all of $A$, and $|A|,|B|$ differ by at most one. So $G=K_{|A|,|B|}$. $\blacksquare$

:::

::: {#fig-mantel-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \draw[regionA] (-1.2,-1.3) rectangle (1.2,1.3);
  \draw[regionB] (3,-1.3) rectangle (5.4,1.3);
  \node[lab] at (0,-1.7) {$A=N(v)$, independent};
  \node[lab] at (4.2,-1.7) {$B=V\setminus A$};
  \node[small vertex] (v) at (4.2,0.6) {$v$};
  \foreach \y [count=\k] in {0.7,0,-0.7} { \node[dot] (a\k) at (0,\y) {}; \draw (v)--(a\k); }
\end{tikzpicture}
\end{center}
```

The neighbourhood of a vertex of maximum degree in a triangle-free graph is independent

:::

::: {#prp-mantel-cauchy-schwarz .proposition name="Second proof of Mantel's theorem"}

Every triangle-free graph with $n$ vertices and $m$ edges satisfies $m\le n^2/4$.

:::

::: {.proof}

1. For an edge $xy$ the vertices $x,y$ have no common neighbour, so $N(x)\cap N(y)=\varnothing$ and $\deg x+\deg y\le n$. Summing over all $m$ edges,
$$
\sum_{xy\in E}(\deg x+\deg y)\le mn.
$$

2. Each vertex $x$ appears in $\deg x$ terms of this sum, so the left side equals $\sum_{x}(\deg x)^2$.

3. By the Cauchy–Schwarz inequality, $\sum_x(\deg x)^2\ge\frac1n\bigl(\sum_x\deg x\bigr)^2=\frac{(2m)^2}{n}$.

4. Combining, $4m^2/n\le mn$, so $m\le n^2/4$. $\blacksquare$

:::

::: {#rmk-mantel-theorem-1 .remark name="Two techniques"}

The first proof (a vertex of maximum degree and its independent neighbourhood) extends to cliques in @thm-turan. The second (a local condition on each edge, summed with Cauchy–Schwarz) generalises to counting triangles, as in supersaturation (@thm-supersaturation).

:::
