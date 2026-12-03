---
title: "Swap Regret and Correlated Equilibria"
sources: [cs364a-18]
requires: [cs/agt/dynamics/no-regret-dynamics]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 18, in our own wording; the reduction is written out in steps. -->

A correlated equilibrium (@def-correlated-equilibrium) is equivalent to the following condition with *switching functions*: for every player $i$ and every $\delta:S_i\to S_i$,

$$
\mathbb E_{s\sim\sigma}[C_i(s)]\le\mathbb E_{s\sim\sigma}[C_i(\delta(s_i),s_{-i})].
$$

It corresponds to a stronger regret notion, which compares to deviating from each action separately.

::: {#def-swap-regret .definition name="Swap regret"}

With the setting of @def-online-decision, the *swap regret* of an action sequence with respect to $\delta:A\to A$ is

$$
\frac1T\Big[\sum_{t=1}^Tc^t(a^t)-\sum_{t=1}^Tc^t(\delta(a^t))\Big].
$$

An algorithm has *no swap regret* if for every adversary its expected swap regret is $o(1)$ for every $\delta$.

:::

Constant functions $\delta$ are the fixed actions, so no swap regret implies no external regret.

::: {#prp-no-swap-regret-ce .proposition name="No-swap-regret dynamics reach CE"}

If every player of a cost-minimization game uses a no-swap-regret algorithm and after $T$ rounds has swap regret at most $\varepsilon$ for each $\delta$, the time-averaged distribution of play is an $\varepsilon$-approximate correlated equilibrium.

:::

The proof is the same as for @prp-no-regret-cce with fixed deviations replaced by switching functions.

::: {#thm-swap-regret-reduction .theorem name="Swap regret reduces to external regret (Blum–Mansour)"}

If there is a no-external-regret algorithm, there is a no-swap-regret algorithm. Plugging in multiplicative weights gives a polynomial-time one.

:::

::: {.proof}

Let $M_1,\dots,M_n$ be $n$ copies of a no-external-regret algorithm, one per action; $M_j$ is responsible for deviations away from action $j$. The master algorithm does, on day $t$:

1. Receive a distribution $q_j^t$ over actions from each $M_j$.

2. Compute and play a distribution $p^t$ satisfying
$$
p^t(i)=\sum_{j=1}^nq_j^t(i)\,p^t(j)\quad\text{for all }i, \tag{1}
$$
that is, a stationary distribution of the Markov chain on actions whose transition probability from $j$ to $i$ is $q_j^t(i)$. One exists and is found by an eigenvector computation.

3. Receive $c^t$ and give $M_j$ the scaled cost vector $p^t(j)\,c^t$.

The master's time-averaged cost is $\frac1T\sum_t\sum_ip^t(i)c^t(i)$ and its cost under switching $\delta$ is $\frac1T\sum_t\sum_jp^t(j)c^t(\delta(j))$.

Algorithm $M_j$ believes it plays $q_j^t$ against the costs $p^t(j)c^t$, so its perceived cost is $\frac1T\sum_t\sum_iq_j^t(i)p^t(j)c^t(i)$. By its no-regret guarantee, with $R_j\to0$, this is at most $\frac1T\sum_tp^t(j)c^t(k)+R_j$ for every fixed action $k$; take $k=\delta(j)$ and sum over $j$:

$$
\frac1T\sum_t\sum_i\Big[\sum_jq_j^t(i)p^t(j)\Big]c^t(i)\ \le\ \frac1T\sum_t\sum_jp^t(j)c^t(\delta(j))+\sum_jR_j .
$$

By (1) the bracket is $p^t(i)$, so the left side is the master's cost and the right side is its cost under $\delta$ plus $\sum_jR_j\to0$. $\square$

:::

::: {#fig-swap-regret-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.8cm,y=1.1cm]
\node[box] (c) at (0,0) {$c^t$};
\foreach \j in {1,2,3} { \node[box] (m\j) at (2.2,2-\j) {$M_\j$}; \draw[->] (c)--(m\j) node[pos=0.55,above,lab] {$p^t(\j)c^t$}; }
\node[box] (p) at (4.4,0) {$p^t$};
\foreach \j in {1,2,3} { \draw[->] (m\j)--(p) node[pos=0.5,above,lab] {$q_\j^t$}; }
\end{tikzpicture}
\end{center}
```

The master algorithm: $n$ external-regret algorithms propose $q_j^t$, their stationary distribution is played, and each $M_j$ receives the cost scaled by $p^t(j)$.

:::

::: {#rmk-swap-regret-1}

Correlated equilibria and two-player zero-sum Nash equilibria can also be found exactly by linear programming; learning gives only approximations, but explains how play could reach them and keeps working when the game is unknown.

:::
