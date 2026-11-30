---
title: "Young Diagrams and Standard Young Tableaux"
sources: [mit18212-3, mit18212-5]
requires: [math/combinatorics/foundations/catalan-numbers]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 3 and 5, in our own wording; proofs written out in steps. -->

::: {#def-integer-partition .definition name="Integer partition"}

A *partition* of $n$ is a weakly decreasing sequence $\lambda=(\lambda_1\ge\lambda_2\ge\dots\ge\lambda_\ell>0)$ of positive integers with $\lambda_1+\dots+\lambda_\ell=n$; write $\lambda\vdash n$ and $|\lambda|=n$. (This is not a partition of a set, @def-partition.)

:::

::: {#def-young-diagram .definition name="Young diagram"}

The *Young diagram* of $\lambda$ has $\lambda_i$ left-justified boxes in row $i$. We identify $\lambda$ with its diagram. A box is addressed by $(i,j)$, row $i$ from the top and column $j$ from the left. The *conjugate* $\lambda'$ is the diagram reflected in the main diagonal: $\lambda'_j$ is the length of column $j$. A box $v$ of $\lambda$ is a *corner* if removing it leaves a Young diagram, i.e. nothing lies to its right or below it.

:::

::: {#exm-partitions-of-4 .example name="Partitions of 4"}

$4=1+1+1+1=2+1+1=2+2=3+1=4$ gives five partitions, $(1,1,1,1),(2,1,1),(2,2),(3,1),(4)$.

:::

::: {#def-syt .definition name="Standard Young tableau"}

A *standard Young tableau* (SYT) of shape $\lambda\vdash n$ fills the boxes of $\lambda$ with $1,2,\dots,n$, each once, so that entries increase along every row (left to right) and down every column. Let $f^\lambda$ be the number of SYT of shape $\lambda$.

:::

::: {#fig-young-diagrams-and-tableaux-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.00,-0.55) rectangle (0.55,0.00);
\node[lab] at (0.28,-0.28) {$1$};
\draw[cell frame] (0.55,-0.55) rectangle (1.10,0.00);
\node[lab] at (0.83,-0.28) {$3$};
\draw[cell frame] (1.10,-0.55) rectangle (1.65,0.00);
\node[lab] at (1.38,-0.28) {$4$};
\draw[cell frame] (1.65,-0.55) rectangle (2.20,0.00);
\node[lab] at (1.93,-0.28) {$7$};
\draw[cell frame] (0.00,-1.10) rectangle (0.55,-0.55);
\node[lab] at (0.28,-0.83) {$2$};
\draw[cell frame] (0.55,-1.10) rectangle (1.10,-0.55);
\node[lab] at (0.83,-0.83) {$6$};
\draw[cell frame] (0.00,-1.65) rectangle (0.55,-1.10);
\node[lab] at (0.28,-1.38) {$5$};
\draw[cell frame] (0.55,-1.65) rectangle (1.10,-1.10);
\node[lab] at (0.83,-1.38) {$9$};
\draw[cell frame] (0.00,-2.20) rectangle (0.55,-1.65);
\node[lab] at (0.28,-1.93) {$8$};
\end{tikzpicture}
\end{center}
```

A standard Young tableau of shape $(4,2,2,1)$: entries increase along rows and down columns.

:::

::: {#exm-syt-32 .example name="Shape (3,2)"}

There are $f^{(3,2)}=5$ standard tableaux, with rows $(123/45)$, $(124/35)$, $(125/34)$, $(134/25)$, $(135/24)$. For the partitions of $4$ the numbers $f^\lambda$ are $1,3,2,3,1$ for $(4),(3,1),(2,2),(2,1,1),(1^4)$.

:::

::: {#prp-syt-recurrence .proposition name="Removing the largest entry"}

For $n\ge1$, $f^\lambda=\sum_{v}f^{\lambda-v}$, summed over the corners $v$ of $\lambda$, with $f^{\emptyset}=1$. Also $f^{\lambda'}=f^\lambda$.

:::

::: {.proof}

1. In an SYT of shape $\lambda$ the entry $n$ is larger than all its neighbours to the left and above, so no box lies to its right or below: it is at a corner $v$.

2. Removing $n$ leaves an SYT of shape $\lambda-v$, and conversely adding $n$ at a corner $v$ of any SYT of shape $\lambda-v$ gives an SYT of shape $\lambda$. Grouping by $v$ gives the recurrence.

3. Transposing a tableau swaps rows and columns and keeps the increasing conditions, so $f^{\lambda'}=f^\lambda$. $\blacksquare$

:::

::: {#thm-syt-two-rows .theorem name="Two-row rectangles"}

$f^{(n,n)}=C_n$, the Catalan number (@thm-catalan).

:::

::: {.proof}

1. Given an SYT of shape $(n,n)$, define $\varepsilon_i=+1$ if $i$ lies in the first row and $\varepsilon_i=-1$ if it lies in the second row.

2. The entries in each row increase, so the first row contains $n$ entries and the second $n$. Each second-row entry sits below a smaller first-row entry, so every prefix of $\varepsilon$ has at least as many $+1$ as $-1$: $\varepsilon$ is a balanced sequence.

3. Conversely, from a balanced sequence put the positions of $+1$ in the first row and of $-1$ in the second row, in increasing order. The $j$-th entry of the second row is preceded by at least $j$ entries of the first row, so it is larger than the $j$-th entry of the first row: the filling is an SYT.

4. The two maps are inverse. $\blacksquare$

:::

::: {#exm-syt-dyck .example name="A tableau and its path"}

The tableau with rows $(1,2,4,7,8)$ and $(3,5,6,9,10)$ gives $\varepsilon=(+,+,-,+,-,-,+,+,-,-)$.

:::
