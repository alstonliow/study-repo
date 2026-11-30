---
title: "W-Random Graphs"
sources: [mit18225-4.4]
requires: [math/combinatorics/graph-limits-and-inequalities/homomorphism-density, math/combinatorics/concentration-and-entropy/bounded-differences-inequality]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 4.4, in our own wording; proofs written out in steps. -->

::: {#def-stochastic-block-model .definition name="Stochastic block model"}

The $k$-block model has vertex types with probabilities $q_1,\dots,q_k$ (summing to $1$) and a symmetric matrix $(p_{ij})\in[0,1]^{k\times k}$. Each vertex gets a hidden type independently; each pair of vertices of types $i,j$ is joined independently with probability $p_{ij}$. $G(n,p)$ is the case $k=1$.

:::

::: {#def-w-random-graph .definition name="W-random graph"}

For a graphon $W$, the *$W$-random graph* $\mathbb G(n,W)$ is obtained by choosing $x_1,\dots,x_n\in[0,1]$ uniformly and independently and joining $i,j$ independently with probability $W(x_i,x_j)$. Step graphons give the stochastic block model.

:::

::: {#thm-sample-concentration .theorem name="Sample concentration"}

For every graph $F$, graphon $W$, integer $n$ and $\varepsilon>0$,
$$
\mathbb P\bigl(|t(F,\mathbb G(n,W))-t(F,W)|>\varepsilon\bigr)\le2\exp\Bigl(-\frac{\varepsilon^2n}{8v(F)^2}\Bigr).
$$

:::

::: {.proof}

1. Sample $y_1,\dots,y_n$ and $z_{ij}$ ($i<j$) independently and uniformly in $[0,1]$ and put $ij\in E$ iff $z_{ij}\le W(y_i,y_j)$; this is $\mathbb G(n,W)$. Group the variables as $x_j=(y_j,z_{1j},\dots,z_{j-1,j})$, which exposes the graph one vertex at a time.

2. Let $f=t_{\mathrm{inj}}(F,\mathbb G)$. By linearity $\mathbb Ef=t(F,W)$ (here injectivity is needed so that distinct vertices get independent samples).

3. Changing one $x_j$ alters the fraction of injective maps hitting $j$, which is $v(F)/n$, so $f$ is $v(F)/n$-Lipschitz in each coordinate. The bounded differences inequality (@thm-bounded-differences) gives $\mathbb P(|f-t(F,W)|>\varepsilon)\le2\exp(-\varepsilon^2n/(2v(F)^2))$.

4. By @prp-injective-density, $|t-t_{\mathrm{inj}}|\le v(F)^2/(2n)$. If $\varepsilon<v(F)^2/n$ the claimed bound exceeds $1$. Otherwise $|t-t(F,W)|>\varepsilon$ forces $|f-t(F,W)|>\varepsilon/2$, and step 3 with $\varepsilon/2$ gives the claim. $\blacksquare$

:::

::: {#thm-w-random-left-converges .theorem name="$W$-random graphs left-converge to $W$"}

If $G_n\sim\mathbb G(n,W)$ then $G_n$ left-converges to $W$ with probability $1$. Independence between different $n$ is not needed.

:::

::: {.proof}

For each graph $F$ and rational $\varepsilon>0$, the probabilities in @thm-sample-concentration are summable in $n$. By the Borel–Cantelli lemma, with probability $1$ only finitely many of the events $|t(F,G_n)-t(F,W)|>\varepsilon$ occur. A countable intersection over $F$ and rational $\varepsilon$ gives the claim. $\blacksquare$

:::

::: {#fig-w-random-graphs-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.6]
\draw[cell frame] (0,0) rectangle (2,2);
\fill[shade] (0,1) rectangle (1,2);
\fill[tintB] (1,0) rectangle (2,1);
\draw[faint] (0,1)--(2,1); \draw[faint] (1,0)--(1,2);
\foreach \x/\n in {0.35/1,0.8/2,1.35/3,1.7/4}{
  \draw[faint] (\x,-0.15)--(\x,2); \draw[faint] (-0.15,2-\x)--(2,2-\x);
  \node[tick] at (\x,-0.3) {$x_\n$};}
\node[tick] at (0.5,1.5) {$p_{rr}$}; \node[tick] at (1.5,0.5) {$p_{bb}$};
\end{tikzpicture}
\end{center}
```

Sampling $x_1,\dots,x_4$ from a two-block step graphon: vertices $i,j$ are joined with probability $W(x_i,x_j)$, read off the grid.

:::
