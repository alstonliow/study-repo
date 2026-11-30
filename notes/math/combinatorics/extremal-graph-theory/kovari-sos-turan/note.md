---
title: "Forbidding a Complete Bipartite Graph: Kővári–Sós–Turán"
sources: [mit18225-1.4]
requires: [math/combinatorics/extremal-graph-theory/turan-density-and-supersaturation, math/combinatorics/foundations/combinations]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 1.4, in our own wording; proofs written out in steps. The exercises of that section are not added here. -->

::: {#def-zarankiewicz .definition name="Zarankiewicz problem"}

The *Zarankiewicz problem* asks for $\operatorname{ex}(n,K_{s,t})$, the maximum number of edges in an $n$-vertex graph with no complete bipartite subgraph $K_{s,t}$. (Zarankiewicz's original version asks for the maximum number of $1$s in an $m\times n$ matrix with no $s\times t$ all-ones submatrix.)

:::

::: {#thm-kst .theorem name="Kővári–Sós–Turán theorem"}

Let $1\le s\le t$. For all $n\ge1$,
$$
\operatorname{ex}(n,K_{s,t})\le\frac{(t-1)^{1/s}}{2}\,n^{2-1/s}+\frac{s-1}{2}\,n .
$$
In particular $\operatorname{ex}(n,K_{s,t})\le C_{s,t}\,n^{2-1/s}$.

:::

::: {.proof}

1. Let $G$ be an $n$-vertex $K_{s,t}$-free graph with $m$ edges and let $X$ be the number of pairs $(S,v)$ with $S$ an $s$-subset of $V(G)$ and $v$ a common neighbour of $S$ (a copy of $K_{s,1}$). We count $X$ in two ways.

2. *Upper bound.* Every $s$-set has at most $t-1$ common neighbours, since otherwise it would span a $K_{s,t}$. So $X\le(t-1)\binom ns$.

3. *Lower bound.* A vertex $v$ is the common neighbour of exactly $\binom{\deg v}{s}$ sets $S$, so $X=\sum_v\binom{\deg v}s$. Let $f_s(x)=x(x-1)\cdots(x-s+1)/s!$ for $x\ge s-1$ and $f_s(x)=0$ otherwise. Then $f_s$ is convex and $f_s(k)=\binom ks$ for integers $k\ge0$. By Jensen, $X=\sum_vf_s(\deg v)\ge n\,f_s(2m/n)$. (Replacing $f_s$ by $\binom{2m/n}s$ would not be justified.)

4. Put $x=2m/n$ and suppose $x\ge s$. Then $f_s(x)\ge(x-s+1)^s/s!$, and combining steps 2 and 3,
$$
\frac{n}{s!}(x-s+1)^s\le(t-1)\binom ns\le(t-1)\frac{n^s}{s!}.
$$

5. Hence $(x-s+1)^s\le(t-1)n^{s-1}$, so $x\le(t-1)^{1/s}n^{1-1/s}+s-1$, and $m=nx/2$ gives the bound. If $x<s$ then $m<sn/2$ and the bound holds trivially. $\blacksquare$

:::

::: {#cor-bipartite-turan-density .corollary name="Bipartite graphs have Turán density zero"}

For every bipartite graph $H$ there is $c=c(H)>0$ with $\operatorname{ex}(n,H)=O_H(n^{2-c})$. In particular $\pi(H)=0$.

:::

::: {.proof}

1. If the parts of $H$ have sizes $s\le t$, then $H\subseteq K_{s,t}$, so every $H$-free graph is $K_{s,t}$-free.

2. By @thm-kst, $\operatorname{ex}(n,H)\le\operatorname{ex}(n,K_{s,t})=O(n^{2-1/s})$, and $c=1/s$ works. $\blacksquare$

:::

::: {#rmk-kst-tightness .remark name="Tightness of the KST bound"}

It is conjectured that $\operatorname{ex}(n,K_{s,t})=\Theta_{s,t}(n^{2-1/s})$ for all $s\le t$. This is known for $K_{2,t}$ and $K_{3,t}$ (@thm-polarity-graph, @thm-brown-graph) and for all $t>(s-1)!$ (@thm-norm-graph-tightness); the first open case is $K_{4,4}$.

:::

::: {#thm-unit-distance-bound .theorem name="Unit distances in the plane"}

Every set of $n$ points in $\mathbb R^2$ determines $O(n^{3/2})$ pairs at distance exactly $1$.

:::

::: {.proof}

1. Form the graph on the $n$ points, joining two points at distance $1$.

2. Two distinct points $p,q$ have at most two common neighbours: they are the intersection points of the two unit circles centred at $p$ and $q$.

3. So the graph is $K_{2,3}$-free, and by @thm-kst it has $O(n^{3/2})$ edges. $\blacksquare$

:::

::: {#fig-kovari-sos-turan-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \draw[faint] (0,0) circle (1.5);
  \draw[faint] (1.8,0) circle (1.5);
  \node[hl dot] (p) at (0,0) {};
  \node[hl dot] (q) at (1.8,0) {};
  \node[dot] (a) at (0.9,1.2) {};
  \node[dot] (b) at (0.9,-1.2) {};
  \draw (p)--(a)--(q)--(b)--(p);
  \node[lab,left] at (p) {$p$};
  \node[lab,right] at (q) {$q$};
\end{tikzpicture}
\end{center}
```

The unit circles around $p$ and $q$ meet in at most two points, so the unit distance graph has no $K_{2,3}$

:::

::: {#rmk-kst-distances .remark name="Unit and distinct distances"}

Erdős's *unit distance conjecture* says the true maximum number of unit distances is $n^{1+o(1)}$; a grid construction gives $n^{1+c/\log\log n}$ (via number theory not reproved here), while the best upper bound known, $O(n^{4/3})$, follows from the crossing number inequality. For the related *distinct distances problem*, the minimum number of distinct distances among $n$ points in the plane is $\Omega(n/\log n)$ (Guth–Katz, 2015, by the polynomial method; not reproved here), matching a grid up to a factor $\sqrt{\log n}$.

:::
