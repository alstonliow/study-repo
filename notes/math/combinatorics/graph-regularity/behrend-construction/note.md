---
title: "Behrend's Construction of Large 3-AP-Free Sets"
sources: [mit18225-2.5]
requires: [math/combinatorics/graph-regularity/roth-by-graph-regularity]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 2.5, in our own wording; proofs written out in steps. Coordinates are taken in {0,...,m-1} to avoid a carry in the base-2m expansion. -->

::: {#exm-stanley-sequence .example name="The greedy (Stanley) sequence"}

Adding $0,1,2,\dots$ one at a time whenever no $3$-AP is created gives $0,1,3,4,9,10,12,13,27,\dots$, the nonnegative integers whose ternary expansion has only the digits $0$ and $1$. Up to $3^k$ this gives a $3$-AP-free set of size $2^k=(3^k)^{\log_32}$, a polynomial density $N^{0.63\ldots}$.

:::

::: {#thm-behrend .theorem name="Behrend's construction"}

There is an absolute constant $C>0$ such that for every positive integer $N$ there is a $3$-AP-free set $A\subseteq[N]$ with
$$
|A|\ge N\,e^{-C\sqrt{\log N}}.
$$

:::

::: {.proof}

1. Let $m,d$ be positive integers to be chosen. For $L\ge0$ let $X_L=\{x\in\{0,\dots,m-1\}^d:x_1^2+\dots+x_d^2=L\}$, the lattice points of the cube on a sphere. The possible values of $L$ lie in $\{0,\dots,d(m-1)^2\}$, so by pigeonhole some $L$ has $|X_L|\ge m^d/(dm^2)$.

2. $X_L$ is $3$-AP-free in $\mathbb Z^d$: if $x+z=2y$ with $x,y,z\in X_L$, then $|y|^2=\bigl|\tfrac{x+z}2\bigr|^2=\tfrac{|x|^2+|z|^2}{2}-\tfrac{|x-z|^2}{4}=L-\tfrac{|x-z|^2}4$, which equals $L$ only if $x=z$ (strict convexity of the Euclidean ball).

3. Define $\varphi(x)=\sum_{i=1}^dx_i(2m)^{i-1}$. All digits are in $\{0,\dots,m-1\}$, so $\varphi$ is injective, and for $x,y,z$ in the cube, $x+z=2y$ if and only if $\varphi(x)+\varphi(z)=2\varphi(y)$: all the digit sums $x_i+z_i$ and $2y_i$ are at most $2m-2<2m$, so no carries occur in base $2m$.

4. Hence $\varphi(X_L)$ is a $3$-AP-free subset of $\{0,\dots,(2m)^d-1\}$ of size at least $m^d/(dm^2)$. Shifting by one puts it in $[(2m)^d]$.

5. Take $m=\lfloor e^{\sqrt{\log N}}/2\rfloor$ and $d=\lfloor\sqrt{\log N}\rfloor$. Then $(2m)^d\le e^{d\sqrt{\log N}}\le N$, and $m^d/(dm^2)\ge Ne^{-C\sqrt{\log N}}$ for an absolute constant $C$ (for small $N$ take a single element). $\blacksquare$

:::

::: {#fig-behrend-construction-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \foreach \x in {0,...,6} { \foreach \y in {0,...,6} { \node[dot] at (\x*0.45,\y*0.45) {}; } }
  \draw[emph] (0,0) circle (2.25);
  \node[hl dot] at (2.25,0) {}; \node[hl dot] at (1.8,1.35) {}; \node[hl dot] at (1.35,1.8) {}; \node[hl dot] at (0,2.25) {};
  \node[lab] at (3.7,2.9) {sphere $|x|^2=L$};
\end{tikzpicture}
\end{center}
```

Lattice points on a circle (a sphere in two dimensions): no one of three collinear points can be the midpoint of the other two

:::

::: {#cor-diamond-free-lower-bound .corollary name="Lower bound for the diamond-free lemma"}

For every $n\ge3$ there is an $n$-vertex graph with at least $n^2e^{-C\sqrt{\log n}}$ edges in which every edge lies in a unique triangle.

:::

::: {.proof}

1. In the proof of @thm-roth-finitary, a $3$-AP-free $A\subseteq[N]$ produces a graph on $6N+3$ vertices with $(6N+3)|A|$ edges in which every edge lies in a unique triangle.

2. Choose $N=\lfloor(n-3)/6\rfloor$ and $A$ from @thm-behrend, and add isolated vertices up to $n$. $\blacksquare$

:::

::: {#rmk-behrend-1 .remark name="Other consequences"}

The same graph shows that in the triangle removal lemma one cannot take $\delta=e^{-c(\log1/\varepsilon)^2}$ for small $c$, and the reduction of @prp-corners-imply-roth shows there are corner-free subsets of $[N]^2$ of size at least $N^2e^{-C\sqrt{\log N}}$. Behrend's construction has found surprising applications, for instance in fast matrix multiplication (Coppersmith–Winograd).

:::
