---
title: "Domino Tilings"
sources: [mit18212-37]
requires: [math/combinatorics/trees-and-determinants/matrix-tree-theorem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 37, in our own wording. The theorems of Kasteleyn and Temperley are stated without proof. -->

::: {#def-domino-tiling .definition name="Domino tiling"}

A *domino tiling* of an $m\times n$ board covers all squares exactly once with $1\times2$ and $2\times1$ dominoes. Let $N(m,n)$ be the number of tilings.

:::

::: {#prp-odd-board .proposition name="Odd boards"}

If $m$ and $n$ are both odd then $N(m,n)=0$.

:::

::: {.proof}

The board has $mn$ squares, an odd number, but every domino covers two squares. $\blacksquare$

:::

::: {#thm-kasteleyn .theorem name="Kasteleyn (1961)"}

If $n$ is even,
$$
N(m,n)=\prod_{k=1}^{n/2}\prod_{l=1}^{\lceil m/2\rceil}\Bigl(4\cos^2\frac{\pi k}{n+1}+4\cos^2\frac{\pi l}{m+1}\Bigr).
$$

:::

<!-- TODO: proof (Kasteleyn's method: a signed adjacency matrix of the grid graph whose determinant counts perfect matchings). The formula was checked numerically for all boards with n even and m up to 6. -->

::: {#exm-kasteleyn .example name="Small boards"}

$N(2,2)=2$, $N(4,4)=36$, $N(8,8)=12\,988\,816$ (the chessboard).

:::

::: {#fig-domino-tilings-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.00,-0.70) rectangle (1.40,0.00);
\draw[hl cell] (1.40,-1.40) rectangle (2.10,0.00);
\draw[cell frame] (2.10,-1.40) rectangle (2.80,0.00);
\draw[hl cell] (0.00,-2.10) rectangle (0.70,-0.70);
\draw[cell frame] (0.70,-2.10) rectangle (1.40,-0.70);
\draw[hl cell] (1.40,-2.10) rectangle (2.80,-1.40);
\draw[cell frame] (0.00,-2.80) rectangle (1.40,-2.10);
\draw[hl cell] (1.40,-2.80) rectangle (2.80,-2.10);
\end{tikzpicture}
\end{center}
```

A domino tiling of the $4\times4$ board; there are $N(4,4)=36$ of them.

:::

::: {#thm-temperley .theorem name="Temperley (1974)"}

Let $m=2k+1$ and $n=2l+1$. The number of domino tilings of the $m\times n$ board with a corner square removed equals the number of spanning trees of the grid graph with $(k+1)\times(l+1)$ vertices.

:::

<!-- TODO: proof (Temperley's bijection between tilings and spanning trees). -->

::: {#exm-temperley .example name="Two cases"}

For the $3\times3$ board without a corner ($k=l=1$) there are $4$ tilings, and the grid graph with $2\times2$ vertices is the $4$-cycle with $4$ spanning trees. For the $5\times5$ board without a corner there are $192$ tilings, and the $3\times3$ grid graph has $192$ spanning trees.

:::
