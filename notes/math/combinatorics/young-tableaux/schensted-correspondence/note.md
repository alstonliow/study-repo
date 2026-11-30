---
title: "The Schensted Correspondence"
sources: [mit18212-4]
requires: [math/combinatorics/young-tableaux/young-diagrams-and-tableaux, math/combinatorics/permutations-and-statistics/permutations]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 4, in our own wording; proofs written out in steps. -->

::: {#def-row-insertion .definition name="Schensted row insertion"}

Let $T$ be a tableau with distinct entries increasing along rows and columns, and $x$ a number not in $T$. The tableau $T\leftarrow x$ is formed as follows. Put $z=x$ and $i=1$.

1. If $z$ is larger than every entry of row $i$, append a box with $z$ at the end of row $i$ and stop.
2. Otherwise let $y$ be the smallest entry of row $i$ with $y>z$; replace $y$ by $z$, set $z=y$, increase $i$ by one and return to step 1 (the entry $y$ is *bumped* to the next row).

:::

::: {#def-schensted .definition name="Schensted correspondence"}

For $w=(w_1,\dots,w_n)\in S_n$ let $P_0=\emptyset$ and $P_k=P_{k-1}\leftarrow w_k$. Let $P=P_n$ be the *insertion tableau*. The *recording tableau* $Q$ has the entry $k$ in the box that was added to the shape at step $k$. The common shape $\lambda$ of $P$ and $Q$ is the *Schensted shape* of $w$.

:::

::: {#exm-schensted .example name="An insertion"}

For $w=(3,5,2,4,7,1,6)$ the insertion tableaux are (rows separated by $/$):
$P_1=3$; $P_2=3\,5$; $P_3=2\,5/3$ ($2$ bumps $3$); $P_4=2\,4/3\,5$ ($4$ bumps $5$); $P_5=2\,4\,7/3\,5$; $P_6=1\,4\,7/2\,5/3$ ($1$ bumps $2$, which bumps $3$); and $P_7=1\,4\,6/2\,5\,7/3$ ($6$ bumps $7$, which is appended to row $2$). So
$$
P=\begin{matrix}1&4&6\\2&5&7\\3\end{matrix},\qquad
Q=\begin{matrix}1&2&5\\3&4&7\\6\end{matrix}.
$$

:::

::: {#fig-schensted-correspondence-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.00,-0.55) rectangle (0.55,0.00);
\node[lab] at (0.28,-0.28) {$1$};
\draw[cell frame] (0.55,-0.55) rectangle (1.10,0.00);
\node[lab] at (0.83,-0.28) {$4$};
\draw[cell frame] (1.10,-0.55) rectangle (1.65,0.00);
\node[lab] at (1.38,-0.28) {$6$};
\draw[cell frame] (0.00,-1.10) rectangle (0.55,-0.55);
\node[lab] at (0.28,-0.83) {$2$};
\draw[cell frame] (0.55,-1.10) rectangle (1.10,-0.55);
\node[lab] at (0.83,-0.83) {$5$};
\draw[cell frame] (1.10,-1.10) rectangle (1.65,-0.55);
\node[lab] at (1.38,-0.83) {$7$};
\draw[cell frame] (0.00,-1.65) rectangle (0.55,-1.10);
\node[lab] at (0.28,-1.38) {$3$};
\node[lab] at (0.8,0.35) {$P$};
\draw[cell frame] (3.20,-0.55) rectangle (3.75,0.00);
\node[lab] at (3.48,-0.28) {$1$};
\draw[cell frame] (3.75,-0.55) rectangle (4.30,0.00);
\node[lab] at (4.03,-0.28) {$2$};
\draw[cell frame] (4.30,-0.55) rectangle (4.85,0.00);
\node[lab] at (4.58,-0.28) {$5$};
\draw[cell frame] (3.20,-1.10) rectangle (3.75,-0.55);
\node[lab] at (3.48,-0.83) {$3$};
\draw[cell frame] (3.75,-1.10) rectangle (4.30,-0.55);
\node[lab] at (4.03,-0.83) {$4$};
\draw[cell frame] (4.30,-1.10) rectangle (4.85,-0.55);
\node[lab] at (4.58,-0.83) {$7$};
\draw[cell frame] (3.20,-1.65) rectangle (3.75,-1.10);
\node[lab] at (3.48,-1.38) {$6$};
\node[lab] at (4.0,0.35) {$Q$};
\end{tikzpicture}
\end{center}
```

The pair $(P,Q)$ for $w=(3,5,2,4,7,1,6)$: the insertion tableau $P$ and the recording tableau $Q$ of the same shape $(3,3,1)$.

:::

::: {#lem-insertion-standard .lemma name="Insertion keeps tableaux standard"}

If $T$ has increasing rows and columns, so does $T\leftarrow x$, it has the entries of $T$ together with $x$, and the new box is a corner of the new shape.

:::

::: {.proof}

1. Let $z_i$ be the number inserted into row $i$ and $j_i$ the column where it lands (it replaces the bumped $y$ or is appended). The row stays increasing: $z_i$ replaces the smallest entry greater than $z_i$, so its left neighbour is smaller.

2. *Columns.* Entries below $(i,j_i)$ are larger than the old entry there, which is larger than $z_i$. For the entry above, note $z_i$ was the old entry at $(i-1,j_{i-1})$, and the old entry below it, if present, is larger than $z_i$. Hence the smallest entry greater than $z_i$ in row $i$ lies in a column $j_i\le j_{i-1}$ (or $z_i$ is appended in such a column).

3. If $j_i=j_{i-1}$ the entry above is $z_{i-1}<z_i$. If $j_i<j_{i-1}$ the entry above is an old entry of row $i-1$ left of $(i-1,j_{i-1})$, hence smaller than $z_i$. Also row $i-1$ has at least $j_i$ boxes, so a box appended in column $j_i$ of row $i$ keeps the shape a diagram.

4. The new box is at the end of its row and (since the process stops there) nothing lies below it, so it is a corner. $\blacksquare$

:::

::: {#thm-schensted .theorem name="Schensted correspondence is a bijection"}

The map $w\mapsto(P,Q)$ is a bijection from $S_n$ onto the set of pairs of standard Young tableaux of the same shape with $n$ boxes.

:::

::: {.proof}

1. By @lem-insertion-standard, $P$ is an SYT. $Q$ is an SYT because boxes are added at corners of the growing shape, so later entries are placed right of or below earlier ones. Both have shape $\lambda$.

2. *Inverse.* Given $(P,Q)$, the box of $Q$ containing $n$ is the box added last. Remove from $P$ the entry $z$ in that box. In the row above, let $y$ be the *largest* entry smaller than $z$; replace $y$ by $z$ and continue upwards with $y$ in place of $z$, until an entry leaves row $1$. This reverses the bumping path (each bumped $y$ was the smallest entry greater than the previously inserted number, which is the largest entry below the number that bumped it), and the entry leaving row $1$ is $w_n$.

3. Now delete the box of $n$ from $Q$ and repeat to recover $w_{n-1},\dots,w_1$. Each step is forced, so $w$ is determined by $(P,Q)$.

4. The reversal of an insertion step is again a valid step (it returns a tableau with increasing rows and columns), so every pair $(P,Q)$ arises. $\blacksquare$

:::

::: {#cor-frobenius-young .corollary name="Frobenius–Young identity"}

$$
\sum_{\lambda\vdash n}(f^\lambda)^2=n!.
$$

:::

::: {.proof}

The left side counts pairs of standard Young tableaux of the same shape with $n$ boxes; the right side counts $S_n$. Apply @thm-schensted. $\blacksquare$

:::

::: {#exm-frobenius-young-4 .example name="n = 4"}

The values $f^\lambda=1,3,2,3,1$ give $1+9+4+9+1=24=4!$.

:::
