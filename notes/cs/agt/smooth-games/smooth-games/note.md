---
title: "Smooth Games and Robust Price of Anarchy Bounds"
sources: [cs364a-14]
requires: [cs/agt/smooth-games/location-games, cs/agt/equilibrium-hierarchy/equilibrium-hierarchy]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 14, in our own wording. -->

::: {#def-smooth-game .definition name="Smooth game"}

A cost-minimization game with an objective $\mathrm{cost}(s)\le\sum_iC_i(s)$ is *$(\lambda,\mu)$-smooth* if for all outcomes $s,s^*$

$$
\sum_{i=1}^kC_i(s_i^*,s_{-i})\ \le\ \lambda\cdot\mathrm{cost}(s^*)+\mu\cdot\mathrm{cost}(s).
$$

A payoff-maximization game with an objective $V(s)\ge\sum_i\pi_i(s)$ is $(\lambda,\mu)$-smooth if $\sum_i\pi_i(s_i^*,s_{-i})\ge\lambda V(s^*)-\mu V(s)$ for all $s,s^*$.

:::

The disentangling steps already proved are smoothness statements. Atomic selfish routing with affine costs is $(\frac53,\frac13)$-smooth (@thm-atomic-affine-poa) and location games are $(1,1)$-smooth (@thm-location-poa), in both cases because the algebra never used that $s,s^*$ were an equilibrium and an optimum.

::: {#thm-smooth-pne-poa .theorem name="Price of anarchy of a smooth game"}

In a $(\lambda,\mu)$-smooth cost-minimization game with $\mu<1$, every PNE has cost at most $\frac{\lambda}{1-\mu}$ times the optimum; in a $(\lambda,\mu)$-smooth payoff-maximization game every PNE has value at least $\frac{\lambda}{1+\mu}$ times the optimum.

:::

::: {.proof}

For a PNE $s$ and an optimal $s^*$ in the cost case, using $\mathrm{cost}\le\sum C_i$, the PNE condition once per player, and smoothness,

$$
\mathrm{cost}(s)\le\sum_iC_i(s)\le\sum_iC_i(s_i^*,s_{-i})\le\lambda\,\mathrm{cost}(s^*)+\mu\,\mathrm{cost}(s),
$$

and rearranging gives the claim. The payoff case is symmetric. $\square$

:::

::: {#thm-smooth-cce-poa .theorem name="Robustness to coarse correlated equilibria (Roughgarden)"}

In a $(\lambda,\mu)$-smooth cost-minimization game with $\mu<1$, every coarse correlated equilibrium $\sigma$ satisfies $\mathbb E_{s\sim\sigma}[\mathrm{cost}(s)]\le\frac{\lambda}{1-\mu}\,\mathrm{cost}(s^*)$ for every outcome $s^*$.

:::

::: {.proof}

1. $\mathbb E[\mathrm{cost}(s)]\le\mathbb E[\sum_iC_i(s)]=\sum_i\mathbb E[C_i(s)]$ by the objective's property and linearity.

2. By the CCE condition (@def-coarse-correlated-equilibrium) with the deviation $s_i^*$, $\sum_i\mathbb E[C_i(s)]\le\sum_i\mathbb E[C_i(s_i^*,s_{-i})]$.

3. By linearity and smoothness this is $\mathbb E[\sum_iC_i(s_i^*,s_{-i})]\le\lambda\,\mathrm{cost}(s^*)+\mu\,\mathbb E[\mathrm{cost}(s)]$.

4. Rearranging gives the bound. $\square$

:::

So a proof that works for PNE in the smoothness form works for MNE, CE and CCE too, and for the time-averaged play of learning dynamics (see the no-regret note). The same holds for approximate equilibria.

::: {#def-epsilon-pne .definition name="$\varepsilon$-pure Nash equilibrium"}

An outcome $s$ is an *$\varepsilon$-PNE* if $C_i(s)\le(1+\varepsilon)\,C_i(s_i',s_{-i})$ for every player $i$ and deviation $s_i'$.

:::

::: {#prp-smooth-epsilon-pne .proposition name="Approximate equilibria in smooth games"}

In a $(\lambda,\mu)$-smooth cost-minimization game, every $\varepsilon$-PNE $s$ with $\varepsilon<\frac1\mu-1$ satisfies, for all outcomes $s^*$,

$$
\mathrm{cost}(s)\le\frac{(1+\varepsilon)\lambda}{1-\mu(1+\varepsilon)}\,\mathrm{cost}(s^*).
$$

:::

::: {.proof}

As in the PNE case, $\mathrm{cost}(s)\le\sum_iC_i(s)\le(1+\varepsilon)\sum_iC_i(s_i^*,s_{-i})\le(1+\varepsilon)\big[\lambda\,\mathrm{cost}(s^*)+\mu\,\mathrm{cost}(s)\big]$, and $1-\mu(1+\varepsilon)>0$. $\square$

:::

::: {#exm-smooth-routing-epsilon .example name="Affine routing"}

With $(\lambda,\mu)=(\frac53,\frac13)$ the PNE and CCE bound is $\frac{5/3}{2/3}=\frac52$, and an $\varepsilon$-PNE with $\varepsilon<2$ costs at most $\frac{5+5\varepsilon}{2-\varepsilon}$ times the optimum.

:::

::: {#fig-smooth-games-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=2.2cm,y=1cm]
\node[box] (a) at (0,0) {PNE}; \node[box] (b) at (1,0) {MNE}; \node[box] (c) at (2,0) {CE}; \node[box] (d) at (3,0) {CCE};
\draw[->] (a)--(b); \draw[->] (b)--(c); \draw[->] (c)--(d);
\node[lab] at (1.5,-1) {one smoothness proof gives $\lambda/(1-\mu)$ for all four};
\end{tikzpicture}
\end{center}
```

The bound of @thm-smooth-pne-poa extends along the hierarchy.

:::
