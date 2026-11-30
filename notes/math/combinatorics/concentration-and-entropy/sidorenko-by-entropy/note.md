---
title: "Sidorenko's Conjecture by Entropy"
sources: [mit18226-10]
requires: [math/combinatorics/concentration-and-entropy/shearers-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 10, Section 10.3, in our own wording; proofs written out in steps. -->

A *homomorphism* $F\to G$ is a map $\phi:V(F)\to V(G)$ sending edges to edges; $\hom(F,G)$ is their number and $t(F,G)=\hom(F,G)/v(G)^{v(F)}$ the *homomorphism density*, the probability that a uniform random map $V(F)\to V(G)$ is a homomorphism. For fixed $F$ and large $G$ almost all maps are injective, so $\hom(F,G)=\operatorname{aut}(F)\,\#\{\text{copies of }F\}+O_F(v(G)^{v(F)-1})$.

In the random graph $G(n,p)$ one has $t(F,G)=p^{e(F)}+o(1)$. If $F$ is not bipartite, $K_{n/2,n/2}$ has $F$-density $0$, so one cannot do better only for bipartite $F$.

::: {#def-sidorenko-property .definition name="Sidorenko property and conjecture"}

A bipartite graph $F$ has the *Sidorenko property* if $t(F,G)\ge t(K_2,G)^{e(F)}$ for every graph $G$. *Sidorenko's conjecture* (1993; also Erdős–Simonovits 1983) says that every bipartite graph has it: the random graph asymptotically minimises the $F$-density.

:::

The entropy approach (Li–Szegedy 2011) builds a probability distribution $\mu$ on $\operatorname{Hom}(F,G)$ and uses $H(\mu)\le\log_2|\operatorname{supp}\mu|=\log_2\hom(F,G)$. Since $t(K_2,G)=2e(G)/v(G)^2$, the conjecture follows if $H(\mu)\ge e(F)\log_2(2e(G))-(2e(F)-v(F))\log_2v(G)$.

::: {#thm-sidorenko-paths .theorem name="Paths with three edges (Blakley–Roy 1965)"}

The path with three edges has the Sidorenko property (@def-sidorenko-property).

:::

::: {.proof}

1. Choose a random walk $XYZW$ in $G$: $XY$ is a uniform random oriented edge, $Z$ a uniform neighbour of $Y$, $W$ a uniform neighbour of $Z$.

2. *Key observation:* each of $XY$, $YZ$, $ZW$ is a uniform random oriented edge. Indeed, given $Y$, the vertices $X$ and $Z$ are independent uniform neighbours of $Y$. By the same token $H(Z\mid X,Y)=H(Z\mid Y)=H(Y\mid X)$ and $H(W\mid X,Y,Z)=H(W\mid Z)=H(Y\mid X)$.

3. By the chain rule, $H(X,Y,Z,W)=H(X)+3H(Y\mid X)=3H(X,Y)-2H(X)$.

4. $H(X,Y)=\log_2(2e(G))$ since $XY$ is uniform over oriented edges, and $H(X)\le\log_2v(G)$ by the uniform bound. So $H(X,Y,Z,W)\ge3\log_2(2e(G))-2\log_2v(G)$, which is the required lower bound for $e(F)=3$, $v(F)=4$. $\blacksquare$

:::

::: {#thm-sidorenko-trees .theorem name="Trees; complete bipartite graphs"}

Sidorenko's conjecture holds if $F$ is a tree (the same argument as for the path), and if $F=K_{s,t}$.

:::

::: {.proof}

*Proof for $K_{2,2}$.*

1. Pick $(X_1,X_2,Y_1,Y_2)$ as follows: $X_1Y_1$ is a uniform random edge, $Y_2$ is a uniform neighbour of $X_1$, and $X_2$ is a copy of $X_1$ conditionally independent of $X_1$ given $(Y_1,Y_2)$. (This is not a uniform common neighbour of $Y_1,Y_2$.)

2. As in the path case, $H(X_1,Y_1,Y_2)=2H(X_1,Y_1)-H(X_1)\ge2\log_2(2e(G))-\log_2v(G)$.

3. By the chain rule and conditional independence, $H(X_1,X_2,Y_1,Y_2)=H(Y_1,Y_2)+2H(X_1\mid Y_1,Y_2)=2H(X_1,Y_1,Y_2)-H(Y_1,Y_2)\ge2\bigl(2\log_2(2e(G))-\log_2v(G)\bigr)-2\log_2v(G)=4\log_2(2e(G))-4\log_2v(G)$, using the uniform bound $H(Y_1,Y_2)\le2\log_2v(G)$. This is the required bound for $e=4$, $v=4$. $\blacksquare$

:::

::: {#thm-conlon-fox-sudakov .theorem name="A vertex adjacent to the whole other side (Conlon–Fox–Sudakov 2010)"}

Sidorenko's conjecture holds for bipartite $F$ with a vertex adjacent to all vertices of the other part.

:::

::: {.proof}

*Sketch for $F$ with parts $\{x_0,x_1,x_2\}$ and $\{y_1,y_2,y_3\}$ and $x_0$ adjacent to all $y_j$ (in general the same).*

1. Choose $X_0Y_1$ a uniform random edge, $Y_2,Y_3$ independent uniform neighbours of $X_0$, $X_1$ a copy of $X_0$ conditionally independent given $(Y_1,Y_2)$ and $X_2$ a copy conditionally independent given $(Y_2,Y_3)$. Then $X_0,X_1,X_2$ are conditionally independent given $(Y_1,Y_2,Y_3)$.

2. By the chain rule and conditional independence,
$$
H=H(X_0,Y_1,Y_2,Y_3)+H(X_1,Y_1,Y_2)+H(X_2,Y_2,Y_3)-H(Y_1,Y_2)-H(Y_2,Y_3).
$$

3. The earlier proofs bound the first three terms below by $3\log_2(2e)-2\log_2v$, $2\log_2(2e)-\log_2v$ and $2\log_2(2e)-\log_2v$, and the uniform bound gives $H(Y_1,Y_2),H(Y_2,Y_3)\le2\log_2v$. Altogether $H\ge7\log_2(2e(G))-8\log_2v(G)$, which is the required bound for $e(F)=7$, $v(F)=6$. $\blacksquare$

:::

::: {#rmk-sidorenko-1 .remark name="The Möbius graph"}

The smallest open case is the Möbius graph $K_{5,5}$ minus a Hamilton cycle $C_{10}$, the face–vertex incidence graph of a Möbius strip triangulated with five triangles. The conjecture is known for a large family of graphs $F$.

:::

::: {#fig-sidorenko-by-entropy-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (x) at (0,0) {\tiny X}; \node[small vertex] (y) at (1.4,0) {\tiny Y};
\node[small vertex] (z) at (2.8,0) {\tiny Z}; \node[small vertex] (w) at (4.2,0) {\tiny W};
\draw[hl,->] (x)--(y); \draw[hl,->] (y)--(z); \draw[hl,->] (z)--(w);
\end{tikzpicture}
\end{center}
```

The random walk $XYZW$: each consecutive pair is a uniform random edge of $G$, so the entropy is $3H(X,Y)-2H(X)$.

:::
