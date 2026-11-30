---
title: "The Weak Regularity Lemma"
sources: [mit18225-4.6]
requires: [math/combinatorics/graph-limits-and-inequalities/graphon-counting-lemma, math/combinatorics/graph-regularity/regularity-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 4.6, in our own wording; proofs written out in steps. The exercise material (decomposition into boxes, strong regularity for graphons) is not included. -->

::: {#def-weak-regular-partition .definition name="Weak regular partition"}

A partition $\mathcal P=\{V_1,\dots,V_k\}$ of $V(G)$ is *weak $\varepsilon$-regular* if for all $A,B\subseteq V(G)$
$$
\Bigl|e(A,B)-\sum_{i,j=1}^kd(V_i,V_j)|A\cap V_i||B\cap V_j|\Bigr|\le\varepsilon v(G)^2 .
$$
So knowing only how many vertices of $A$ and $B$ lie in each part, one predicts $e(A,B)$ from the part densities up to $\varepsilon n^2$. Unlike regularity in Chapter 2 of the lectures, $A,B$ are arbitrary large sets.

:::

::: {#def-stepping-operator .definition name="Stepping operator"}

For a measurable partition $\mathcal P=\{S_1,\dots,S_k\}$ of $[0,1]$ and symmetric measurable $W$, $W^{\mathcal P}$ is the step function whose value on $S_i\times S_j$ is the average of $W$ there. It is the orthogonal projection in $L^2([0,1]^2)$ onto functions constant on the steps, i.e. a conditional expectation. A partition $\mathcal P$ is *weak $\varepsilon$-regular for a graphon $W$* if $\|W-W^{\mathcal P}\|_\square\le\varepsilon$.

:::

::: {#thm-weak-regularity .theorem name="Weak regularity lemma (Frieze–Kannan)"}

Let $0<\varepsilon<1$ and let $\mathcal P_0$ be a finite measurable partition of $[0,1]$. Every graphon $W$ has a weak $\varepsilon$-regular partition $\mathcal P$ refining $\mathcal P_0$ in which each part of $\mathcal P_0$ is cut into at most $4^{1/\varepsilon^2}$ parts. The same holds for graphs (weak regular partitions into at most $4^{1/\varepsilon^2}$ parts).

:::

::: {#lem-l2-energy-increment .lemma name="$L^2$ energy increment"}

If $\mathcal P$ is not weak $\varepsilon$-regular for $W$, then there is a refinement $\mathcal P'$ cutting each part into at most $4$ pieces with $\|W^{\mathcal P'}\|_2^2>\|W^{\mathcal P}\|_2^2+\varepsilon^2$.

:::

::: {.proof}

1. Since $\|W-W^{\mathcal P}\|_\square>\varepsilon$ there are measurable $S,T$ with $|\langle W-W^{\mathcal P},1_{S\times T}\rangle|>\varepsilon$. Let $\mathcal P'$ refine $\mathcal P$ by $S$ and $T$; each part splits into at most $4$ pieces.

2. $W^{\mathcal P}$ is constant on steps of $\mathcal P$ and $\mathcal P'$ refines $\mathcal P$, so $\langle W^{\mathcal P'}-W^{\mathcal P},W^{\mathcal P}\rangle=0$. By Pythagoras $\|W^{\mathcal P'}\|_2^2=\|W^{\mathcal P}\|_2^2+\|W^{\mathcal P'}-W^{\mathcal P}\|_2^2$.

3. $S$ and $T$ are unions of parts of $\mathcal P'$, so $\langle W^{\mathcal P'},1_{S\times T}\rangle=\langle W,1_{S\times T}\rangle$. By Cauchy–Schwarz, $\|W^{\mathcal P'}-W^{\mathcal P}\|_2\ge|\langle W^{\mathcal P'}-W^{\mathcal P},1_{S\times T}\rangle|=|\langle W-W^{\mathcal P},1_{S\times T}\rangle|>\varepsilon$. $\blacksquare$

:::

::: {.proof name="Proof of @thm-weak-regularity"}

1. Start with $\mathcal P_0$. While the current partition is not weak $\varepsilon$-regular apply @lem-l2-energy-increment.

2. The energy $\|W^{\mathcal P}\|_2^2$ lies in $[0,1]$ and rises by more than $\varepsilon^2$ per step, so the process stops after fewer than $\varepsilon^{-2}$ steps, and each part of $\mathcal P_0$ has been cut into at most $4^{1/\varepsilon^2}$ parts. $\blacksquare$

:::

::: {#rmk-weak-regularity-maxcut .remark name="Additive max cut"}

Weak regularity gives a simple algorithm approximating the maximum cut of a dense graph within $\varepsilon n^2$: compute a weak regular partition, then search over the sizes $|S\cap V_i|$. This is Frieze and Kannan's motivation; Goemans–Williamson's $0.878$ ratio algorithm, and the $16/17$ hardness of Håstad, concern the multiplicative problem.

:::

::: {#fig-weak-regularity-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.5]
\draw[cell frame] (0,0) rectangle (2,2);
\draw[faint] (1,0)--(1,2); \draw[faint] (0,1)--(2,1);
\draw[hl] (0.4,0.3) rectangle (1.5,1.6);
\node[tick] at (0.95,-0.2) {$S\times T$ crosses the parts};
\draw[->,emph] (2.3,1)--(3.1,1);
\begin{scope}[xshift=3.4cm]
\draw[cell frame] (0,0) rectangle (2,2);
\foreach \x in {0.4,1,1.5}{\draw[faint] (\x,0)--(\x,2); \draw[faint] (0,2-\x)--(2,2-\x);}
\end{scope}
\node[tick] at (4.4,-0.2) {refine by $S,T$: energy $+\varepsilon^2$};
\end{tikzpicture}
\end{center}
```

One energy increment: if $S\times T$ witnesses failure, cut each part along $S$ and $T$.

:::
