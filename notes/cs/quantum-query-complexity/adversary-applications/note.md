---
title: "Applications of the Adversary Bound: Composition and AND-OR Trees"
sources: [dewolfqc-12]
requires: [cs/quantum-query-complexity/adversary-upper-bound]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 12 (Applications; Perfect composition and AND-OR trees), in our own wording. Perfect composition is cited (Belovs–Lee). -->

A dual solution is hard to find in general, but small examples show how the construction yields algorithms, and the composition property gives optimal algorithms for formulas without having to compose bounded-error algorithms.

::: {#exm-adversary-or-algorithm .example name="OR with at most one 1-bit in $O(\sqrt N)$ queries"}

Let $\mathcal D=\{0^N,e_1,\dots,e_N\}$ and $f=\mathrm{OR}$. Take one-dimensional vectors $u_{0^Nj}=v_{0^Nj}=N^{-1/4}$ for all $j$, and $u_{e_kj}=v_{e_kj}=N^{1/4}$ if $j=k$ and $0$ otherwise.

1. Objective: for $x=0^N$, $\sum_ju_{xj}^2=N\cdot N^{-1/2}=\sqrt N$; for $x=e_k$ only $j=k$ contributes, $(N^{1/4})^2=\sqrt N$. So $A=\sqrt N$.

2. Constraints: for $x=0^N$, $y=e_k$ the only $j$ with $x_j\ne y_j$ is $k$ and $u_{xk}v_{yk}=N^{-1/4}N^{1/4}=1=[f(x)\ne f(y)]$. For $x=y$ the sum is empty, and for $x=e_k$, $y=e_l$ ($k\ne l$) every term has a factor $0$; both match $[f(x)\ne f(y)]=0$.

By @thm-adversary-upper-bound this yields a quantum algorithm with $O(\sqrt N)$ queries, as Grover's algorithm does.

:::

::: {#def-function-composition .definition name="Composition of Boolean functions"}

For $f:\{0,1\}^n\to\{0,1\}$ and $g:\{0,1\}^m\to\{0,1\}$ the composition $F=f\circ g^n$ on $N=nm$ bits is $F(x^1,\dots,x^n)=f(g(x^1),\dots,g(x^n))$ with $x^i\in\{0,1\}^m$.

:::

::: {#thm-perfect-composition .theorem name="Perfect composition of the adversary bound"}

$\mathrm{ADV}^\pm(f\circ g^n)=\mathrm{ADV}^\pm(f)\,\mathrm{ADV}^\pm(g)$ (cited). The upper bound is proved by combining dual solutions of $f$ and $g$ into a dual solution of $F$, the lower bound by combining primal solutions; no constant factors are lost.

:::

Because $\mathrm{ADV}^\pm$ equals the query complexity up to constants, the quantum query complexity of $f\circ g^n$ is, up to a constant, the product of those of $f$ and $g$ (@thm-adversary-upper-bound, @thm-generalized-adversary).

::: {#cor-and-or-tree .corollary name="AND-OR trees"}

The two-level AND-OR tree on $N=k^2$ bits has quantum query complexity $\Theta(\sqrt N)$.

:::

::: {.proof}

1. The $k$-bit $\mathrm{AND}$ and $\mathrm{OR}$ have query complexity, hence $\mathrm{ADV}^\pm$, $\Theta(\sqrt k)$ (@thm-or-lower-bound, Grover).

2. By @thm-perfect-composition, $\mathrm{ADV}^\pm(\mathrm{AND}_k\circ\mathrm{OR}_k^k)=\Theta(\sqrt k)\cdot\Theta(\sqrt k)=\Theta(k)=\Theta(\sqrt N)$. $\square$

:::

::: {#fig-adversary-applications-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (r) at (3,3) {AND};
\foreach \i/\x in {1/0,2/2,3/4,4/6} { \node[box] (o\i) at (\x,1.5) {OR}; \draw (r) -- (o\i);
  \foreach \d/\e in {-0.45/a,0.45/b} { \node[small vertex] (l\i\e) at (\x+\d,0) {}; \draw (o\i) -- (l\i\e); } }
\node[lab, anchor=west] at (7.2,1.5) {$\mathrm{ADV}^\pm=\Theta(\sqrt k)$ each};
\node[lab, anchor=west] at (7.2,0.7) {$\Rightarrow\Theta(k)=\Theta(\sqrt N)$};
\end{tikzpicture}
\end{center}
```

The two-level AND-OR tree on $N=k^2$ leaves (here $k=4$ blocks drawn with two leaves each): perfect composition multiplies the two $\Theta(\sqrt k)$ values.

:::

This avoids the problem that the error probabilities of a bounded-error subroutine inside another bounded-error algorithm accumulate: the reasoning is done for $\mathrm{ADV}^\pm$ and translated into an algorithm at the end. A matching bound for the approximate degree, by contrast, was only found in 2013 (@exm-adversary-and-or).

A subtler use of composition gives an algorithm for *game trees*. A two-player game such as chess is a multilevel unbalanced AND-OR tree: white's turn is an OR over the moves, black's turn an AND, and the leaves record whether white wins. The value at the root says whether white can force a win. A quantum algorithm evaluates such a tree with roughly $\sqrt N$ queries to the $N$ leaf values (Reichardt; Ambainis et al.), whereas classically nearly all $N$ leaves have to be inspected unless the fan-out is very small (Saks–Wigderson).
