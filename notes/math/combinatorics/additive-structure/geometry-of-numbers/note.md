---
title: "Geometry of Numbers: Minkowski's Theorems"
sources: [mit18225-7.9]
requires: [math/combinatorics/additive-structure/bogolyubov-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 7.9, in our own wording. The proof of Minkowski's second theorem is given in outline (the lectures call it tricky and optional). -->

::: {#def-lattice-rn .definition name="Lattice and determinant"}

A *lattice* in $\mathbb R^d$ is $\Lambda=\mathbb Zv_1\oplus\dots\oplus\mathbb Zv_d$ for linearly independent $v_i$. A *fundamental parallelepiped* is $\{\sum x_iv_i:x_i\in[0,1)\}$; its translates by $\Lambda$ tile $\mathbb R^d$. The *determinant* $\det\Lambda=|\det(v_1\cdots v_d)|$ is its volume, independent of the basis.

:::

::: {#def-successive-minima .definition name="Successive minima"}

Let $K\subseteq\mathbb R^d$ be a centrally symmetric convex body. The $i$th successive minimum is $\lambda_i=\inf\{\lambda\ge0:\dim\operatorname{span}(\lambda K\cap\Lambda)\ge i\}$, i.e. the least $\lambda$ with $i$ linearly independent lattice vectors in $\lambda K$. A *directional basis* is a basis $b_1,\dots,b_d$ of $\mathbb R^d$ with $b_i\in\lambda_iK\cap\Lambda$. It need not generate $\Lambda$: for $\Lambda=\mathbb Z^8+\{0,v\}$, $v=\frac12(1,\dots,1)$, and $K$ the unit ball, $e_1,\dots,e_8$ is a directional basis but $v$ is not an integer combination of them.

:::

::: {#thm-blichfeldt .theorem name="Blichfeldt"}

If $K\subseteq\mathbb R^d$ is measurable with $\operatorname{vol}K>\det\Lambda$, there are distinct $x,y\in K$ with $x-y\in\Lambda$.

:::

::: {.proof}

Cut $K$ by the tiling $v+P$ ($v\in\Lambda$, $P$ a fundamental parallelepiped) and translate each piece back into $P$ by $-v$. Since $\operatorname{vol}K>\operatorname{vol}P$ two pieces overlap, giving $x\ne y$ in $K$ that differ by a lattice vector. $\blacksquare$

:::

::: {#thm-minkowski-first .theorem name="Minkowski's first theorem"}

If $K$ is centrally symmetric convex and $\operatorname{vol}K>2^d\det\Lambda$, then $K$ contains a nonzero lattice point.

:::

::: {.proof}

$\operatorname{vol}(\frac12K)>\det\Lambda$, so by @thm-blichfeldt there are distinct $x,y\in\frac12K$ with $x-y\in\Lambda$. Then $x-y$ is the midpoint of $2x$ and $-2y$, both in $K$, so $x-y\in K$ by symmetry and convexity. $\blacksquare$

:::

::: {#thm-minkowski-second .theorem name="Minkowski's second theorem"}

With successive minima $\lambda_1\le\dots\le\lambda_d$ of $K$ with respect to $\Lambda$, $\lambda_1\cdots\lambda_d\operatorname{vol}(K)\le2^d\det\Lambda$. It is tight for $K=\prod[-1/\lambda_i,1/\lambda_i]$ and $\Lambda=\mathbb Z^d$.

:::

::: {.proof}

Outline (the proof is delicate; $K$ is taken open).

1. Fix a directional basis $b_1,\dots,b_d$. For each $j$ let $\phi_j:K\to K$ send $x$ to the centre of mass of the slice of $K$ through $x$ parallel to $\operatorname{span}(b_1,\dots,b_{j-1})$ ($\phi_1=\mathrm{id}$), and put $\psi(x)=\sum_j\frac{\lambda_j-\lambda_{j-1}}2\phi_j(x)$, $\lambda_0=0$.

2. In coordinates $x=\sum x_ib_i$, $\psi(x)=\sum_i(\frac{\lambda_ix_i}2+\psi_i(x_{i+1},\dots,x_d))b_i$, so the Jacobian is triangular with diagonal $\lambda_i/2$ and $\operatorname{vol}\psi(K)=\frac{\lambda_1\cdots\lambda_d}{2^d}\operatorname{vol}K$.

3. For distinct $x,y\in K$ let $k$ be the largest index with $x_k\ne y_k$. Then $\psi(x)-\psi(y)\in(\sum_{j\le k}\frac{\lambda_j-\lambda_{j-1}}2)(\ldots)\subseteq\lambda_kK$ by symmetry and convexity, and its $b_k$-coordinate is $\lambda_k(x_k-y_k)/2\ne0$, so it is outside $\operatorname{span}(b_1..b_{k-1})$. Since $\lambda_kK\cap\Lambda\subseteq\operatorname{span}(b_1..b_{k-1})$ ($K$ open), $\psi(x)-\psi(y)\notin\Lambda$.

4. By Blichfeldt $\operatorname{vol}\psi(K)\le\det\Lambda$, hence $\lambda_1\cdots\lambda_d\operatorname{vol}K\le2^d\det\Lambda$. $\blacksquare$

:::

::: {#fig-geometry-of-numbers-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.8]
\foreach \i in {-3,...,3}{\foreach \j in {-2,...,2}{\node[dot] at ({\i*0.9+\j*0.35},{\j*0.8}) {};}}
\draw[hl] (0,0) ellipse (1.5 and 0.7);
\draw[->,emph] (0,0)--(0.9,0); \draw[->,emph] (0,0)--(0.35,0.8);
\node[tick] at (1.3,-0.2) {$b_1$}; \node[tick] at (0.05,0.7) {$b_2$};
\end{tikzpicture}
\end{center}
```

A lattice, a symmetric convex body $K$, and a directional basis $b_1,b_2$ (the first points reached as $K$ is dilated).

:::
