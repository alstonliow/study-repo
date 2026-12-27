---
title: "Pure, Mixed, Correlated and Coarse Correlated Equilibria"
sources: [cs364a-13]
requires: [cs/agt/smooth-games/potential-games]
aliases: [cs/agt/equilibrium-hierarchy/equilibrium-hierarchy]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 13, in our own wording. The six-edge example was checked by enumeration (720 outcomes with loads 2,1,1; the 72 in the CCE example). Mixed Nash equilibria of bimatrix games are in @def-nash-equilibrium; here they are restated for cost minimization. -->

To discuss the price of anarchy of games with no pure Nash equilibrium, and to ask which equilibria players can reach quickly, we need a hierarchy of increasingly permissive concepts. All are for a cost-minimization game (@def-cost-minimization-game); $s\sim\sigma$ means $s$ is drawn from the distribution $\sigma$ on outcomes.

::: {#def-mixed-nash .definition name="Mixed Nash equilibrium (MNE)"}

Distributions $\sigma_1,\dots,\sigma_k$ over $S_1,\dots,S_k$ form an MNE if, with $\sigma=\sigma_1\times\dots\times\sigma_k$, for every player $i$ and every $s_i'\in S_i$,

$$
\mathbb E_{s\sim\sigma}[C_i(s)]\le\mathbb E_{s\sim\sigma}[C_i(s_i',s_{-i})].
$$

:::

::: {#def-correlated-equilibrium .definition name="Correlated equilibrium (CE)"}

A distribution $\sigma$ on $S_1\times\dots\times S_k$ (not necessarily a product) is a *correlated equilibrium* if for every player $i$ and all $s_i,s_i'\in S_i$,

$$
\mathbb E_{s\sim\sigma}[C_i(s)\mid s_i]\le\mathbb E_{s\sim\sigma}[C_i(s_i',s_{-i})\mid s_i].
$$

:::

The usual reading: a trusted party draws $s\sim\sigma$ and privately tells each player their own $s_i$; the condition says that obeying the recommendation is optimal when the others obey. MNE are exactly the CE that are product distributions.

::: {#def-coarse-correlated-equilibrium .definition name="Coarse correlated equilibrium (CCE)"}

A distribution $\sigma$ on outcomes is a *coarse correlated equilibrium* if for every player $i$ and every $s_i'\in S_i$,

$$
\mathbb E_{s\sim\sigma}[C_i(s)]\le\mathbb E_{s\sim\sigma}[C_i(s_i',s_{-i})].
$$

:::

A CCE only guards against deviations chosen without seeing one's own recommendation. Every CE is a CCE (average the CE inequality over $s_i$), every MNE is a CE, and every PNE is an MNE, so by Nash's theorem (@thm-nash-existence) the classes MNE, CE and CCE are nonempty in every finite game. The class PNE can be empty.

::: {#fig-equilibrium-hierarchy-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[regionA] (0,0) ellipse (3.2cm and 1.9cm);
\draw[regionA] (0,-0.3) ellipse (2.3cm and 1.3cm);
\draw[regionA] (0,-0.6) ellipse (1.4cm and 0.8cm);
\draw[regionA] (0,-0.85) ellipse (0.6cm and 0.4cm);
\node[lab] at (0,1.5) {CCE};
\node[lab] at (0,0.7) {CE};
\node[lab] at (0,0.05) {MNE};
\node[lab] at (0,-0.85) {PNE};
\end{tikzpicture}
\end{center}
```

The hierarchy of equilibrium concepts. Moving outwards, equilibria become easier to compute and more plentiful; PNE need not exist, MNE exist but seem hard to compute, CE and CCE are tractable.

:::

::: {#exm-traffic-light .example name="A traffic light is a CE that is not an MNE"}

Two drivers each choose stop or go; costs (row, column) are $(0,0)$ for stop-stop, $(0,-1)$ for stop-go, $(-1,0)$ for go-stop and $(5,5)$ for go-go (a crash). There are two PNE, (stop, go) and (go, stop). The distribution putting probability $\tfrac12$ on each is not a product, so it is not an MNE. It is a CE: told "go" a driver knows the other was told "stop", and going is best; told "stop" they know the other goes, and stopping is best.

:::

::: {#exm-six-edge-game .example name="All four concepts differ"}

Four players each choose one of six parallel edges of cost $c(x)=x$ (so a player's cost is the number of players on their edge).

* PNE: the outcomes where all four players use distinct edges ($6\cdot5\cdot4\cdot3=360$ of them); everyone pays $1$.
* An MNE that is not pure: every player uniform on the six edges; each pays $1+3/6=\tfrac32$ in expectation.
* A CE that is not a product: uniform over the outcomes in which one edge has two players and two edges have one each; every player pays $\tfrac32$ whatever they are told and whatever they switch to.
* A CCE that is not a CE: uniform over those of the above outcomes whose set of used edges is $\{0,2,4\}$ or $\{1,3,5\}$. Each player still pays $\tfrac32$ on average and cannot gain unconditionally, but a player told edge $a$ pays $1$ if they move to the next edge modulo $6$, because the used edges alternate.

:::

::: {#rmk-equilibrium-hierarchy-1}

A larger set of equilibria means a worse price of anarchy (the worst of more outcomes), so there is a trade-off between tractability and quality guarantees. The next lectures show that for many games the guarantee survives all the way out to CCE.

:::
