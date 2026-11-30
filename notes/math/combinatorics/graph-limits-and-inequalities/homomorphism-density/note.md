---
title: "Homomorphism Density and Left Convergence"
sources: [mit18225-4.3]
requires: [math/combinatorics/graph-limits-and-inequalities/cut-distance]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 4.3, in our own wording. The equivalence theorem is stated here and proved in the note on equivalence of convergence. -->

::: {#def-hom-density .definition name="Homomorphism density"}

A *homomorphism* $F\to G$ is a map $\phi:V(F)\to V(G)$ with $\phi(u)\phi(v)\in E(G)$ for all $uv\in E(F)$. Write $\hom(F,G)$ for their number and
$$
t(F,G)=\frac{\hom(F,G)}{v(G)^{v(F)}}
$$
for the *$F$-density*, the probability that a uniformly random map $V(F)\to V(G)$ is a homomorphism. For example $\hom(K_1,G)=v(G)$, $\hom(K_2,G)=2e(G)$, $\hom(K_3,G)=6\cdot\#\text{triangles}$, and $\hom(G,K_3)$ is the number of proper $3$-colourings of $G$.

:::

::: {#prp-injective-density .proposition name="Subgraph versus homomorphism density"}

Let $t_{\mathrm{inj}}(F,G)$ be the fraction of injective maps $V(F)\to V(G)$ that are homomorphisms. Then $|t(F,G)-t_{\mathrm{inj}}(F,G)|\le\binom{v(F)}{2}/v(G)$.

:::

::: {.proof}

1. For a fixed pair of vertices of $F$ a random map sends them to the same vertex with probability exactly $1/v(G)$, so a random map is noninjective with probability at most $\binom{v(F)}2/v(G)$.

2. Conditioned on being injective, a random map is a homomorphism with probability $t_{\mathrm{inj}}$; the two densities differ by at most the probability of the noninjective maps. $\blacksquare$

:::

::: {#def-graphon-density .definition name="Homomorphism density in a graphon"}

For a graph $F$ and a symmetric measurable $W$,
$$
t(F,W)=\int_{[0,1]^{V(F)}}\prod_{ij\in E(F)}W(x_i,x_j)\prod_{i\in V(F)}dx_i .
$$
For example $t(K_3,W)=\int W(x,y)W(y,z)W(z,x)\,dx\,dy\,dz$. For every graph $G$, $t(F,G)=t(F,W_G)$.

:::

::: {#def-left-convergence .definition name="Left convergence"}

A sequence of graphons (or graphs, through $W_{G_n}$) $W_n$ is *left-convergent* if $t(F,W_n)$ converges for every graph $F$, and *left-converges to $W$* if $t(F,W_n)\to t(F,W)$ for every $F$.

:::

::: {#thm-convergence-equivalence .theorem name="Equivalence of convergence (Borgs–Chayes–Lovász–Sós–Vesztergombi)"}

A sequence of graphons is left-convergent iff it is Cauchy in the cut metric, and it left-converges to $W$ iff it converges to $W$ in the cut metric.

:::

::: {#thm-left-limit-exists .theorem name="Existence of the limit"}

Every left-convergent sequence of graphs or graphons left-converges to some graphon.

:::

::: {.proof}

1. By compactness (@thm-graphon-compactness) a subsequence $W_{n_i}$ converges in cut metric to some graphon $W$.

2. By the counting lemma, $t(F,W_{n_i})\to t(F,W)$ for every $F$.

3. The full sequence $t(F,W_n)$ converges by hypothesis, so its limit is $t(F,W)$. $\blacksquare$

:::

::: {#rmk-left-metric .remark name="A metric for left convergence"}

Enumerating all graphs $F_1,F_2,\dots$, the distance $\sum_k2^{-k}|t(F_k,W)-t(F_k,U)|$ induces left convergence, but it is not useful in practice.

:::

::: {#fig-homomorphism-density-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[vertex] (a) at (0,0) {$a$}; \node[vertex] (b) at (1.2,0) {$b$}; \node[vertex] (c) at (0.6,1) {$c$};
\draw (a)--(b)--(c)--(a);
\node[tick] at (0.6,-0.8) {$F=K_3$};
\node[vertex] (x) at (4,0) {}; \node[vertex] (y) at (5.4,0) {}; \node[vertex] (z) at (4.7,1) {}; \node[vertex] (w) at (6.6,0.5) {};
\draw (x)--(y)--(z)--(x); \draw (y)--(w);
\node[tick] at (5.3,-0.8) {$G$};
\draw[->,emph] (c) to[bend left=20] (z);
\draw[->,emph] (a) to[bend right=25] (x);
\draw[->,emph] (b) to[bend right=25] (y);
\end{tikzpicture}
\end{center}
```

A homomorphism $K_3\to G$ sends the triangle to a triangle; $\hom(K_3,G)=6$ for this $G$.

:::
