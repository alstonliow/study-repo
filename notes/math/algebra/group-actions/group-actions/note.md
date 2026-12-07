---
title: "Group Actions"
sources: [camia-groups-5]
requires: [math/algebra/symmetric-groups/permutation-cycles-and-order, math/algebra/cosets-and-quotients/normal-subgroups-and-quotients]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Section 5.1, in our own wording; proofs written out in steps. -->

Groups arise as symmetries of something; an action records how a group moves the points of a set.

::: {#def-group-action .definition name="Group action"}

An *action* of a group $G$ on a set $X$ is a map $G\times X\to X$, $(g,x)\mapsto g\cdot x$, such that
$$e\cdot x=x,\qquad g\cdot(h\cdot x)=(gh)\cdot x\qquad\text{for all }g,h\in G,\ x\in X.$$

:::

::: {#prp-action-homomorphism .proposition name="Actions are homomorphisms to a symmetric group"}

An action of $G$ on $X$ is the same as a homomorphism $\varphi\colon G\to\operatorname{Sym}(X)$ (the group of bijections of $X$), via $\varphi(g)(x)=g\cdot x$.

:::

::: {.proof}

1. Given an action, each $\varphi(g)$ is a bijection with inverse $\varphi(g^{-1})$, because $g^{-1}\cdot(g\cdot x)=(g^{-1}g)\cdot x=x$ and likewise in the other order.

2. $\varphi(gh)(x)=(gh)\cdot x=g\cdot(h\cdot x)=(\varphi(g)\circ\varphi(h))(x)$, so $\varphi$ is a homomorphism.

3. Conversely, given a homomorphism $\varphi$, define $g\cdot x=\varphi(g)(x)$; $\varphi(e)=\mathrm{id}$ and $\varphi(gh)=\varphi(g)\varphi(h)$ give the two axioms.

:::

::: {#def-faithful-action .definition name="Kernel and faithful actions"}

The *kernel* of the action is $\ker\varphi=\{g:g\cdot x=x\ \forall x\in X\}$, a normal subgroup of $G$. The action is *faithful* if $\ker\varphi=\{e\}$, i.e. $\varphi$ is injective.

:::

::: {#def-orbit .definition name="Orbit and transitivity"}

The *orbit* of $x\in X$ is $\operatorname{orb}(x)=\{g\cdot x:g\in G\}$. The action is *transitive* if there is only one orbit.

:::

::: {#prp-orbits-partition .proposition name="Orbits partition $X$"}

The orbits of an action are the classes of the equivalence relation $x\sim y\iff y=g\cdot x$ for some $g$; so they partition $X$.

:::

::: {.proof}

1. Reflexive: $x=e\cdot x$. Symmetric: $y=g\cdot x$ gives $x=g^{-1}\cdot y$. Transitive: $y=g\cdot x$ and $z=h\cdot y$ give $z=(hg)\cdot x$.

2. The class of $x$ is its orbit.

:::

::: {#fig-group-actions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[regionA] (0,0) ellipse (1.1 and 0.9); \draw[regionB] (3,0) ellipse (0.8 and 0.9); \draw[regionC] (5.4,0) ellipse (0.5 and 0.9);
\foreach \x/\y in {-0.5/0.3,0.4/0.4,0.1/-0.4,-0.4/-0.3}{\node[dot] at (\x,\y) {};}
\draw[->, emph] (-0.5,0.3) to[bend left] (0.4,0.4); \draw[->, emph] (0.4,0.4) to[bend left] (0.1,-0.4);
\foreach \x/\y in {2.8/0.3,3.3/-0.3,2.7/-0.4}{\node[dot] at (\x,\y) {};}
\node[dot] at (5.4,0) {};
\node[lab] at (0,-1.3) {orbit}; \node[lab] at (3,-1.3) {orbit}; \node[lab] at (5.4,-1.3) {fixed point};
\end{tikzpicture}
\end{center}
```

An action splits $X$ into orbits; a point whose orbit is a single point is fixed by all of $G$.

:::

::: {#exm-action-examples .example name="Examples"}

1. $D_{2n}$ acts faithfully on the $n$ vertices of a regular $n$-gon, transitively.
2. $S_n$ acts on $\{1,\dots,n\}$ by $\sigma\cdot i=\sigma(i)$; faithfully and transitively.
3. $\mathrm{GL}_n(\mathbb C)$ acts on $\mathbb C^n$ by $A\cdot v=Av$, faithfully (columns of $A$ are the images of basis vectors), with two orbits $\{0\}$ and $\mathbb C^n\setminus\{0\}$.
4. Any $G$ acts trivially on $X$ by $g\cdot x=x$; the kernel is $G$.

:::
