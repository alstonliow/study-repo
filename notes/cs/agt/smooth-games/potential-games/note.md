---
title: "Potential Games, Congestion Games and Rosenthal's Theorem"
sources: [cs364a-13]
requires: [cs/agt/price-of-anarchy/atomic-selfish-routing]
aliases: [cs/agt/equilibrium-hierarchy/potential-games]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 13, in our own wording. -->

Pure Nash equilibria do not exist in every game (Rock-Paper-Scissors has none), but they do in the following broad class.

::: {#def-cost-minimization-game .definition name="Cost-minimization game"}

A *cost-minimization game* has finitely many players $1,\dots,k$, a finite strategy set $S_i$ for each player and a cost $C_i(s)$ for each player and each outcome $s\in S_1\times\dots\times S_k$. An outcome $s$ is a *pure Nash equilibrium (PNE)* if $C_i(s)\le C_i(s_i',s_{-i})$ for every player $i$ and every $s_i'\in S_i$.

:::

(Equilibrium concepts are usually written for payoffs; reversing every inequality gives the same notions.)

::: {#def-potential-game .definition name="Potential game"}

A cost-minimization game is a *(exact) potential game* if there is a function $\Phi:S_1\times\dots\times S_k\to\mathbb R$ such that for every outcome $s$, player $i$ and deviation $s_i'$,

$$
\Phi(s_i',s_{-i})-\Phi(s)=C_i(s_i',s_{-i})-C_i(s).
$$

:::

The potential changes by exactly the deviator's change in cost, so one function tracks every player's incentives at once.

::: {#prp-potential-pne .proposition name="Potential games have PNE"}

Every finite potential game has a pure Nash equilibrium: any outcome minimizing $\Phi$.

:::

::: {.proof}

There are finitely many outcomes, so $\Phi$ has a minimizer $s$. A deviation by player $i$ cannot decrease $\Phi$, so by the definition it cannot decrease $C_i$. $\square$

:::

::: {#def-congestion-game .definition name="Congestion game"}

A *congestion game* has a set $E$ of resources, a cost function $c_e:\{1,\dots,k\}\to\mathbb R$ for each resource, and for each player a family $S_i\subseteq2^E$ of allowed sets of resources. The cost of player $i$ in outcome $s$ is $C_i(s)=\sum_{e\in s_i}c_e(f_e)$ where $f_e$ is the number of players with $e\in s_j$. An atomic selfish routing game is the case where resources are edges and strategies are paths.

:::

::: {#thm-rosenthal .theorem name="Rosenthal's theorem"}

Every congestion game, with arbitrary real cost functions, is a potential game with

$$
\Phi(s)=\sum_{e\in E}\sum_{i=1}^{f_e}c_e(i).
$$

Hence every congestion game, in particular every atomic selfish routing game, has a pure Nash equilibrium.

:::

::: {.proof}

Let player $i$ switch from $s_i$ to $s_i'$. In the inner sum of a resource $e$ the term $c_e(f_e+1)$ is added if $e\in s_i'\setminus s_i$, and the last term $c_e(f_e)$ is removed if $e\in s_i\setminus s_i'$; other resources are unchanged. So

$$
\Phi(s_i',s_{-i})-\Phi(s)=\sum_{e\in s_i'\setminus s_i}c_e(f_e+1)-\sum_{e\in s_i\setminus s_i'}c_e(f_e),
$$

which is exactly $C_i(s_i',s_{-i})-C_i(s)$. By @prp-potential-pne a PNE exists. $\square$

:::

::: {#rmk-potential-games-1}

The inner sum is the area under the cost curve (a staircase), while the cost objective $f_e\,c_e(f_e)$ is the bounding box; the potential is not the cost. For nonatomic routing the sum becomes an integral $\Phi(f)=\sum_e\int_0^{f_e}c_e(x)\,dx$, which is convex for nondecreasing $c_e$. Its first-order conditions are exactly the equilibrium conditions, so a global minimizer is an equilibrium flow (existence) and all minimizers have the same cost (uniqueness of the cost). The argument never uses the nondecreasing property, and it does not apply to games with unequal player sizes, which can lack a PNE.

:::

::: {#fig-potential-games-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.9cm,y=0.9cm]
\draw[->] (0,0)--(5.4,0) node[right,lab] {$i$}; \draw[->] (0,0)--(0,3.4);
\foreach \i/\h in {1/1,2/1.6,3/2.2,4/3} {
  \draw[hl box] (\i-0.5,0) rectangle (\i+0.5,\h);
  \node[lab] at (\i,-0.35) {$\i$};
}
\draw[emph] (0.5,0.8) .. controls (2,1.4) and (3,2.1) .. (4.5,3.1);
\node[lab] at (2.5,3.3) {$c_e$};
\end{tikzpicture}
\end{center}
```

The potential of a resource with $f_e=4$ sums the heights of the four bars $c_e(1),\dots,c_e(4)$ under the curve $c_e$; the cost $f_e\,c_e(f_e)$ is the surrounding box of width $4$.

:::
