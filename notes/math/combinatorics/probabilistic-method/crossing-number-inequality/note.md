---
title: "The Crossing Number Inequality"
sources: [mit18226-2]
requires: [math/combinatorics/probabilistic-method/first-moment-method, math/discrete/graph/planarity]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 2, Section 2.6, in our own wording; proofs written out in steps. -->

The *crossing number* $\operatorname{cr}(G)$ is the least number of edge crossings in a drawing of $G$ in the plane; $G$ is planar iff $\operatorname{cr}(G)=0$. How many crossings must a graph with many edges have?

::: {#thm-crossing-number-inequality .theorem name="Crossing number inequality (Ajtai–Chvátal–Newborn–Szemerédi, Leighton)"}

If $G=(V,E)$ is a graph with $|E|\ge4|V|$, then
$$
\operatorname{cr}(G)\ge\frac{|E|^3}{64\,|V|^2}.
$$

:::

::: {.proof}

1. *From zero to one.* A planar graph with at least three vertices has at most $3|V|-6\le3|V|$ edges (@cor-cn-cor-72). So a graph with more than $3|V|$ edges has $\operatorname{cr}>0$.

2. *From one to many.* In an optimal drawing delete one edge per crossing; the result is planar, so $|E|-\operatorname{cr}(G)\le3|V|$, that is
$$
\operatorname{cr}(G)\ge|E|-3|V|.
$$
This is weak: for $|E|=\Theta(|V|^2)$ it gives only $\Omega(|V|^2)$.

3. *Bootstrapping.* Fix an optimal drawing of $G$ and a number $p\in[0,1]$. Keep every vertex independently with probability $p$, and let $G'=(V',E')$ be the induced subgraph with the induced drawing. By step 2 applied to $G'$,
$$
\operatorname{cr}(G')\ge|E'|-3|V'|.
$$

4. Take expectations. Each vertex survives with probability $p$, each edge with $p^2$, and each crossing (involving four distinct endpoints) with $p^4$; the induced drawing of $G'$ has at most this many crossings in expectation, so $E[\operatorname{cr}(G')]\le p^4\operatorname{cr}(G)$. Hence
$$
p^4\operatorname{cr}(G)\ge p^2|E|-3p|V|,\qquad\text{so}\qquad\operatorname{cr}(G)\ge p^{-2}|E|-3p^{-3}|V|.
$$

5. Choose $p=4|V|/|E|$, which lies in $[0,1]$ because $|E|\ge4|V|$. Then $p^{-2}|E|=|E|^3/(16|V|^2)$ and $3p^{-3}|V|=3|E|^3/(64|V|^2)$, so $\operatorname{cr}(G)\ge|E|^3/(64|V|^2)$. $\blacksquare$

:::

::: {#cor-crossing-dense .corollary name="Dense graphs"}

A graph with $|E|\ge c|V|^2$ for a constant $c>0$ has $\operatorname{cr}(G)=\Omega(|V|^4)$.

:::

::: {#rmk-crossing-number-inequality-1 .remark name="Remarks"}

The constant $4$ in the hypothesis can be any number greater than $3$, at the price of a worse constant in the conclusion; planar triangular grids have average degree close to $6$, so the exponent pattern cannot hold below $|E|=3|V|$. The idea of boosting a cheap bound by sampling is the one used for tetrahedron-free $3$-graphs. Sampling edges instead of vertices does not work here, since crossings would not be preserved with the right probability. Exact values for $K_n$ (Hill's conjecture) and $K_{n,n}$ (Zarankiewicz's conjecture) remain open.

:::

::: {#fig-crossing-number-inequality-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {}; \node[small vertex] (b) at (2,0) {};
\node[small vertex] (c) at (2,2) {}; \node[small vertex] (d) at (0,2) {};
\draw[faint] (a)--(b)--(c)--(d)--(a);
\draw[hl] (a)--(c); \draw[hl] (b)--(d);
\end{tikzpicture}
\end{center}
```

A drawing of $K_4$ with one crossing (the two highlighted diagonals). Deleting one edge of the crossing leaves a planar graph, which is the reasoning of step 2.

:::
