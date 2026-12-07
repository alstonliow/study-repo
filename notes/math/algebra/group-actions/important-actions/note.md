---
title: "Left Multiplication, Coset Action and Conjugation"
sources: [camia-groups-5]
requires: [math/algebra/group-actions/orbit-stabilizer-theorem]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Sections 5.3-5.4, in our own wording; proofs written out in steps. -->

Three actions of a group on itself or on its cosets turn every group into a group of permutations and give the notions of centre and conjugacy class.

::: {#thm-group-cayley .theorem name="Cayley's theorem"}

Every group $G$ acts faithfully on itself by left multiplication $g\cdot x=gx$. Hence every finite group of order $n$ is isomorphic to a subgroup of $S_n$.

:::

::: {.proof}

1. $e\cdot x=x$ and $g\cdot(h\cdot x)=g(hx)=(gh)x$, so this is an action, and it is transitive since $x=(xy^{-1})\cdot y$.

2. If $g\cdot x=x$ for some (hence all) $x$ then $gx=x$, so $g=e$: the kernel is trivial.

3. Thus $G\to\operatorname{Sym}(G)$ is injective (@prp-action-homomorphism) and $G$ is isomorphic to its image; for $|G|=n$, $\operatorname{Sym}(G)\cong S_n$.

:::

::: {#prp-coset-action .proposition name="Action on cosets"}

For $H\le G$, $G$ acts on the set $G/H$ of left cosets by $g\cdot xH=gxH$. The action is transitive, and the stabilizer of $H$ is $H$. If $|G:H|=n$, it gives a homomorphism $G\to S_n$ whose kernel lies in $H$.

:::

::: {.proof}

1. Well defined: $xH=yH$ implies $gxH=gyH$ since $(gx)^{-1}gy=x^{-1}y\in H$. The axioms follow as for left multiplication.

2. Transitive: $gH=g\cdot H$. Stabilizer: $g\cdot H=H\iff g\in H$.

3. The kernel is contained in $G_H=H$.

:::

::: {#def-conjugation .definition name="Conjugation, centralizer, centre"}

$G$ acts on itself by *conjugation* $g\cdot x=gxg^{-1}$ (check: $g\cdot(h\cdot x)=ghxh^{-1}g^{-1}=(gh)\cdot x$). The orbit of $x$ is its *conjugacy class* $\operatorname{ccl}(x)$; the stabilizer is the *centralizer* $C_G(x)=\{g:gx=xg\}$. The kernel is the *centre* $Z(G)=\{g:gx=xg\ \forall x\}$.

:::

::: {#prp-conjugation-facts .proposition name="Conjugacy classes"}

1. $|\operatorname{ccl}(x)|=|G:C_G(x)|=|G|/|C_G(x)|$ for finite $G$.
2. $x\in Z(G)\iff\operatorname{ccl}(x)=\{x\}$, and $Z(G)\trianglelefteq G$.
3. A subgroup is normal iff it is a union of conjugacy classes (of $G$).
4. Conjugate elements have the same order.

:::

::: {.proof}

1. This is @thm-orbit-stabilizer for the conjugation action.

2. $gxg^{-1}=x$ for all $g$ iff $x$ commutes with everything; $Z(G)$ is the kernel of the action, hence normal.

3. $N\trianglelefteq G$ iff $gng^{-1}\in N$ for all $g,n$ (@prp-normal-equivalences), i.e. $\operatorname{ccl}(n)\subseteq N$ for every $n\in N$.

4. $(gxg^{-1})^k=gx^kg^{-1}$, which is $e$ iff $x^k=e$.

:::

::: {#fig-important-actions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (G) at (0,0) {$G$};
\node[box] (A) at (4,1.1) {left multiplication on $G$};
\node[box] (B) at (4,0) {cosets $G/H$};
\node[box] (C) at (4,-1.1) {conjugation on $G$};
\node[box] (a) at (8.6,1.1) {Cayley: $G\hookrightarrow S_{|G|}$};
\node[box] (b) at (8.6,0) {$G\to S_{|G:H|}$};
\node[box] (c) at (8.6,-1.1) {centre, classes};
\foreach \s in {A,B,C}{\draw[->, emph] (G) -- (\s);}
\draw[->, emph] (A)--(a); \draw[->, emph] (B)--(b); \draw[->, emph] (C)--(c);
\end{tikzpicture}
\end{center}
```

Three actions and what they yield.

:::

::: {#prp-simple-index-bound .proposition name="Subgroups of simple groups"}

Let $G$ be a finite simple group with $|G|>2$ and $H\le G$ of index $n>1$. Then $|G|\le n!/2$.

:::

::: {.proof}

1. The coset action gives $\varphi\colon G\to S_n$ with $\ker\varphi\trianglelefteq G$ and $\ker\varphi\le H\ne G$. As $G$ is simple, $\ker\varphi=\{e\}$, so $G\cong\operatorname{im}\varphi\le S_n$.

2. Consider $\operatorname{sgn}\circ\varphi\colon G\to\{\pm1\}$. Its kernel $K$ is normal, so $K=\{e\}$ or $G$. If $K=\{e\}$, then $G$ embeds in $\{\pm1\}$ and $|G|\le2$, excluded.

3. So $K=G$: $\operatorname{im}\varphi\le A_n$ and $|G|\le|A_n|=n!/2$.

:::
