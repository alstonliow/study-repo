---
title: "The Relative Szemerédi Theorem and the Linear Forms Condition"
sources: [mit18225-9.2]
requires: [math/combinatorics/additive-structure/green-tao-theorem, math/combinatorics/graph-limits-and-inequalities/homomorphism-density]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 9.2, in our own wording. The general k-linear forms condition is stated only in outline (the 3-term and 4-term cases are written out); the random-set threshold theorem is quoted. -->

::: {#def-gs-graph .definition name="The graph $G_S$"}

For $S\subseteq\mathbb Z/N\mathbb Z$ let $G_S$ be the tripartite graph on $X,Y,Z$ (each a copy of $\mathbb Z/N\mathbb Z$) with $xy$ an edge iff $2x+y\in S$, $xz$ iff $x-z\in S$, and $yz$ iff $-y-2z\in S$. The three sums $2x+y$, $x-z$, $-y-2z$ form a $3$-AP with common difference $-x-y-z$, so triangles of $G_S$ correspond ($N$-to-$1$) to $3$-APs in $S$. For tripartite graphs $F,G$ with labelled parts, $t(F,G)$ is the probability that a random part-preserving map $V(F)\to V(G)$ is a homomorphism.

:::

::: {#def-three-linear-forms .definition name="$3$-linear forms condition"}

$S\subseteq\mathbb Z/N\mathbb Z$ with $|S|=pN$ satisfies the *$3$-linear forms condition with tolerance $\varepsilon$* if $(1-\varepsilon)p^{e(F)}\le t(F,G_S)\le(1+\varepsilon)p^{e(F)}$ for every $F\subseteq K_{2,2,2}$ (the labelled tripartite $2$-blow-up of a triangle). Explicitly: for independent uniform $x_0,x_1,y_0,y_1,z_0,z_1$, the probability that the $12$ forms $-y_i-2z_j$, $x_i-z_j$, $2x_i+y_j$ ($i,j\in\{0,1\}$) all lie in $S$ is in $(1\pm\varepsilon)p^{12}$, and likewise after erasing any subset of the forms (with $12$ replaced by the number of forms left). It is a "second moment" condition for triangles, like the $C_4$-count condition of the Chung–Graham–Wilson theorem ($C_4=K_{2,2}$ is the $2$-blow-up of an edge).

:::

::: {#thm-relative-roth .theorem name="Relative Roth theorem"}

For every $\delta>0$ there are $\varepsilon>0$ and $N_0$ such that for all odd $N\ge N_0$, if $S\subseteq\mathbb Z/N\mathbb Z$ satisfies the $3$-linear forms condition with tolerance $\varepsilon$, then every $3$-AP-free subset of $S$ has size less than $\delta|S|$. (Proved in the note on the relative Roth theorem.)

:::

::: {#def-k-linear-forms .definition name="$k$-linear forms condition"}

For $k$-APs one uses a $(k-1)$-uniform hypergraph, as in the deduction of Szemerédi's theorem from hypergraph removal. For $1\le r\le k$ let $L_r(x_1,\dots,x_k)=\sum_{i=1}^k(k-r-i+1)x_i$; the $k$ values $L_1,\dots,L_k$ form a $k$-AP with common difference $-(x_1+\dots+x_k)$ (for $k=3$ these are $2x+y$, $x-z$, $-y-2z$). $S$ satisfies the *$k$-linear forms condition with tolerance $\varepsilon$* if for every $R\subseteq[k]\times\{0,1\}^k$, with independent uniform variables $x_{i,j}\in\mathbb Z/N\mathbb Z$ ($i\in[k]$, $j\in\{0,1\}$), the probability that $L_r(x_{1,j_1},\dots,x_{k,j_k})\in S$ for all $(r,j_1,\dots,j_k)\in R$ lies in $(1\pm\varepsilon)p^{|R|}$.

:::

::: {#thm-relative-szemeredi .theorem name="Relative Szemerédi theorem"}

For every $k\ge3$ and $\delta>0$ there are $\varepsilon>0$ and $N_0$ such that for all $N\ge N_0$ coprime to $(k-1)!$, if $S\subseteq\mathbb Z/N\mathbb Z$ satisfies the $k$-linear forms condition with tolerance $\varepsilon$, then every $k$-AP-free subset of $S$ has size less than $\delta|S|$.

:::

::: {#rmk-relative-szemeredi-history .remark name="History"}

The formulation is due to Conlon–Fox–Zhao (2015). The original argument of Green–Tao also needed a "correlation condition", no longer necessary.

:::

::: {#thm-szemeredi-random-set .theorem name="Szemerédi's theorem in a random set (Conlon–Gowers; Schacht)"}

For every $k\ge3$ and $\delta>0$ there is $C$ such that if $p>CN^{-1/(k-1)}$, then with probability $\to1$ a random $S\subseteq[N]$ (each element kept independently with probability $p$) has every $k$-AP-free subset of size at most $\delta|S|$. The threshold is optimal up to $C$: for $p<cN^{-1/(k-1)}$ the expected number of $k$-APs in $S$ is $O(p^kN^2)<\frac12pN$, so deleting one element per progression leaves a $k$-AP-free set containing half of $S$. A second moment argument shows a random $S$ satisfies the linear forms condition only for $p>CN^{-c}$, a lossy range; the containers method gives another proof.

:::

::: {#fig-relative-szemeredi-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (x) at (0,1.6) {$x$}; \node[small vertex] (y) at (-1.3,0) {$y$}; \node[small vertex] (z) at (1.3,0) {$z$};
\draw (x)--(y) node[midway,left,tick] {$2x+y$}; \draw (x)--(z) node[midway,right,tick] {$x-z$}; \draw (y)--(z) node[midway,below,tick] {$-y-2z$};
\node[tick] at (0,-0.9) {triangle $\Leftrightarrow$ $3$-AP in $S$ with difference $-x-y-z$};
\end{tikzpicture}
\end{center}
```

The tripartite graph $G_S$: an edge is present when the corresponding linear form lies in $S$.

:::
