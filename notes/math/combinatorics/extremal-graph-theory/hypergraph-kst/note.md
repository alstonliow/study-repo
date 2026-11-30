---
title: "Hypergraph Kővári–Sós–Turán"
sources: [mit18225-1.5]
requires: [math/combinatorics/extremal-graph-theory/kovari-sos-turan]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 1.5, in our own wording; the induction is written for all uniformities at once. -->

::: {#def-r-graph .definition name="$r$-graphs and complete $r$-partite $r$-graphs"}

An *$r$-uniform hypergraph* ($r$-graph) is a vertex set together with a set of $r$-element subsets (edges). The *complete $r$-partite $r$-graph* $K^{(r)}_{s_1,\dots,s_r}$ has disjoint parts $V_1,\dots,V_r$ with $|V_i|=s_i$ and every $r$-tuple in $V_1\times\dots\times V_r$ is an edge. Write $K^{(r)}_{s,\dots,s}$ for equal part sizes $s$. For $r=2$ this is $K_{s,s}$. The extremal number $\operatorname{ex}(n,H)$ is defined as for graphs.

:::

::: {#thm-hypergraph-kst .theorem name="Hypergraph KST theorem"}

For all $r\ge1$ and $s\ge1$ there is $C=C(r,s)$ such that
$$
\operatorname{ex}\bigl(n,K^{(r)}_{s,\dots,s}\bigr)\le C\,n^{\,r-s^{-(r-1)}}.
$$
In particular $\operatorname{ex}(n,K^{(r)}_{s,\dots,s})=o(n^r)$.

:::

::: {.proof}

1. Put $\epsilon_r=s^{-(r-1)}$. We induct on $r$. For $r=1$, an $1$-graph is a set of vertices and it is $K^{(1)}_s$-free when it has fewer than $s$ edges, so $\operatorname{ex}(n,K^{(1)}_s)=s-1\le s\,n^{0}$.

2. Let $r\ge2$ and let $G$ be a $K^{(r)}_{s,\dots,s}$-free $r$-graph on $n$ vertices with $m$ edges. Call $K^{(r)}_{s,1,\dots,1}$ the hypergraph with an $s$-set $S$ and $r-1$ singleton parts. Let $X$ be the number of pairs $(S,T)$ where $S$ is an $s$-set, $T$ is an $(r-1)$-set disjoint from $S$, and $T\cup\{x\}\in E(G)$ for all $x\in S$.

3. *Upper bound.* Fix $S$ and let $\mathcal T(S)$ be the set of $T$ that work. If $\mathcal T(S)$ contained a copy of $K^{(r-1)}_{s,\dots,s}$, then together with $S$ it would give a $K^{(r)}_{s,\dots,s}$ in $G$. So $\mathcal T(S)$ is $K^{(r-1)}_{s,\dots,s}$-free and, by induction, $|\mathcal T(S)|\le C'n^{\,r-1-\epsilon_{r-1}}$. Hence $X\le\binom ns C'n^{\,r-1-\epsilon_{r-1}}\lesssim n^{\,s+r-1-\epsilon_{r-1}}$.

4. *Lower bound.* Let $d_T$ be the number of $x$ with $T\cup\{x\}\in E(G)$. Then $X=\sum_T\binom{d_T}s$ over the $N=\binom n{r-1}$ sets $T$, and $\sum_Td_T=rm$. With $f_s$ as in @thm-kst and $x=rm/N$, Jensen gives $X\ge N f_s(x)$, and if $x\ge s$ then $X\ge N(x-s+1)^s/s!$.

5. Compare with step 3: $N(x-s+1)^s\le C'n^{\,s+r-1-\epsilon_{r-1}}$. Since $N\ge c_rn^{r-1}$, this gives $(x-s+1)^s\le C''n^{\,s-\epsilon_{r-1}}$, so $x\le C'''n^{\,1-\epsilon_{r-1}/s}+s-1$. As $\epsilon_{r-1}/s=\epsilon_r$ and $m=xN/r\le xn^{r-1}/r$, we get $m=O(n^{\,r-\epsilon_r})$. (If $x<s$ then $m<sn^{r-1}$, which is smaller.) $\blacksquare$

:::

::: {#fig-hypergraph-kst-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \node[dot] (t1) at (0,0.5) {}; \node[dot] (t2) at (0,-0.5) {};
  \foreach \y [count=\k] in {1.2,0.4,-0.4,-1.2} { \node[dot] (x\k) at (2.5,\y) {}; }
  \foreach \k in {1,2,3,4} { \draw[faint] (t1)--(x\k); \draw[faint] (t2)--(x\k); }
  \draw[regionA] (2.2,-1.5) rectangle (2.8,1.5);
  \node[lab] at (2.5,-1.9) {$S$};
  \node[lab] at (0,-1.1) {$T$};
\end{tikzpicture}
\end{center}
```

A copy of $K^{(3)}_{s,1,1}$: the pair $T=\{t_1,t_2\}$ together with each vertex of $S$ forms an edge (here $s=4$)

:::
