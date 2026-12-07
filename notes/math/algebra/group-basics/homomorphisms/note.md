---
title: "Group Homomorphisms, Kernels and Images"
sources: [camia-groups-1]
requires: [math/algebra/group-basics/groups-and-subgroups, math/discrete/functions/injections-surjections-bijections]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Section 1.2, in our own wording; proofs written out in steps. -->

Arbitrary functions between groups ignore the operations; the maps worth studying are the ones that respect them.

::: {#def-group-homomorphism .definition name="Homomorphism and isomorphism"}

Let $(G,*)$ and $(H,\times)$ be groups. A map $f\colon G\to H$ is a *homomorphism* if
$$f(g_1*g_2)=f(g_1)\times f(g_2)\qquad\text{for all }g_1,g_2\in G.$$
An *isomorphism* is a bijective homomorphism; $G$ and $H$ are *isomorphic*, $G\cong H$, if one exists. Isomorphic groups are regarded as the same.

:::

::: {#exm-homomorphism-examples .example name="Homomorphisms"}

- $\exp\colon(\mathbb R,+)\to(\mathbb R_{>0},\times)$ is an isomorphism.
- $a\mapsto e^{i\pi a/2}$ is an isomorphism from $(\mathbb Z_4,+)$ onto $\{1,i,-1,-i\}$.
- $\det\colon\mathrm{GL}_2(\mathbb R)\to\mathbb R^{*}$ is a homomorphism, by $\det(AB)=\det A\det B$.
- $x\mapsto 2x$ is an isomorphism $\mathbb Z\to2\mathbb Z$, and the inclusion $\mathbb Z\to\mathbb Q$ is a homomorphism.

:::

::: {#prp-homomorphism-basics .proposition name="Basic properties"}

Let $f\colon G\to H$ be a homomorphism. Then (1) $f(e_G)=e_H$; (2) $f(a^{-1})=f(a)^{-1}$; (3) composites of homomorphisms are homomorphisms; (4) the inverse of an isomorphism is an isomorphism.

:::

::: {.proof}

1. $f(e_G)=f(e_Ge_G)=f(e_G)^2$; multiplying by $f(e_G)^{-1}$ gives $e_H=f(e_G)$.

2. $e_H=f(aa^{-1})=f(a)f(a^{-1})$, so $f(a^{-1})$ is the inverse of $f(a)$ by uniqueness.

3. $g(f(ab))=g(f(a)f(b))=g(f(a))\,g(f(b))$.

4. If $f$ is an isomorphism and $x=f(a)$, $y=f(b)$, then $f^{-1}(xy)=f^{-1}(f(ab))=ab=f^{-1}(x)f^{-1}(y)$; $f^{-1}$ is bijective.

:::

::: {#def-group-kernel-image .definition name="Kernel and image"}

For a homomorphism $f\colon G\to H$,
$$\ker f=\{g\in G: f(g)=e_H\},\qquad \operatorname{im}f=f(G)=\{f(g):g\in G\}.$$

:::

::: {#prp-kernel-image-subgroups .proposition name="Kernel and image are subgroups"}

$\ker f\le G$ and $\operatorname{im}f\le H$. Moreover $aka^{-1}\in\ker f$ for all $a\in G$, $k\in\ker f$.

:::

::: {.proof}

1. Both contain the identity, so are non-empty.

2. If $b_i=f(a_i)\in\operatorname{im}f$, then $b_1b_2^{-1}=f(a_1a_2^{-1})\in\operatorname{im}f$.

3. If $k_1,k_2\in\ker f$, then $f(k_1k_2^{-1})=f(k_1)f(k_2)^{-1}=e$.

4. For the last claim, $f(aka^{-1})=f(a)\,e\,f(a)^{-1}=e$.

:::

::: {#fig-homomorphisms-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[regionA] (-3.2,-1.3) rectangle (-0.4,1.3);
\draw[regionB] (0.8,-1.3) rectangle (3.6,1.3);
\node[lab] at (-1.8,1.05) {$G$}; \node[lab] at (2.2,1.05) {$H$};
\draw[regionC] (-2.9,-1.0) rectangle (-1.5,0.5); \node[lab] at (-2.2,-0.25) {$\ker f$};
\draw[regionC] (1.1,-0.4) rectangle (3.3,0.6); \node[lab] at (2.2,0.1) {$\operatorname{im}f$};
\node[dot] (e) at (1.6,-0.9) {}; \node[lab, right] at (e) {$e_H$};
\draw[->, hl] (-2.2,-0.7) -- (e);
\draw[->, emph] (-0.9,0.4) -- (1.6,0.2);
\node[lab] at (0.2,0.7) {$f$};
\end{tikzpicture}
\end{center}
```

The kernel is everything sent to $e_H$; the image is a subgroup of $H$.

:::

::: {#prp-injective-iff-trivial-kernel .proposition name="Injective and surjective"}

A homomorphism $f\colon G\to H$ is surjective iff $\operatorname{im}f=H$, and injective iff $\ker f=\{e\}$.

:::

::: {.proof}

1. Surjectivity is the definition of the image.

2. If $f$ is injective and $f(g)=e=f(e)$, then $g=e$.

3. If $\ker f=\{e\}$ and $f(a)=f(b)$, then $f(ab^{-1})=f(a)f(b)^{-1}=e$, so $ab^{-1}=e$ and $a=b$.

:::

Normal subgroups, which are exactly the subgroups that arise as kernels, are studied in @sec-math-algebra-cosets-and-quotients-normal-subgroups-and-quotients.
