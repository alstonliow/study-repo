---
title: "Location Games and a Canonical Price of Anarchy Proof"
sources: [cs364a-14]
requires: [cs/agt/price-of-anarchy/atomic-selfish-routing]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 14, in our own wording. Properties P1 and P2 are checked on the lecture's example below. -->

The proof that atomic routing with affine costs has price of anarchy $\le\frac52$ had four steps: use the equilibrium hypothesis against the optimum, sum over players, bound the entangled sum, solve. A second game shows the same outline in a payoff-maximization setting, where the price of anarchy is at most $1$ and "closer to $1$" is better.

::: {#def-location-game .definition name="Location game"}

A *location game* has a set $F$ of locations, a set $M$ of markets, $k$ players, and for each player $i$ a set $F_i\subseteq F$ of locations from which they may serve. Market $j$ has a value $v_j$ (its maximum willingness to pay) and serving it from location $\ell$ costs $c_{\ell j}$. Each player picks one location. Let $C$ be the set of chosen locations. Market $j$ is served by a player whose location has the smallest cost, if that cost is below $v_j$, at the highest price that survives undercutting: the minimum of $v_j$ and the smallest cost to $j$ from the locations of the *other* players. (Two players may choose the same location; then this price equals the cost, and neither earns anything there.) A player's payoff $\pi_i(s)$ is the sum over markets they serve of price minus cost. The *surplus* is

$$
V(s)=\sum_{j\in M}\big(v_j-d_j(s)\big),\qquad d_j(s)=\min\{v_j,\ \text{smallest cost from a chosen location to }j\}.
$$

:::

::: {#exm-location-game .example name="Three locations, two markets"}

$F=\{1,2,3\}$, $M=\{1,2\}$, $F_1=\{1,2\}$, $F_2=\{2,3\}$, both markets of value $3$. Location $2$ costs $2$ for both markets; locations $1$ and $3$ cost $1$ for markets $1$ and $2$ respectively and infinity for the other.

If the players choose $1$ and $3$, each has a monopoly, charges $3$ and earns $3-1=2$. If player 1 moves to location $2$ while player 2 stays at $3$, player 1 still has market 1 but earns only $3-2=1$; in market 2 player 2 can charge only $2$ (above that, player 1 undercuts), earning $2-1=1$.

:::

::: {#prp-location-properties .proposition name="Three properties of location games"}

For every outcome $s$, writing $s_{-i}$ for the outcome with player $i$'s location removed and $V$ also for the surplus of a set of locations,

* **(P1)** $\sum_i\pi_i(s)\le V(s)$;
* **(P2)** $\pi_i(s)=V(s)-V(s_{-i})$;
* **(P3)** $V$ is monotone and submodular as a function of the set of chosen locations: $V(T_2\cup\{\ell\})-V(T_2)\le V(T_1\cup\{\ell\})-V(T_1)$ for $T_1\subseteq T_2$.

:::

::: {.proof}

*(P2)* Market $j$ contributes $\min\{v_j,d_j(s_{-i})\}-\min\{v_j,d_j(s)\}$ to $V(s)-V(s_{-i})$. This is $0$ unless player $i$'s location is the closest to $j$ in $s$, and then it equals the smallest cost from the other players' locations (capped at $v_j$) minus the smallest cost, which is exactly $i$'s payoff from $j$.

*(P1)* Summing (P2)'s per-market terms, each market $j$ gives payoff $\le v_j-d_j(s)$ to its server and nothing to others.

*(P3)* Monotonicity is clear from the definition of $d_j$. Adding $\ell$ raises the surplus only through markets for which $\ell$ is closer than every location already present, and the gain at such a market is smaller the more locations are already present. $\square$

:::

::: {#thm-location-poa .theorem name="Price of anarchy of location games (Vetta)"}

Every pure Nash equilibrium of a location game has surplus at least $\tfrac12$ of the optimal surplus.

:::

::: {.proof}

Let $s$ be a PNE and $s^*$ a surplus-maximizing outcome.

1. *Equilibrium hypothesis.* $\pi_i(s)\ge\pi_i(s^*_i,s_{-i})$ for every player $i$.

2. *Sum.* By (P1), $V(s)\ge\sum_i\pi_i(s)\ge\sum_i\pi_i(s_i^*,s_{-i})$.

3. *Disentangle.* By (P2) the last sum is $\sum_i[V(s^*_i,s_{-i})-V(s_{-i})]$. By submodularity each term is at least $V(s^*_1,\dots,s^*_i,s)-V(s^*_1,\dots,s^*_{i-1},s)$, where sets of locations are written as lists. These telescope to $V(s^*_1,\dots,s^*_k,s_1,\dots,s_k)-V(s)\ge V(s^*)-V(s)$, the last step by monotonicity.

4. *Solve.* $V(s)\ge V(s^*)-V(s)$, so $V(s)\ge\tfrac12V(s^*)$. $\square$

:::

::: {#fig-location-games-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=2.2cm,y=1.4cm]
\node[box] (l1) at (0,1) {loc 1}; \node[box] (l2) at (0,0) {loc 2}; \node[box] (l3) at (0,-1) {loc 3};
\node[box] (m1) at (2,0.5) {market 1}; \node[box] (m2) at (2,-0.5) {market 2};
\draw (l1)--(m1) node[midway,above,lab] {$1$};
\draw (l2)--(m1) node[pos=0.3,above,lab] {$2$};
\draw (l2)--(m2) node[pos=0.3,below,lab] {$2$};
\draw (l3)--(m2) node[midway,below,lab] {$1$};
\end{tikzpicture}
\end{center}
```

@exm-location-game: serving costs between locations and markets (both markets have value $3$).

:::

::: {#rmk-location-games-1}

The three properties of @prp-location-properties are all the proof uses. Only the inequality $\pi_i(s)\ge V(s)-V(s_{-i})$ is needed, and games with it plus (P1) and (P3) are Vetta's *valid utility games*. Step 3 never uses that $s$ is an equilibrium, which is what the next note abstracts as smoothness.

:::
