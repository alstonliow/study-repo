---
title: "Cross-Ratios and the Projective Line"
sources: [camia-groups-10, camia-groups-11]
requires: [math/algebra/geometric-groups/mobius-action-on-points-and-circles]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Sections 10.4 and 11 (the latter non-examinable), in our own wording; proofs written out in steps. -->

The cross-ratio of four points is the one number a Möbius map cannot change; it also tells when four points lie on a circle.

::: {#def-cross-ratio .definition name="Cross-ratio"}

For distinct $z_1,z_2,z_3,z_4\in\mathbb C_\infty$ let $g$ be the Möbius map with $z_1\mapsto\infty$, $z_2\mapsto0$, $z_3\mapsto1$. The *cross-ratio* is $[z_1,z_2,z_3,z_4]=g(z_4)$, that is
$$[z_1,z_2,z_3,z_4]=\frac{z_4-z_2}{z_4-z_1}\cdot\frac{z_3-z_1}{z_3-z_2}$$
(terms containing $\infty$ are dropped). In particular $[\infty,0,1,\lambda]=\lambda$.

:::

::: {#thm-cross-ratio-invariant .theorem name="Invariance of the cross-ratio"}

If $f\in M$, then $[f(z_1),f(z_2),f(z_3),f(z_4)]=[z_1,z_2,z_3,z_4]$. Conversely, distinct $z_i$ and distinct $w_i$ are related by a Möbius map with $f(z_i)=w_i$ if and only if their cross-ratios are equal.

:::

::: {.proof}

1. Let $g$ be the map defining $[z_1,z_2,z_3,z_4]=\lambda=g(z_4)$.

2. Then $gf^{-1}$ sends $f(z_1)\mapsto\infty$, $f(z_2)\mapsto0$, $f(z_3)\mapsto1$ and $f(z_4)\mapsto g(z_4)=\lambda$, so $[f(z_1),\dots,f(z_4)]=\lambda$.

3. Conversely, if the cross-ratios agree, let $g,h$ be the normalising maps for $(z_i)$ and $(w_i)$; both send the fourth point to the same $\lambda$, so $f=h^{-1}g$ satisfies $f(z_i)=w_i$ for $i=1,\dots,4$.

:::

::: {#fig-cross-ratios-and-projective-line-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \a/\n in {200/1,100/2,20/3,300/4}{\node[small vertex] (z\n) at (\a:1.2) {$z_\n$};}
\draw[faint] (0,0) circle (1.2);
\draw[->, emph] (2.0,0)--(3.6,0) node[midway, above] {$g$};
\draw[faint] (4.0,0)--(8.2,0);
\node[dot] at (4.6,0) {}; \node[lab, below] at (4.6,0) {$\infty$};
\node[dot] at (5.6,0) {}; \node[lab, below] at (5.6,0) {$0$};
\node[dot] at (6.6,0) {}; \node[lab, below] at (6.6,0) {$1$};
\node[dot] at (7.5,0) {}; \node[lab, below] at (7.5,0) {$\lambda$};
\end{tikzpicture}
\end{center}
```

The normalising map $g$ sends $z_1,z_2,z_3$ to $\infty,0,1$; the cross-ratio is the image of $z_4$. Four points on a circle go to a line, so $\lambda$ is real.

:::

::: {#cor-concyclic-cross-ratio .corollary name="Concyclic points"}

Four distinct points of $\mathbb C_\infty$ lie on a common circle or line if and only if $[z_1,z_2,z_3,z_4]\in\mathbb R$.

:::

::: {.proof}

1. Let $C$ be the circle/line through $z_1,z_2,z_3$, and $g$ as in the definition. $g(C)$ is a circle/line (@prp-mobius-circles) through $\infty,0,1$, i.e. $\mathbb R\cup\{\infty\}$.

2. Since $g$ is a bijection, $z_4\in C$ iff $g(z_4)\in\mathbb R\cup\{\infty\}$; and $g(z_4)\ne\infty$ as $z_4\ne z_1$.

:::

::: {#lem-cross-ratio-symmetry .lemma name="Double transpositions"}

$[z_1,z_2,z_3,z_4]=[z_2,z_1,z_4,z_3]=[z_3,z_4,z_1,z_2]=[z_4,z_3,z_2,z_1]$.

:::

::: {.proof}

Substitute into the formula of @def-cross-ratio: for $[z_2,z_1,z_4,z_3]$ the formula gives $\frac{(z_3-z_1)(z_4-z_2)}{(z_3-z_2)(z_4-z_1)}$, the same expression with the factors rearranged; the other two are checked the same way.

:::

::: {#def-projective-line .definition name="Projective line"}

(Non-examinable.) $\mathrm{GL}_2(\mathbb C)$ acts on the set of $1$-dimensional subspaces $\langle v\rangle$ of $\mathbb C^2$ by $A\langle v\rangle=\langle Av\rangle$ (well defined, since $\langle\lambda v\rangle=\langle v\rangle$). The line $\langle(z_1,z_2)^{\mathsf T}\rangle$ corresponds to $z_1/z_2\in\mathbb C_\infty$, and under this bijection the action of $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ is $z\mapsto\frac{az+b}{cz+d}$, because $A\binom z1=\binom{az+b}{cz+d}$. The kernel of the action is the scalar matrices $Z$, so the action of $M$ on $\mathbb C_\infty$ is the action of $\mathrm{GL}_2(\mathbb C)/Z$ on the projective line.

:::
