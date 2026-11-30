---
title: "The Lagrangian Method and Clique Densities"
sources: [mit18225-5.4]
requires: [math/combinatorics/graph-limits-and-inequalities/edge-triangle-density, math/combinatorics/extremal-graph-theory/turan-theorem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 5.4, in our own wording; proofs written out in steps. Exercises of the section are not included. -->

::: {#thm-turan-lagrangian .theorem name="Turán's theorem by Motzkin–Straus"}

An $n$-vertex $K_{r+1}$-free graph has at most $(1-\frac1r)\frac{n^2}{2}$ edges.

:::

::: {.proof}

1. For a graph $G$ on $[n]$ let $f(x)=\sum_{ij\in E(G)}x_ix_j$. We show $\max f\le\frac12(1-\frac1r)$ over $x\ge0$, $\sum x_i=1$; evaluating at $x_i=\frac1n$ gives the theorem.

2. The maximum is attained by compactness. Among maximisers take $x$ with the smallest support.

3. Suppose $x_i,x_j>0$ and $ij\notin E$. Replace $(x_i,x_j)$ by $(x_i+s,x_j-s)$. Since $x_ix_j$ is not a term of $f$, $f$ is linear in $s$; as $x$ is a maximum it is constant, so we may move to $(x_i+x_j,0)$ without changing $f$ and shrink the support. This contradicts minimality, so the support of $x$ is a clique $\{1,\dots,k\}$ with $k\le r$.

4. By Cauchy–Schwarz, $f(x)=\sum_{i<j\le k}x_ix_j=\frac12\bigl(1-\sum x_i^2\bigr)\le\frac12\bigl(1-\frac1k\bigr)\le\frac12\bigl(1-\frac1r\bigr)$. $\blacksquare$

:::

::: {#rmk-hypergraph-lagrangian .remark name="Lagrangians"}

The *Lagrangian* of a hypergraph $H$ on $[n]$ is $\lambda(H)=\max\sum_{e\in E(H)}\prod_{i\in e}x_i$ over the simplex. The proof shows $\lambda(G)=\frac12(1-1/\omega(G))$ for a graph, attained on the largest clique. Lagrangians are a standard tool for hypergraph Turán problems. Equivalently the proof maximises edge density over vertex-weighted $K_{r+1}$-free graphs by shifting weight between nonadjacent vertices, a continuous version of Zykov symmetrization.

:::

::: {#lem-symmetric-extreme .lemma name="Extreme points of symmetric polynomials"}

Let $f$ be a real linear combination of elementary symmetric polynomials in $x_1,\dots,x_n$. Let $x$ minimise $f$ over $x\ge0$, $\sum x_i=1$, with minimum support size among minimisers. Then, up to permutation, $x_1=\dots=x_k=\frac1k$ and $x_{k+1}=\dots=x_n=0$ for some $k$.

:::

::: {.proof}

1. Let $x_1,\dots,x_k>0$ be the support, $k\ge2$. Fixing the other coordinates, $f$ has the form $Ax_1x_2+B(x_1+x_2)+C$ (the coefficients of $x_1,x_2$ agree by symmetry), so with $x_1+x_2$ fixed it is $Ax_1x_2+C'$.

2. If $A\ge0$ we could set one of $x_1,x_2$ to $0$ without increasing $f$, contradicting minimal support. So $A<0$, and $Ax_1x_2$ is uniquely minimised at $x_1=x_2$.

3. Hence $x_1=x_2$, and by the same argument all positive coordinates are equal. $\blacksquare$

:::

::: {#thm-clique-density-linear .theorem name="Linear inequalities between clique densities (Bollobás; Schelp–Thomason)"}

For reals $c_1,\dots,c_\ell$, the inequality $\sum_{r=1}^\ell c_rt(K_r,G)\ge0$ holds for every graph $G$ iff it holds for every complete graph $G=K_n$, i.e. iff $\sum_rc_r\frac{n(n-1)\cdots(n-r+1)}{n^r}\ge0$ for all $n\in\mathbb N$.

:::

::: {.proof}

1. Only "if" needs proof. For $G$ on $[n]$ put $f(x)=\sum_rr!\,c_r\sum_{\{i_1..i_r\}\text{ an }r\text{-clique}}x_{i_1}\cdots x_{i_r}$, so $f(\frac1n,\dots,\frac1n)=\sum_rc_rt(K_r,G)$. It suffices to show $\min f\ge0$.

2. Take a minimiser with smallest support. As in @thm-turan-lagrangian, if two support vertices are nonadjacent, $f$ is linear along the transfer $(x_i+s,x_j-s)$, and so we can reduce the support. Hence the support is a clique of size $k$.

3. On the support $f$ is a linear combination of elementary symmetric polynomials in $x_1,\dots,x_k$, so @lem-symmetric-extreme gives $x_1=\dots=x_k=\frac1k$ and $f(x)=\sum_rc_rt(K_r,K_k)\ge0$ by hypothesis. $\blacksquare$

:::

::: {#cor-clique-density-hull .corollary name="Convex hull of feasible clique densities"}

For $\ell\ge3$ the convex hull of $\{(t(K_2,W),\dots,t(K_\ell,W))\}$ over graphons equals that of the points for $W=K_n$, $n\ge1$. For $\ell=3$ the extreme points are $(1-\frac1n,(1-\frac1n)(1-\frac2n))$, matching the lower boundary of the edge-triangle region.

:::

::: {#rmk-lagrangian-multipartite .remark name="Multipartite extremizers"}

The same argument shows that among $n$-vertex graphs, $\sum_rc_rt(K_r,G)$ is minimised by a complete multipartite graph. For inequalities involving non-clique densities the theorem fails in general.

:::

::: {#fig-lagrangian-method-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {$i$}; \node[small vertex] (b) at (2,0) {$j$};
\draw[dashed,faint] (a)--(b);
\node[tick] at (1,-0.6) {$ij\notin E$};
\draw[->,emph] (0.4,0.6) -- (1.6,0.6) node[midway,above,tick] {move weight $s$};
\node[tick] at (1,1.5) {$f$ is linear in $s$, so push to a vertex};
\end{tikzpicture}
\end{center}
```

Shifting weight between two nonadjacent vertices never decreases (resp. increases) the objective, so the support can always be made a clique.

:::
