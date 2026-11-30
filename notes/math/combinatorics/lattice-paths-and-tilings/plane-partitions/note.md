---
title: "Plane Partitions and MacMahon's Formula"
sources: [mit18212-36, mit18212-37]
requires: [math/combinatorics/lattice-paths-and-tilings/lindstrom-gessel-viennot, math/combinatorics/q-analogues/q-binomials-and-young-diagrams]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 36-37, in our own wording. The lecture gets the determinant from the LGV lemma; its proof and the product formula are not yet written here. -->

::: {#def-plane-partition .definition name="Plane partition"}

A *plane partition* in an $a\times b\times c$ box is an $a\times b$ array $(\pi_{ij})$ of integers $0\le\pi_{ij}\le c$ that weakly decrease along rows and down columns. Let $P(a,b,c)$ be their number. (Equivalently, a stack of unit cubes in the box, or a rhombus tiling of a hexagon with sides $a,b,c,a,b,c$.)

:::

::: {#prp-plane-partition-small .proposition name="Boxes of height one"}

$P(a,b,1)=\binom{a+b}{a}$.

:::

::: {.proof}

An array with entries in $\{0,1\}$ that decreases along rows and columns is the indicator of a Young diagram in the $a\times b$ box; there are $\binom{a+b}a$ of these (@thm-q-binomial-diagrams at $q=1$). $\blacksquare$

:::

::: {#thm-macmahon .theorem name="MacMahon's formula (1895)"}

$$
P(a,b,c)=\prod_{i=1}^a\prod_{j=1}^b\frac{i+j+c-1}{i+j-1}=\det\Bigl[\tbinom{b+c}{\,b-i+j\,}\Bigr]_{i,j=1}^{a}.
$$

:::

<!-- TODO: proof. The lecture reads the rows of a plane partition as non-intersecting lattice paths, applies the LGV lemma to get the determinant and then evaluates it. -->

::: {#exm-macmahon .example name="Small boxes"}

$P(2,2,2)=20$, $P(3,2,2)=50$, $P(3,3,3)=980$ and $P(5,4,3)=116424$. (These agree with a direct enumeration of the arrays for the first two values and with both forms of the formula for all four.)

:::

::: {#fig-plane-partitions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.00,-0.70) rectangle (0.70,0.00);
\node[lab] at (0.35,-0.35) {$2$};
\draw[cell frame] (0.70,-0.70) rectangle (1.40,0.00);
\node[lab] at (1.05,-0.35) {$1$};
\draw[cell frame] (0.00,-1.40) rectangle (0.70,-0.70);
\node[lab] at (0.35,-1.05) {$1$};
\draw[cell frame] (0.70,-1.40) rectangle (1.40,-0.70);
\node[lab] at (1.05,-1.05) {$0$};
\node[lab,tick] at (0.7,-1.7) {a plane partition in a $2\times2\times2$ box};
\end{tikzpicture}
\end{center}
```

A plane partition in a $2\times2\times2$ box: entries between $0$ and $2$ decreasing along rows and columns. There are $P(2,2,2)=20$ of them.

:::
