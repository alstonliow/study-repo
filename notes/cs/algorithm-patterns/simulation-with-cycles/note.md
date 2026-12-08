---
title: "Simulation with Cycle Detection"
sources: []
requires: [math/discrete/functions/iterated-functions]
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

When a deterministic process on a finite state set must be run for a huge number of steps $K$, it eventually repeats, and the repeating part can be skipped.

::: {#prp-sim-cycle .proposition name="Skipping a cycle"}

Let the next state be a function $f$ of the current one on a set of $N$ states. Starting from $s_0$, the sequence $s_t=f^t(s_0)$ is eventually periodic: there are a tail length $\mu$ and a period $\lambda$ with $s_{t+\lambda}=s_t$ for all $t\ge\mu$, and $\mu+\lambda\le N$. Therefore for $K\ge\mu$ we have $s_K=s_{\mu+((K-\mu)\bmod\lambda)}$.

:::

To find $\mu$ and $\lambda$, store the first time each state was seen (a hash map) and stop at the first repeat: if $s_t=s_{t'}$ with $t'<t$ then $\mu=t'$ and $\lambda=t-t'$. Floyd's two-pointer method finds them in $O(1)$ memory.

::: {#exm-sim-cycle-ball .example name="A bouncing ball"}

A ball on a grid moves diagonally and reverses a coordinate at a wall. The state is (position, direction), at most $4nm$ values, so after at most that many steps the path repeats; the number of steps $K\le10^{18}$ is reduced to $K\bmod\lambda$ after the tail. Often the cycle is simply the first return to the start, because the motion is reversible, so $\mu=0$.

:::

Statistics along the path (distinct cells visited, the number of bounces, the sum of values) are also periodic: record running totals up to $\mu+\lambda$, then use full cycles times the cycle total plus a partial remainder. For several queries with different $K$, use binary lifting on $f$ (`math/discrete/functions/iterated-functions`).
