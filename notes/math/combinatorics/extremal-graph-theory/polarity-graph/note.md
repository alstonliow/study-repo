---
title: "C4-Free Graphs: the Polarity Graph"
sources: [mit18225-1.10]
requires: [math/combinatorics/extremal-graph-theory/kovari-sos-turan, math/discrete/polynomials/finite-fields]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 1.10, in our own wording; proofs written out in steps. -->

::: {#thm-prime-gaps .theorem name="Large gaps between primes"}

The largest prime at most $N$ is $N-o(N)$.

:::

<!-- Quoted without proof (follows from the prime number theorem; Bertrand's postulate already suffices for the lower bounds in this branch up to a constant factor). -->

::: {#thm-polarity-graph .theorem name="Dense $C_4$-free graphs"}

For all $n$, $\operatorname{ex}(n,K_{2,2})\ge\bigl(\tfrac12-o(1)\bigr)n^{3/2}$. Together with @thm-kst, $\operatorname{ex}(n,C_4)=\Theta(n^{3/2})$.

:::

::: {.proof}

1. Let $p$ be the largest prime with $p^2-1\le n$; by @thm-prime-gaps $p=(1-o(1))\sqrt n$.

2. Let $G$ have vertex set $\mathbb F_p^2\setminus\{(0,0)\}$, joining $(x,y)$ and $(a,b)$ when $ax+by=1$ in $\mathbb F_p$. The relation is symmetric.

3. Two distinct vertices $(a,b)$, $(a',b')$ have at most one common neighbour: a common neighbour solves $ax+by=1$ and $a'x+b'y=1$, two distinct lines in the plane (they cannot coincide as $(a,b)\ne(a',b')$), which meet in at most one point. So $G$ is $K_{2,2}$-free.

4. A vertex $(a,b)\ne(0,0)$ has exactly $p$ solutions $(x,y)$ of $ax+by=1$; one of them may be itself. So every degree is $p$ or $p-1$, and $e(G)\ge(p^2-1)(p-1)/2=(\tfrac12-o(1))n^{3/2}$. $\blacksquare$

:::

::: {#fig-polarity-graph-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.55cm,y=0.55cm]
  \foreach \i in {0,...,4} { \foreach \j in {0,...,4} { \node[dot] at (\i,\j) {}; } }
  \draw[hl] (0,1) -- (4,1);
  \draw[emph] (0,0) -- (4,4);
  \node[hl dot] at (1,1) {};
  \node[lab,right] at (4.3,1) {line $\ell$};
  \node[lab,right] at (4.3,4) {line $\ell'$};
\end{tikzpicture}
\end{center}
```

Two distinct lines in $\mathbb F_p^2$ share at most one point (here the grid is only schematic, with $p=5$): hence a point–line incidence graph has no $4$-cycle

:::

::: {#rmk-polarity-graph-1 .remark name="Point–line incidences"}

The graph above is a *polarity graph*: it uses one set of vertices both as points and as lines $\{(x,y):ax+by=1\}$. The same idea with two disjoint copies, points and lines of $\mathbb F_p^2$, gives a $C_4$-free bipartite graph with about $p^3$ edges. The analogous construction over $\mathbb R$ fails by the Szemerédi–Trotter theorem.

:::
