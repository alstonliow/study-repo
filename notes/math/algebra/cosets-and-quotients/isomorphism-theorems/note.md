---
title: "The First Isomorphism Theorem"
sources: [camia-groups-4]
requires: [math/algebra/cosets-and-quotients/normal-subgroups-and-quotients]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Section 4.3, in our own wording; proofs written out in steps. -->

A homomorphism identifies exactly the elements that differ by its kernel; so its image is a quotient of its source.

::: {#thm-first-isomorphism .theorem name="First isomorphism theorem"}

Let $f\colon G\to H$ be a homomorphism. Then $\ker f\trianglelefteq G$, $\operatorname{im}f\le H$, and
$$G/\ker f\;\cong\;\operatorname{im}f,\qquad gK\mapsto f(g)\quad(K=\ker f).$$
In particular, for finite $G$, $|G|=|\ker f|\cdot|\operatorname{im}f|$.

:::

::: {.proof}

1. $K=\ker f$ is normal and $\operatorname{im} f$ is a subgroup by @prp-kernel-image-subgroups and @prp-normal-equivalences.

2. Well defined: $g_1K=g_2K\iff g_2^{-1}g_1\in K\iff f(g_2)^{-1}f(g_1)=e\iff f(g_1)=f(g_2)$. This also shows the map $\Phi(gK)=f(g)$ is injective.

3. Homomorphism: $\Phi(g_1Kg_2K)=\Phi(g_1g_2K)=f(g_1g_2)=f(g_1)f(g_2)$.

4. Surjective onto $\operatorname{im}f$ by definition. Hence $\Phi$ is an isomorphism $G/K\to\operatorname{im}f$.

5. The order formula is Lagrange applied to $G\ge K$ (@thm-lagrange).

:::

::: {#fig-isomorphism-theorems-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (G) at (0,0) {$G$};
\node[box] (Q) at (3,-1.6) {$G/\ker f$};
\node[box] (H) at (6,0) {$\operatorname{im}f\le H$};
\draw[->, emph] (G) -- node[edge label, above] {$f$} (H);
\draw[->, emph] (G) -- node[edge label, left] {$\pi$} (Q);
\draw[->, hl] (Q) -- node[edge label, right] {$\cong$} (H);
\end{tikzpicture}
\end{center}
```

$f$ factors as the quotient map $\pi$ followed by an isomorphism onto the image.

:::

::: {#exm-isomorphism-examples .example name="Applications"}

1. $\det\colon\mathrm{GL}_n(F)\to F^{\times}$ is onto with kernel $\mathrm{SL}_n(F)$, so $\mathrm{GL}_n(F)/\mathrm{SL}_n(F)\cong F^{\times}$.
2. $\operatorname{sgn}\colon S_n\to\{\pm1\}$ gives $S_n/A_n\cong C_2$.
3. $\mathbb Z\to\mathbb Z_n$, $k\mapsto k\bmod n$, is onto with kernel $n\mathbb Z$, so $\mathbb Z/n\mathbb Z\cong\mathbb Z_n$.
4. $\mathbb R\to S^1$, $t\mapsto e^{2\pi it}$, is onto with kernel $\mathbb Z$, so $\mathbb R/\mathbb Z\cong S^1$.
5. If $G$ is simple, every homomorphism out of $G$ is trivial or injective, since its kernel is $G$ or $\{e\}$.

:::

::: {#cor-hom-from-cyclic .corollary name="Homomorphisms from a quotient"}

A homomorphism $f\colon G\to H$ with $N\le\ker f$, $N\trianglelefteq G$, factors through $G/N$: there is a unique homomorphism $\bar f\colon G/N\to H$ with $\bar f(gN)=f(g)$.

:::

::: {.proof}

1. Define $\bar f(gN)=f(g)$. If $gN=g'N$ then $g^{-1}g'\in N\subseteq\ker f$, so $f(g)=f(g')$: well defined.

2. $\bar f(gNg'N)=f(gg')=f(g)f(g')$, so it is a homomorphism; uniqueness is clear since $\bar f\circ\pi=f$.

:::
