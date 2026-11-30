---
title: "Catalan Numbers: Cyclic Shifts, Triangulations and Trees"
sources: [mit18212-2]
requires: [math/combinatorics/foundations/catalan-numbers]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 2, in our own wording; proofs written out in steps. -->

The reflection proof of @thm-catalan uses a subtraction. This note gives a proof by cyclic shifts that only divides, and three more families counted by $C_n$.

::: {#lem-catalan-cycle .lemma name="Cycle lemma"}

Let $\varepsilon=(\varepsilon_1,\dots,\varepsilon_{2n+1})$ have $n$ entries $+1$ and $n+1$ entries $-1$. Among its $2n+1$ cyclic shifts exactly one has the form $(\delta_1,\dots,\delta_{2n},-1)$ with $(\delta_1,\dots,\delta_{2n})$ a balanced sequence (all partial sums $\ge0$). The $2n+1$ cyclic shifts of $\varepsilon$ are pairwise different.

:::

::: {.proof}

1. Let $S_i=\varepsilon_1+\dots+\varepsilon_i$, so $S_{2n+1}=-1$. Extend by $S_{i+2n+1}=S_i-1$; this is the partial-sum sequence of the periodic extension of $\varepsilon$.

2. The shift that starts after position $j$ has partial sums $S_{j+k}-S_j$ for $k=1,\dots,2n+1$. It is of the required form iff $S_i\ge S_j$ for all $j<i<j+2n+1$. (The last partial sum is $S_{j+2n+1}-S_j=-1$ automatically.)

3. *Existence.* Among $S_1,\dots,S_{2n+1}$ pick the first index $j$ where the minimum is attained. Then $S_i\ge S_j$ for $i>j$ up to $2n+1$, and for $i'<j$ we have $S_{i'}>S_j$, so $S_{i'+2n+1}=S_{i'}-1\ge S_j$. The condition of step 2 holds.

4. *Uniqueness.* Let $j'\in\{1,\dots,2n+1\}$ also satisfy the condition. If $j'<j$, the window contains $j$, so $S_{j'}\le S_j$, contradicting that $j$ is the first minimum. If $j'>j$, the window contains $j+2n+1$, so $S_{j'}\le S_j-1$, contradicting minimality of $S_j$.

5. *Distinct shifts.* If a shift by $0<d<2n+1$ fixed $\varepsilon$, then $\varepsilon$ would be periodic with period $g=\gcd(d,2n+1)<2n+1$, and $(2n+1)/g\ge3$ would divide both the number $n$ of $+1$'s and the number $n+1$ of $-1$'s, hence divide $1$, which is impossible. $\blacksquare$

:::

::: {#cor-catalan-cycle .corollary name="Catalan numbers by cyclic shifts"}

$$
C_n=\frac1{2n+1}\binom{2n+1}{n}=\frac1{n+1}\binom{2n}{n}.
$$

:::

::: {.proof}

1. There are $\binom{2n+1}{n}$ sequences $\varepsilon$ as in @lem-catalan-cycle. They fall into classes of $2n+1$ cyclic shifts each (the shifts are distinct).

2. Each class contains exactly one sequence of the form (balanced sequence, $-1$), and these are in bijection with balanced sequences of length $2n$. So $C_n=\binom{2n+1}{n}/(2n+1)$.

3. Finally $\frac1{2n+1}\binom{2n+1}{n}=\frac{(2n)!}{n!\,(n+1)!}=\frac1{n+1}\binom{2n}n$. $\blacksquare$

:::

::: {#def-plane-binary-tree .definition name="Plane binary tree"}

A *plane binary tree* is either empty or a root with an ordered pair (left subtree, right subtree) of plane binary trees. In the version used here every non-leaf vertex has exactly two children, so a tree with $n$ non-leaf vertices has $n+1$ leaves.

:::

::: {#thm-catalan-families .theorem name="Three more Catalan families"}

Each of the following is counted by $C_n$:

1. triangulations of a convex $(n+2)$-gon by non-crossing diagonals;
2. complete parenthesizations of a product of $n+1$ letters $a_0a_1\cdots a_n$;
3. plane binary trees with $n$ non-leaf vertices.

:::

::: {.proof}

1. *Trees.* Let $T_n$ be the number of plane binary trees with $n$ non-leaf vertices. The empty-or-root description gives $T_0=1$ and, splitting at the root, $T_n=\sum_{i=0}^{n-1}T_iT_{n-1-i}$, the Catalan recurrence. So $T_n=C_n$.

2. *Parenthesizations.* The last multiplication of a product of $n+1$ letters splits it into a left product of $i+1$ letters and a right product of $n-i$ letters, $0\le i\le n-1$. So the count $P_n$ satisfies $P_0=1$ and the same recurrence, $P_n=C_n$. Equivalently, the parenthesization is the tree whose leaves are the letters and whose internal vertices are the multiplications.

3. *Triangulations.* Fix one side of the polygon as the base. In a triangulation the base lies in exactly one triangle, whose third vertex splits the remaining sides into a polygon with $i+2$ vertices and a polygon with $n-i+1$ vertices, each triangulated, $0\le i\le n-1$. Again the recurrence holds with $D_0=1$ (a "2-gon" is a single side), so $D_n=C_n$. The dual graph of the triangulation (one vertex per triangle, rooted at the base triangle) is exactly the plane binary tree of step 1. $\blacksquare$

:::

::: {#fig-catalan-interpretations-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[emph] (0.00,1.40) -- (1.21,0.70) -- (1.21,-0.70) -- (0.00,-1.40) -- (-1.21,-0.70) -- (-1.21,0.70) -- cycle;
\draw[hl] (0.00,1.40) -- (1.21,-0.70);
\draw[hl] (1.21,-0.70) -- (-1.21,-0.70);
\draw[hl] (-1.21,-0.70) -- (0.00,1.40);
\node[dot] at (0.00,1.40) {};
\node[dot] at (1.21,0.70) {};
\node[dot] at (1.21,-0.70) {};
\node[dot] at (0.00,-1.40) {};
\node[dot] at (-1.21,-0.70) {};
\node[dot] at (-1.21,0.70) {};
\node[lab,tick] at (0,-1.75) {base side};
\node[small vertex] (r) at (4.2,0.6) {}; \node[small vertex] (a) at (3.4,-0.3) {}; \node[small vertex] (b) at (5.0,-0.3) {}; \node[small vertex] (c) at (4.2,-1.2) {};
\draw (r)--(a); \draw (r)--(b); \draw (r)--(c);
\node[lab,tick] at (4.2,1.15) {dual tree};
\end{tikzpicture}
\end{center}
```

A triangulation of the hexagon (highlighted diagonals) and its dual tree: one vertex per triangle, the root being the triangle on the base side. This is one of the $C_4=14$ triangulations.

:::

::: {#exm-catalan-hexagon .example name="The hexagon"}

A hexagon has $C_4=14$ triangulations: $6$ use three diagonals from one vertex, $6$ have a zig-zag of diagonals, and $2$ use the triangle on alternate vertices.

:::
