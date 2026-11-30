---
title: "Cut Norm and Cut Distance"
sources: [mit18225-4.2]
requires: [math/combinatorics/graph-limits-and-inequalities/graphons, math/analysis/metric-spaces/completeness]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 4.2, in our own wording; proofs written out in steps. Compactness (Theorem 4.2.7) is stated here and proved in the note on compactness. -->

::: {#def-cut-norm .definition name="Cut norm"}

For a measurable $W:[0,1]^2\to\mathbb R$,
$$
\|W\|_\square=\sup_{S,T\subseteq[0,1]}\Bigl|\int_{S\times T}W\Bigr|,
$$
over measurable $S,T$. For graphs $G,G'$ on a common vertex set $V$ this is the discrepancy: $\|W_G-W_{G'}\|_\square\le\varepsilon$ iff $|e_G(X,Y)-e_{G'}(X,Y)|\le\varepsilon|V|^2$ for all $X,Y\subseteq V$ (see @lem-cut-norm-functions for why fractional vertices do not matter). Also $\|\cdot\|_\square\le\|\cdot\|_1$.

:::

::: {#rmk-edit-distance-bad .remark name="Why not edit distance"}

Edit distance corresponds to the $L^1$ norm, but it is incompatible with randomness: two independent $G(n,\frac12)$ differ on about $\frac14n^2$ pairs even after relabelling, yet should be regarded as similar, and they are $o(1)$-close in cut norm.

:::

::: {#def-graphon-measure-preserving .definition name="Measure preserving map"}

A map $\phi:[0,1]\to[0,1]$ is *measure preserving* if $\lambda(\phi^{-1}(A))=\lambda(A)$ for all measurable $A$ ($\lambda$ is Lebesgue measure); it is *invertible* if there is a measure preserving $\psi$ with $\phi\psi$ and $\psi\phi$ the identity off null sets. For example $x\mapsto x+\alpha\bmod1$ is invertible, while $x\mapsto2x\bmod1$ is measure preserving but $2$-to-$1$. For $W:[0,1]^2\to\mathbb R$ write $W^\phi(x,y)=W(\phi(x),\phi(y))$; this relabels the vertices.

:::

::: {#def-cut-metric .definition name="Cut metric"}

For symmetric measurable $U,W$,
$$
\delta_\square(U,W)=\inf_\phi\|U-W^\phi\|_\square,
$$
the infimum over invertible measure preserving $\phi$. For graphs and graphons $\delta_\square(G,\cdot)$ means $\delta_\square(W_G,\cdot)$. A sequence *converges in cut metric* if it is Cauchy for $\delta_\square$, and *to $W$* if $\delta_\square(W_n,W)\to0$. The map $\phi$ may split a vertex into fractions, so this is more than permuting vertices.

:::

::: {#def-graphon-space .definition name="Graphon space"}

Let $\widetilde{\mathcal W}_0$ be the set of graphons with graphons at cut distance zero identified. This is a metric space under $\delta_\square$, and every graph is a point of it through $W_G$.

:::

::: {#thm-graphon-compactness .theorem name="Compactness of the graphon space (Lovász–Szegedy)"}

$(\widetilde{\mathcal W}_0,\delta_\square)$ is compact.

:::

::: {#thm-graphs-dense .theorem name="Graphs are dense in the graphon space"}

For every graphon $W$ and $\varepsilon>0$ there is a graph $G$ with $\delta_\square(G,W)<\varepsilon$. Hence, by compactness, $\widetilde{\mathcal W}_0$ is the completion of the space of graphs under $\delta_\square$.

:::

::: {.proof}

1. Round $W$ down to a graphon $W_1$ with values in $\frac\varepsilon3\mathbb Z$, so $\|W-W_1\|_\infty\le\varepsilon/3$.

2. Every measurable subset of $[0,1]^2$ is approximated in measure by finite unions of boxes, so there is a step graphon $W_2$ with $\|W_1-W_2\|_1\le\varepsilon/3$.

3. Replace each block of $W_2$ by a large quasirandom bipartite graph of the block's density (and each diagonal block by a quasirandom graph) to get $G$ with $\|W_2-W_G\|_\square\le\varepsilon/3$.

4. As $\|\cdot\|_\square\le\|\cdot\|_1\le\|\cdot\|_\infty$, adding the three errors gives $\delta_\square(W,G)<\varepsilon$. $\blacksquare$

:::

::: {#rmk-graphs-dense-size .remark name="Size of the approximating graph"}

The number of steps of $W_2$ depends on $W$, so this proof gives no bound on $|V(G)|$ in terms of $\varepsilon$ alone; a uniform bound comes from compactness (see the note on compactness) and, with a tower-free bound $C^{1/\varepsilon^2}$, from weak regularity.

:::

::: {#fig-cut-distance-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.4]
\foreach \k in {0,1}{
 \begin{scope}[xshift=\k*3.2cm]
 \draw[cell frame] (0,0) rectangle (2,2);
 \end{scope}}
\foreach \i/\j in {0/1,0/3,1/0,1/2,2/1,2/3,3/0,3/2}{\fill[shade] (\i*0.5,\j*0.5) rectangle +(0.5,0.5);}
\fill[shade] (3.2,1) rectangle (4.2,2);
\fill[shade] (4.2,0) rectangle (5.2,1);
\draw[->,emph] (2.2,1)--(3,1);
\node[tick] at (2.6,1.25) {relabel};
\end{tikzpicture}
\end{center}
```

The interleaved $K_{n,n}$ and its relabelled form: cut distance zero, although the first picture looks uniform.

:::
