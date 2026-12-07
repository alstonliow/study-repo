---
title: "Möbius Maps: Three Points and Circles"
sources: [camia-groups-10]
requires: [math/algebra/geometric-groups/mobius-group]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Section 10.3, in our own wording; proofs written out in steps. -->

A Möbius map is pinned down by where it sends three points, and it carries circles and lines to circles and lines.

::: {#prp-mobius-three-transitive .proposition name="Sharply three-transitive"}

For distinct $z_1,z_2,z_3$ and distinct $w_1,w_2,w_3$ in $\mathbb C_\infty$ there is exactly one Möbius map $f$ with $f(z_i)=w_i$.

:::

::: {.proof}

1. Existence: the map
$$g(z)=\frac{(z-z_2)(z_3-z_1)}{(z-z_1)(z_3-z_2)}$$
is Möbius (its determinant is non-zero since the $z_i$ are distinct) and sends $z_1\mapsto\infty$, $z_2\mapsto0$, $z_3\mapsto1$; if some $z_i=\infty$, delete the factors containing it. Let $h$ do the same for the $w_i$. Then $h^{-1}g(z_i)=w_i$.

2. Uniqueness: if $f_1,f_2$ both do it, then $f_2^{-1}f_1$ fixes three points, so it is the identity by @prp-mobius-fixed-points.

:::

::: {#prp-mobius-circles .proposition name="Circles and lines go to circles and lines"}

A circle or line in $\mathbb C$ is the set $\{z:Az\bar z+\bar Bz+B\bar z+C=0\}$ with $A,C\in\mathbb R$ ($A=0$ gives a line). Möbius maps send circles and lines to circles and lines.

:::

::: {.proof}

1. By @prp-mobius-generators it suffices to check dilations/rotations and translations (clear: they preserve the family of circles and lines) and inversion.

2. For $w=1/z$, substitute $z=1/w$ and multiply by $w\bar w$: $Az\bar z+\bar Bz+B\bar z+C=0$ becomes $Cw\bar w+Bw+\bar B\bar w+A=0$, again of the same form with real coefficients.

:::

::: {#fig-mobius-action-on-points-and-circles-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[faint] (-2.6,0)--(2.6,0); \node[lab, right] at (2.6,0) {$\mathbb R$};
\foreach \x in {-1.6,0,1.6}{\node[dot] at (\x,0) {};}
\node[lab, below] at (-1.6,0) {$\infty$}; \node[lab, below] at (0,0) {$0$}; \node[lab, below] at (1.6,0) {$1$};
\draw[->, emph] (3.4,0.3)--(5.0,0.3) node[midway, above] {$f$};
\begin{scope}[xshift=8cm]
\draw[hl] (0,0) circle (1.1);
\node[dot] at (1.1,0) {}; \node[lab, right] at (1.1,0) {$1$};
\node[dot] at (-1.1,0) {}; \node[lab, left] at (-1.1,0) {$-1$};
\node[dot] at (0,-1.1) {}; \node[lab, below] at (0,-1.1) {$-i$};
\node[dot] at (0,0) {}; \node[lab, above] at (0,0.05) {$0$};
\end{scope}
\end{tikzpicture}
\end{center}
```

$f(z)=\frac{z-i}{z+i}$ sends the real line (a circle through $\infty$) to the unit circle, with $f(\infty)=1$, $f(0)=-1$, $f(1)=-i$, and $f(i)=0$.

:::

::: {#exm-mobius-real-line .example name="The real line under $f(z)=\frac{z-i}{z+i}$"}

The real line is the circle through $\infty,0,1$, which $f$ sends to $1,-1,-i$; the unique circle through these is $|w|=1$. The upper half plane maps to one side of it; since $f(i)=0$ lies inside, it maps onto the open unit disc.

:::
