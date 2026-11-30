---
title: "The Triangle Counting Lemma"
sources: [mit18225-2.2]
requires: [math/combinatorics/graph-regularity/regularity-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 2.2, in our own wording; proofs written out in steps. The upper-bound version mentioned in the lecture notes is not proved here. -->

::: {#lem-regular-degrees .lemma name="Most vertices have the expected degree"}

Let $(X,Y)$ be an $\varepsilon$-regular pair. Then fewer than $\varepsilon|X|$ vertices of $X$ have fewer than $(d(X,Y)-\varepsilon)|Y|$ neighbours in $Y$. Symmetrically for $Y$.

:::

::: {.proof}

1. Let $A\subseteq X$ be the set of vertices with fewer than $(d(X,Y)-\varepsilon)|Y|$ neighbours in $Y$. Then $d(A,Y)<d(X,Y)-\varepsilon$.

2. If $|A|\ge\varepsilon|X|$, then $(A,Y)$ would contradict the $\varepsilon$-regularity of $(X,Y)$ (with $B=Y$, $|B|\ge\varepsilon|Y|$). So $|A|<\varepsilon|X|$. $\blacksquare$

:::

::: {#thm-triangle-counting .theorem name="Triangle counting lemma"}

Let $X,Y,Z\subseteq V(G)$ be such that $(X,Y)$, $(Y,Z)$, $(Z,X)$ are $\varepsilon$-regular, and $d(X,Y),d(X,Z),d(Y,Z)\ge2\varepsilon$. Then the number of triples $(x,y,z)\in X\times Y\times Z$ forming a triangle in $G$ is at least
$$
(1-2\varepsilon)\bigl(d(X,Y)-\varepsilon\bigr)\bigl(d(X,Z)-\varepsilon\bigr)\bigl(d(Y,Z)-\varepsilon\bigr)\,|X||Y||Z|.
$$

:::

::: {.proof}

1. By @lem-regular-degrees applied to $(X,Y)$ and $(X,Z)$, there is $X'\subseteq X$ with $|X'|\ge(1-2\varepsilon)|X|$ such that every $x\in X'$ has at least $(d(X,Y)-\varepsilon)|Y|$ neighbours in $Y$ and at least $(d(X,Z)-\varepsilon)|Z|$ neighbours in $Z$. Write $N_Y(x),N_Z(x)$ for these neighbourhoods.

2. Because $d(X,Y),d(X,Z)\ge2\varepsilon$, we have $|N_Y(x)|\ge\varepsilon|Y|$ and $|N_Z(x)|\ge\varepsilon|Z|$.

3. The pair $(Y,Z)$ is $\varepsilon$-regular, so $d(N_Y(x),N_Z(x))\ge d(Y,Z)-\varepsilon$. So for every $x\in X'$ the number of edges between $N_Y(x)$ and $N_Z(x)$ is at least
$$
(d(Y,Z)-\varepsilon)(d(X,Y)-\varepsilon)(d(X,Z)-\varepsilon)|Y||Z|.
$$

4. Each such edge $yz$ gives a triangle $xyz$. Multiplying by $|X'|\ge(1-2\varepsilon)|X|$ gives the bound. $\blacksquare$

:::

::: {#fig-triangle-counting-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \draw[regionA] (-0.6,1.2) rectangle (0.6,2.2);
  \draw[regionB] (-2.2,-1.2) rectangle (-0.8,-0.2);
  \draw[regionC] (0.8,-1.2) rectangle (2.2,-0.2);
  \node[lab] at (0,2.45) {$X$}; \node[lab] at (-1.5,-1.5) {$Y$}; \node[lab] at (1.5,-1.5) {$Z$};
  \node[hl dot] (x) at (0,1.7) {};
  \node[lab,right] at (x) {$x$};
  \draw[hl] (x) -- (-1.5,-0.55); \draw[hl] (x) -- (-1.5,-0.9);
  \draw[hl] (x) -- (1.5,-0.55); \draw[hl] (x) -- (1.5,-0.9);
  \draw[emph] (-1.5,-0.55) -- (1.5,-0.9);
  \node[lab] at (-2.6,-0.7) {$N_Y(x)$}; \node[lab] at (2.7,-0.7) {$N_Z(x)$};
\end{tikzpicture}
\end{center}
```

A typical vertex $x$ sees a large part $N_Y(x)$ of $Y$ and $N_Z(x)$ of $Z$; regularity of $(Y,Z)$ forces about the expected density of edges between them, each of which closes a triangle

:::

::: {#rmk-triangle-counting-1 .remark name="Disjointness is no loss"}

The sets $X,Y,Z$ need not be disjoint. Replacing them by disjoint copies in an auxiliary tripartite graph that keeps the edge relations between the three pairs does not change which triples are triangles.

:::
