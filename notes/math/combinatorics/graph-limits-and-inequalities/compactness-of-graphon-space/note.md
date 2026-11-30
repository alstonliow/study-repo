---
title: "Compactness of the Graphon Space"
sources: [mit18225-4.7, mit18225-4.8]
requires: [math/combinatorics/graph-limits-and-inequalities/weak-regularity-lemma, math/probability/martingales/martingale-convergence]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Sections 4.7 and 4.8, in our own wording; proofs written out in steps. Section 4.7 (the martingale convergence theorem for bounded martingales) is covered by the existing martingale notes and used here by reference. -->

::: {#thm-graphon-compactness-proof .theorem name="Compactness of $(\widetilde{\mathcal W}_0,\delta_\square)$"}

Every sequence of graphons has a subsequence converging in cut metric to a graphon.

:::

::: {.proof}

1. *Regularize.* For each $n$ apply @thm-weak-regularity repeatedly to get partitions $\mathcal P_{n,1},\mathcal P_{n,2},\dots$ with $\mathcal P_{n,k+1}$ refining $\mathcal P_{n,k}$, exactly $m_k$ parts (empty parts allowed), $m_k$ depending only on $k$, and $\|W_n-W_{n,k}\|_\square\le1/k$ for $W_{n,k}=(W_n)^{\mathcal P_{n,k}}$.

2. *Subsequence.* Pass to a subsequence along which, for all $k$ and $i,j\le m_k$, the measure of the $i$th part of $\mathcal P_{n,k}$ converges to some $\alpha_{k,i}$, and the value of $W_{n,k}$ on the $i$th by $j$th part converges to some $\beta_{k,i,j}$ (a diagonal argument). Let $U_k$ be the step graphon with steps intervals of length $\alpha_{k,i}$ and values $\beta_{k,i,j}$. Then $\delta_\square(W_{n,k},U_k)\to0$ as $n\to\infty$ for each $k$, and $U_k=(U_{k+1})^{\mathcal P_k}$ because $W_{n,k}=(W_{n,k+1})^{\mathcal P_{n,k}}$.

3. *Limit.* View $U_k$ as a random variable on $[0,1]^2$. The identity $U_k=(U_{k+1})^{\mathcal P_k}$ says $(U_k)$ is a martingale (a Doob martingale for increasing steps), bounded in $[0,1]$. By the martingale convergence theorem (@thm-martingale-convergence-as) there is a graphon $U$ with $U_k\to U$ almost everywhere, and by dominated convergence $\|U-U_k\|_1\to0$.

4. Given $\varepsilon$ choose $k>3/\varepsilon$ with $\|U-U_k\|_1<\varepsilon/3$, then $n_0$ with $\delta_\square(W_{n,k},U_k)<\varepsilon/3$ for $n>n_0$. Then $\delta_\square(U,W_n)\le\delta_\square(U,U_k)+\delta_\square(U_k,W_{n,k})+\delta_\square(W_{n,k},W_n)<\varepsilon$. $\blacksquare$

:::

::: {#prp-uniform-graph-approximation .proposition name="Uniform approximation by graphs"}

For every $\varepsilon>0$ there is $N(\varepsilon)$ such that every graphon is within cut distance $\varepsilon$ of a graph with at most $N(\varepsilon)$ vertices.

:::

::: {.proof}

1. By @thm-graphs-dense the open balls $B_\varepsilon(G)$, over all graphs $G$, cover the graphon space.

2. By compactness finitely many of them cover it. Let $N$ be the largest number of vertices of a graph in that finite subcover. $\blacksquare$

:::

::: {#rmk-ineffective-compactness .remark name="Ineffective bounds"}

Compactness arguments give no explicit $N(\varepsilon)$ (weak regularity gives $C^{1/\varepsilon^2}$). As an unrelated example of the method, for each $\varepsilon,\Delta,r$ there is $N(\varepsilon,\Delta,r)$ such that every graph of maximum degree $\le\Delta$ has a graph on at most $N$ vertices whose distribution of radius-$r$ rooted neighbourhoods is within total variation $\varepsilon$ (an observation of Alon); the proof is that the space of such distributions is a closed subset of a compact set. Making $N$ effective is open.

:::

::: {#fig-compactness-of-graphon-space-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.1]
\foreach \k/\n in {0/{$U_1$},1/{$U_2$},2/{$U_3$}}{
 \begin{scope}[xshift=\k*2.2cm]
 \draw[cell frame] (0,0) rectangle (1.6,1.6);
 \ifnum\k>0 \draw[faint] (0.7,0)--(0.7,1.6); \draw[faint] (0,0.9)--(1.6,0.9);\fi
 \ifnum\k>1 \draw[faint] (1.2,0)--(1.2,1.6); \draw[faint] (0,0.4)--(1.6,0.4); \draw[faint] (0.3,0)--(0.3,1.6); \draw[faint] (0,1.3)--(1.6,1.3);\fi
 \node[tick] at (0.8,-0.25) {\n};
 \end{scope}}
\draw[->,emph] (6.9,0.8)--(7.6,0.8); \node[tick] at (8.1,0.8) {$U$};
\end{tikzpicture}
\end{center}
```

The limiting step graphons $U_k$ form a martingale: each $U_k$ averages the next, and they converge to the limit $U$.

:::
