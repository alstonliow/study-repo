---
title: "The Minimax Theorem from No-Regret Dynamics"
sources: [cs364a-18]
requires: [cs/agt/dynamics/no-regret-dynamics]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 18, in our own wording. The theorem is the same statement as @thm-von-neumann-minimax in ai/games/simultaneous-games (CS221), which cites linear programming duality without proof; this note supplies a proof. Merge proposal for the owner: keep both blocks, add related= from one to the other. -->

A two-player zero-sum game is given by a matrix $A$: when the row player plays $i$ and the column player $j$, the row player gains $a_{ij}$ and the column player loses it. With mixed strategies $x,y$ the row player's expected payoff is $x^\top Ay$. Moving first can only hurt (the second mover can respond), yet the theorem says it does not matter.

::: {#thm-minimax-no-regret .theorem name="Minimax theorem" related="thm-von-neumann-minimax"}

For every two-player zero-sum game $A$,

$$
\max_x\min_yx^\top Ay=\min_y\max_xx^\top Ay .
$$

:::

::: {.proof}

*Easy direction.* If $\hat x$ is optimal for the row player moving first, it can also be played when moving second, so $\max_x\min_y\le\min_y\max_x$.

*Reverse direction.* Both players run no-regret algorithms for $T$ rounds (payoffs instead of costs; for example multiplicative weights with $T=\Theta((\ln n)/\varepsilon^2)$) so that each has regret at most $\varepsilon$ against every fixed strategy. Round $t$ uses $p^t$ for the row player and $q^t$ for the column player, and each is fed the expected payoff vector against the other's current strategy: $Aq^t$ for the row player and $(p^t)^\top A$ for the column player. Let

$$
\hat x=\frac1T\sum_tp^t,\qquad\hat y=\frac1T\sum_tq^t,\qquad v=\frac1T\sum_t(p^t)^\top Aq^t .
$$

1. *Row player's regret.* For every pure row $i$, $e_i^\top A\hat y=\frac1T\sum_te_i^\top Aq^t\le v+\varepsilon$. By linearity, $x^\top A\hat y\le v+\varepsilon$ for every mixed $x$.

2. *Column player's regret.* Symmetrically, $\hat x^\top Ay\ge v-\varepsilon$ for every mixed $y$.

3. *Chain.* Then
$$
\min_y\max_xx^\top Ay\le\max_xx^\top A\hat y\le v+\varepsilon\le\min_y\hat x^\top Ay+2\varepsilon\le\max_x\min_yx^\top Ay+2\varepsilon .
$$

Letting $\varepsilon\to0$ gives the reverse inequality. $\square$

:::

::: {#rmk-minimax-no-regret-1}

The pair $(\hat x,\hat y)$ is an $\varepsilon$-approximate mixed Nash equilibrium (it satisfies the two inequalities of steps 1 and 2 up to $2\varepsilon$), so the same dynamics compute approximate equilibria of zero-sum games. The theorem is also equivalent to the existence of a mixed Nash equilibrium of every two-player zero-sum game. Von Neumann first proved it using a fixed-point theorem and later via linear programming duality; a no-regret algorithm is all that is needed here, and the argument in turn implies strong LP duality.

:::
