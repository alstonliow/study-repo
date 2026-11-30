---
title: "Edge Density versus Triangle Density"
sources: [mit18225-5.1]
requires: [math/combinatorics/graph-limits-and-inequalities/homomorphism-density, math/combinatorics/extremal-graph-theory/mantel-theorem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 5.1, in our own wording; proofs written out in steps. Razborov's theorem and the Kruskal-Katona theorem are quoted, not proved, as in the lectures. -->

::: {#def-edge-triangle-region .definition name="Edge-triangle region"}

The *edge-triangle region* is $\{(t(K_2,W),t(K_3,W)):W\text{ a graphon}\}\subseteq[0,1]^2$. It is closed, by compactness of the graphon space (@thm-graphon-compactness), and is also the closure of the pairs realised by graphs. For fixed $p=t(K_2,W)$, the set of attained triangle densities is an interval, since linearly interpolating between a minimiser and a maximiser moves $t(K_3,\cdot)$ continuously.

:::

::: {#lem-power-sum .lemma name="A power sum inequality"}

If $t\ge1$ and $a_1,\dots,a_n\ge0$ then $a_1^t+\dots+a_n^t\le(a_1+\dots+a_n)^t$.

:::

::: {.proof}

If all $a_i=0$ there is nothing to show. Otherwise with $s=\sum a_i$, $\sum_i(a_i/s)^t\le\sum_ia_i/s=1$ since $a_i/s\le1$ and $t\ge1$. $\blacksquare$

:::

::: {#thm-max-triangle-density .theorem name="Maximum triangle density"}

For every graph $G$ (and every graphon), $t(K_3,G)\le t(K_2,G)^{3/2}$. Equality holds for the clique graphon $W=1_{\{x,y\le a\}}$, where $t(K_2,W)=a^2$ and $t(K_3,W)=a^3$.

:::

::: {.proof}

1. $\hom(K_3,G)=\operatorname{tr}A^3=\sum\lambda_i^3$ and $\hom(K_2,G)=\operatorname{tr}A^2=\sum\lambda_i^2$ for the adjacency eigenvalues $\lambda_i$.

2. $\sum\lambda_i^3\le\sum|\lambda_i|^3\le(\sum\lambda_i^2)^{3/2}$ by @lem-power-sum with $a_i=\lambda_i^2$ and $t=3/2$.

3. Divide by $v(G)^3$. $\blacksquare$

:::

::: {#thm-max-clique-density .theorem name="Maximum clique density"}

For every graphon $W$ and $k\ge3$, $t(K_k,W)\le t(K_2,W)^{k/2}$.

:::

::: {.proof}

Write $k=3a+2b$ with $a,b\ge0$ integers. A disjoint union of $a$ triangles and $b$ edges is a subgraph of $K_k$ (on the same $k$ vertices), so $t(K_k,W)\le t(K_3,W)^at(K_2,W)^b\le t(K_2,W)^{3a/2+b}=t(K_2,W)^{k/2}$. $\blacksquare$

:::

::: {#rmk-kruskal-katona .remark name="Kruskal–Katona"}

The exact nonasymptotic version is the Kruskal–Katona theorem: among $n$-vertex graphs with $m$ edges the maximum number of $k$-cliques is attained by adding edges in colexicographic order $12,13,23,14,24,34,\dots$, and the analogue holds for $r$-uniform hypergraphs. It is proved by compression (shifting).

:::

::: {#thm-razborov-min-triangle .theorem name="Minimum triangle density (Razborov), quoted"}

Let $0\le p\le1$ and $k=\lceil1/(1-p)\rceil$. Among graphons with $t(K_2,W)=p$ the minimum of $t(K_3,W)$ is attained by the step graphon of a $k$-clique with vertex weights $a_1=\dots=a_{k-1}\ge a_k$ summing to $1$, chosen to give edge density $p$. The same minimiser works for $K_r$ (Nikiforov for $K_4$, Reiher for all $r$).

:::

::: {#rmk-razborov-details .remark name="The lower boundary"}

For $K_k$ with equal weights, $(t(K_2,K_k),t(K_3,K_k))=(1-\frac1k,(1-\frac1k)(1-\frac2k))$; these points lie on the lower boundary, which consists of concave arcs (scallops) between them. For $p\le\frac12$ the minimum is $0$ (complete bipartite graphs). The minimiser is unique only when $p=1-1/k$: for $1-\frac1{k-1}<p<1-\frac1k$ one may replace the graphon on $I_{k-1}\cup I_k$ by any triangle-free graphon of the same edge density without changing either density. The proof (flag algebras) is long; see Lovász's book §16.3.2.

:::

::: {#fig-edge-triangle-density-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=4]
\draw[->] (0,0)--(1.08,0) node[right,tick] {$t(K_2)$};
\draw[->] (0,0)--(0,1.08) node[above,tick] {$t(K_3)$};
\draw[emph,domain=0:1,samples=40] plot (\x,{\x^1.5});
\draw[hl,domain=0.5:1,samples=30] plot (\x,{\x*(2*\x-1)});
\draw[faint] (0,0)--(0.5,0);
\foreach \x/\y in {0.5/0,0.6667/0.2222,0.75/0.375,0.8/0.48,1/1}{\node[dot] at (\x,\y) {};}
\node[tick] at (0.5,-0.07) {$\frac12$};
\node[tick,right] at (0.2,0.5) {$y=x^{3/2}$};
\node[tick,right] at (0.73,0.18) {$y=x(2x-1)$};
\end{tikzpicture}
\end{center}
```

The edge-triangle region lies between the curve $y=x^{3/2}$ (cliques) and the scalloped lower boundary through the points $K_2,K_3,K_4,\dots$; Goodman's bound (next note) is the parabola through those points.

:::
