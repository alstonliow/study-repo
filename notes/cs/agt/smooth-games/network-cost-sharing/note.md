---
title: "Network Cost-Sharing Games and the Price of Stability"
sources: [cs364a-15]
requires: [cs/agt/equilibrium-hierarchy/potential-games]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 15, in our own wording. -->

In routing and location games more players hurt each other (negative externalities) and every pure equilibrium is near-optimal. Network formation has positive externalities: a player is glad when others share an edge.

::: {#def-network-cost-sharing .definition name="Network cost-sharing game"}

A graph $G=(V,E)$, directed or not, has a fixed cost $\gamma_e\ge0$ on each edge. Player $i$ ($i=1,\dots,k$) has a source $s_i$ and sink $t_i$ and chooses an $s_i$–$t_i$ path $P_i$. With $f_e$ the number of players using $e$, the players using $e$ split $\gamma_e$ equally:

$$
C_i(P)=\sum_{e\in P_i}\frac{\gamma_e}{f_e},\qquad \mathrm{cost}(P)=\sum_{e:\,f_e\ge1}\gamma_e=\sum_iC_i(P).
$$

:::

This is an atomic routing game whose per-player edge costs $\gamma_e/f_e$ are decreasing in the load, so Rosenthal's theorem (@thm-rosenthal, valid for arbitrary cost functions) applies.

::: {#exm-vhs-betamax .example name="VHS or Betamax"}

Two parallel edges from $s$ to $t$, of costs $1+\varepsilon$ and $k$, and $k$ players. Everyone on the cheap edge is an equilibrium of cost $1+\varepsilon$ and the optimum. Everyone on the other edge is also an equilibrium (each pays $1$, a lone deviator would pay $1+\varepsilon$) with cost $k$. So the price of anarchy is almost $k$ and is uninformative.

:::

::: {#exm-opt-out .example name="Opting out"}

Players $1,\dots,k$ have distinct sources $s_i$ and a common sink $t$. Each can use a direct edge $s_i\to t$ of cost $1/i$, or meet at a vertex $v$ via free edges $s_i\to v$ and continue together over the edge $v\to t$ of cost $1+\varepsilon$.

The optimum has everyone via $v$, cost $1+\varepsilon$. It is not an equilibrium: player $k$ pays $(1+\varepsilon)/k>1/k$ and prefers to opt out. Then player $k-1$ would pay at least $(1+\varepsilon)/(k-1)>1/(k-1)$ and also opts out, and so on. So the only equilibrium has everyone opt out, at cost $H_k=\sum_{i=1}^k\frac1i\in[\ln k,\ln k+1]$. The price of anarchy is about $H_k$ even though the equilibrium is unique.

:::

::: {#fig-network-cost-sharing-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.6cm,y=1.3cm]
\node[small vertex] (t) at (2,2) {$t$};
\node[small vertex] (v) at (2,0.6) {$v$};
\foreach \i/\x in {1/0,2/1.3,3/2.7,4/4} {
  \node[small vertex] (s\i) at (\x,-1) {$s_\i$};
  \draw[->,faint] (s\i)--(v);
}
\draw[->] (v)--(t) node[midway,right,lab] {$1+\varepsilon$};
\draw[->] (s1) to[bend left=20] node[pos=0.5,left,lab] {$1$} (t);
\draw[->] (s2) to[bend left=15] node[pos=0.4,left,lab] {$\tfrac12$} (t);
\draw[->] (s3) to[bend right=15] node[pos=0.4,right,lab] {$\tfrac13$} (t);
\draw[->] (s4) to[bend right=20] node[pos=0.5,right,lab] {$\tfrac14$} (t);
\end{tikzpicture}
\end{center}
```

The opt-out network for $k=4$. Edges $s_i\to v$ are free.

:::

Because bad equilibria exist, the *price of stability* asks about the best one.

::: {#def-price-of-stability .definition name="Price of stability"}

The *price of stability* of a game is the ratio of the cost of the best pure Nash equilibrium to the optimal cost.

:::

::: {#thm-cost-sharing-pos .theorem name="Price of stability of network cost-sharing games (Anshelevich et al.)"}

Every network cost-sharing game with $k$ players has a pure Nash equilibrium of cost at most $H_k$ times the optimal cost.

:::

::: {.proof}

1. By @thm-rosenthal the game is a potential game with
$$
\Phi(P)=\sum_{e}\sum_{i=1}^{f_e}\frac{\gamma_e}{i}=\sum_e\gamma_eH_{f_e}.
$$

2. Since $1\le H_{f_e}\le H_k$ whenever $f_e\ge1$, $\ \mathrm{cost}(P)\le\Phi(P)\le H_k\cdot\mathrm{cost}(P)$ for every outcome.

3. Let $P$ minimize $\Phi$; it is a pure Nash equilibrium (@prp-potential-pne). For an optimal $P^*$: $\mathrm{cost}(P)\le\Phi(P)\le\Phi(P^*)\le H_k\,\mathrm{cost}(P^*)$. $\square$

:::

::: {#rmk-network-cost-sharing-1}

The opt-out example shows $H_k$ cannot be improved, in directed networks. Whether the price of stability is constant in undirected networks is an open question. The price of stability is a sensible guarantee when a third party can propose a default outcome. The potential minimizer need not be the best equilibrium.

:::
