---
title: "Forbidding a General Subgraph: Erdős–Stone–Simonovits"
sources: [mit18225-1.5]
requires: [math/combinatorics/extremal-graph-theory/hypergraph-kst, math/discrete/graph/colouring]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 1.5, in our own wording; proofs written out in steps. A second proof via the regularity lemma appears in the graph-regularity branch. -->

::: {#def-blow-up .definition name="Blow-up"}

For a graph $H$ and $s\ge1$, the *$s$-blow-up* $H[s]$ replaces every vertex of $H$ by $s$ copies of itself and every edge by all $s^2$ edges between the corresponding groups. Thus $K_r[s]=K^{(2)}_{s,\dots,s}$ is the complete $r$-partite graph with parts of size $s$.

:::

::: {#thm-erdos-stone-simonovits .theorem name="Erdős–Stone–Simonovits theorem"}

For every graph $H$ with $\chi(H)\ge2$,
$$
\operatorname{ex}(n,H)=\Bigl(1-\frac1{\chi(H)-1}+o(1)\Bigr)\frac{n^2}{2},\qquad\text{that is}\qquad\pi(H)=1-\frac1{\chi(H)-1}.
$$

:::

::: {#thm-erdos-stone .theorem name="Erdős–Stone theorem"}

For $r\ge2$ and $s\ge1$, $\pi(K_r[s])=\pi(K_r)=1-\frac1{r-1}$.

:::

::: {.proof}

1. The lower bound: $K_r[s]$ has chromatic number $r$, so it is not a subgraph of the $(r-1)$-partite Turán graph $T_{n,r-1}$. Hence $\operatorname{ex}(n,K_r[s])\ge e(T_{n,r-1})=\bigl(1-\frac1{r-1}-o(1)\bigr)\frac{n^2}{2}$.

2. For the upper bound let $G$ be $K_r[s]$-free. Let $G^{(r)}$ be the $r$-graph on $V(G)$ whose edges are the $r$-cliques of $G$.

3. If $G^{(r)}$ contained a $K^{(r)}_{s,\dots,s}$ with parts $V_1,\dots,V_r$, then for any two vertices in different parts there is an $r$-clique containing both, so they are adjacent in $G$; hence the parts would span a $K_r[s]$ in $G$. So $G^{(r)}$ is $K^{(r)}_{s,\dots,s}$-free.

4. By @thm-hypergraph-kst, $G^{(r)}$ has $o(n^r)$ edges, i.e. $G$ has $o(n^r)$ copies of $K_r$.

5. By supersaturation (@thm-supersaturation) the edge density of $G$ is at most $\pi(K_r)+o(1)=1-\frac1{r-1}+o(1)$. $\blacksquare$

:::

::: {.proof}

*Proof of @thm-erdos-stone-simonovits.*

1. Let $r=\chi(H)$. The Turán graph $T_{n,r-1}$ is $(r-1)$-partite and therefore $H$-free, giving $\pi(H)\ge1-\frac1{r-1}$.

2. Conversely, colour $H$ with $r$ colours; then $H\subseteq K_r[s]$ for $s=v(H)$. So $\pi(H)\le\pi(K_r[s])=1-\frac1{r-1}$ by @thm-erdos-stone. $\blacksquare$

:::

::: {#exm-ess-petersen .example name="The Petersen graph"}

The Petersen graph has chromatic number $3$, so $\operatorname{ex}(n,\text{Petersen})=(1/4+o(1))n^2$, the same asymptotic value as for a triangle, although the graph looks much more complicated.

:::

::: {#fig-erdos-stone-simonovits-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[dotgraph]
  \foreach \i in {1,2} { \foreach \j in {1,2,3} { \node (a\i\j) at ({(\i-1)*2.4},{1.0-(\j-1)*0.8}) {}; } }
  \foreach \i in {1,2,3} { \foreach \j in {1,2,3} { \draw[faint] (a1\i)--(a2\j); } }
  \draw[regionA] (-0.4,-1.1) rectangle (0.4,1.4);
  \draw[regionB] (2.0,-1.1) rectangle (2.8,1.4);
\end{tikzpicture}
\end{center}
```

The blow-up $K_2[3]=K_{3,3}$: a graph $H$ with $\chi(H)=r$ sits inside $K_r[v(H)]$, which is found above edge density $1-\frac1{r-1}$

:::
