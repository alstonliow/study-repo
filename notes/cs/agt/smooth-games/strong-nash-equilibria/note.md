---
title: "Strong Nash Equilibria and Their Price of Anarchy"
sources: [cs364a-15]
requires: [cs/agt/smooth-games/network-cost-sharing]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 15, in our own wording; proof written out in steps. -->

When worst-case Nash equilibria are bad (@exm-vhs-betamax) one can shrink the set of equilibria instead of enlarging it. In VHS-or-Betamax the bad equilibrium is fragile: two players switching together to the cheap edge each pay about $\frac12$.

::: {#def-strong-nash .definition name="Strong Nash equilibrium"}

In a cost-minimization game, a *beneficial deviation* of a coalition $A$ of players is a joint strategy $s_A'$ with $C_i(s_A',s_{-A})\le C_i(s)$ for all $i\in A$, strictly for at least one. An outcome $s$ is a *strong Nash equilibrium* if no coalition has a beneficial deviation.

:::

Ordinary Nash equilibria allow only coalitions of size one, so every strong Nash equilibrium is a Nash equilibrium. In VHS-or-Betamax only the cheap equilibrium is strong. In the opt-out game the unique Nash equilibrium (everyone opts out) is also strong, since the same unravelling argument rules out any coalition using $v$, so a strong equilibrium can cost $H_k$ times the optimum. A strong equilibrium need not exist at all, which is why the next theorem asserts no existence.

::: {#thm-strong-nash-poa .theorem name="Price of anarchy of strong Nash equilibria (Epstein–Feldman–Mansour)"}

In every network cost-sharing game with $k$ players, every strong Nash equilibrium has cost at most $H_k$ times the optimum.

:::

::: {.proof}

Let $P$ be a strong Nash equilibrium and $P^*$ an optimal outcome.

1. *Order the players.* The coalition of all players has no beneficial deviation to $P^*$, so some player $i$ has $C_i(P)\le C_i(P^*)$; call this player $k$. Apply the hypothesis to the coalition of the remaining $k-1$ players deviating to their paths in $P^*$: some player of it has $C_i(P)\le C_i(P^*_{A_{k-1}},P_{-A_{k-1}})$; call it $k-1$. Continuing, with $A_i=\{1,\dots,i\}$ we obtain
$$
C_i(P)\le C_i(P^*_{A_i},P_{-A_i})\quad\text{for every }i .
$$

2. *Drop the others.* Positive externalities: removing players from the edges can only raise each remaining player's share, so $C_i(P^*_{A_i},P_{-A_i})\le C_i(P^*_{A_i})$, where only players $1..i$ are present, on their paths in $P^*$.

3. *Telescope with the potential.* The potential falls by exactly player $i$'s cost when they are deleted: $C_i(P^*_{A_i})=\Phi(P^*_{A_i})-\Phi(P^*_{A_{i-1}})$ (a deviation to the empty strategy in @thm-rosenthal).

4. Summing, $\mathrm{cost}(P)=\sum_iC_i(P)\le\sum_i[\Phi(P^*_{A_i})-\Phi(P^*_{A_{i-1}})]=\Phi(P^*)\le H_k\,\mathrm{cost}(P^*)$. $\square$

:::

::: {#rmk-strong-nash-equilibria-1}

The two guarantees are incomparable: @thm-cost-sharing-pos asserts existence of one good equilibrium, @thm-strong-nash-poa bounds every strong equilibrium but strong equilibria may not exist. If all players share the same source and sink, every strong Nash equilibrium is optimal. This is the one POA proof in the part that uses the potential function directly.

:::
