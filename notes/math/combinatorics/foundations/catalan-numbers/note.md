---
title: "Catalan Numbers"
sources: []
requires: [math/combinatorics/foundations/combinations]
aliases: [math/discrete/counting/catalan-numbers]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 for the CSES problems Bracket Sequences I and II, in our own wording. TODO: add a source. -->

How many ways are there to write $n$ pairs of brackets so that they match? The answer is a *Catalan number*, and the same numbers count many other structures.

::: {#def-balanced-brackets .definition name="Balanced bracket sequence"}

A sequence of $n$ opening and $n$ closing brackets is *balanced* if every prefix has at least as many opening as closing brackets. Equivalently, it is a lattice path with steps $(1,+1)$ for "(" and $(1,-1)$ for ")" from $(0,0)$ to $(2n,0)$ that never goes below the $x$-axis. Write $C_n$ for the number of balanced sequences.

:::

::: {#thm-catalan .theorem name="Catalan numbers"}

$$
C_n=\binom{2n}{n}-\binom{2n}{n+1}=\frac1{n+1}\binom{2n}{n},
$$

and $C_0=1$, $C_{n+1}=\sum_{i=0}^{n}C_iC_{n-i}$. More generally, the number of paths from $(0,0)$ to $(m,h)$ with $m\equiv h \pmod 2$ and $h\ge0$ that never go below the axis is $\binom{m}{(m+h)/2}-\binom{m}{(m+h)/2+1}$.

:::

::: {.proof}

1. *All paths.* A path with $n$ up steps and $n$ down steps is determined by the positions of the up steps, so there are $\binom{2n}{n}$ of them.

2. *Reflection.* Call a path *bad* if it touches the line $y=-1$. Reflect the part of a bad path up to its first touch of $y=-1$ in that line. This maps a bad path from $(0,0)$ to $(2n,0)$ to a path from $(0,-2)$ to $(2n,0)$, and the map is a bijection: reflecting again recovers the original, since the first touch point is unchanged.

3. *Counting bad paths.* A path from $(0,-2)$ to $(2n,0)$ has $n+1$ up steps and $n-1$ down steps, so there are $\binom{2n}{n+1}$ of them. Hence $C_n=\binom{2n}{n}-\binom{2n}{n+1}$.

4. *Closed form.* $\binom{2n}{n+1}=\binom{2n}{n}\frac{n}{n+1}$, so the difference is $\binom{2n}{n}\frac1{n+1}$.

5. *Recurrence.* Split a nonempty balanced sequence at the bracket closing the first "(": it has the form $(A)B$ with $A$ balanced of $i$ pairs and $B$ balanced of $n-i$ pairs. This is a bijection onto pairs $(A,B)$, so $C_{n+1}=\sum_i C_iC_{n-i}$.

6. *General case.* A path from $(0,0)$ to $(m,h)$ has $\frac{m+h}2$ up steps. The bad ones correspond by the same reflection to the paths from $(0,-2)$ to $(m,h)$, which have $\frac{m+h}2+1$ up steps. The difference of the two binomial coefficients is the number of good paths.

:::

::: {#exm-catalan-numbers-1 .example name="Three pairs"}

$C_3=\binom63-\binom64=20-15=5$: the balanced sequences are $((()))$, $(()())$, $(())()$, $()(())$ and $()()()$. The first terms are $1,1,2,5,14,42,132$.

:::

::: {#fig-catalan-numbers-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.5cm,y=0.5cm]
\draw[gridline] (0,0) -- (6,0);
\draw[faint] (0,-1) -- (6,-1);
\draw[emph] (0,0) -- (1,1) -- (2,2) -- (3,1) -- (4,2) -- (5,1) -- (6,0);
\draw[hl] (0,0) -- (1,-1) -- (2,0) -- (3,1) -- (4,0) -- (5,-1) -- (6,0);
\foreach \x/\y in {0/0,6/0} {\node[dot] at (\x,\y) {};}
\node[lab,tick,anchor=west] at (6.2,-1) {$y=-1$};
\end{tikzpicture}
\end{center}
```

@exm-catalan-numbers-1: a balanced path (solid) and a bad one (highlighted) that touches $y=-1$. Reflecting the bad path up to its first touch gives the bijection of the proof.

:::

*Computing.* For large $n$ compute $\binom{2n}{n}-\binom{2n}{n+1}$ modulo a prime $p>2n$ from tables of factorials (@prp-binomial-mod-prime).

*A given beginning.* Suppose the first $k$ of the $2n$ brackets are fixed. If a closing bracket is ever one too many, there is no completion. Otherwise let $h\ge0$ be the number of open brackets that are left. The other $m=2n-k$ steps form a path from height $h$ down to $0$ that stays at or above $0$. Read backwards it is a path from $0$ up to $h$, so by @thm-catalan there are
$$\binom m{(m+h)/2}-\binom m{(m+h)/2+1}$$
completions, and none if $h>m$ or if $2n$ is odd.

*Other objects.* $C_n$ also counts the binary trees with $n$ nodes, the triangulations of a convex polygon with $n+2$ corners, and the lattice paths that stay on one side of the diagonal (@sec-math-combinatorics-foundations-catalan-interpretations).
