---
title: "No-Regret Dynamics and Coarse Correlated Equilibria"
sources: [cs364a-17]
requires: [cs/agt/dynamics/multiplicative-weights, cs/agt/smooth-games/smooth-games]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 17, in our own wording. The corollary is proved here (the lecture leaves it as an exercise). -->

::: {#def-no-regret-dynamics .definition name="No-regret dynamics"}

In each round $t=1,\dots,T$ of a cost-minimization game, every player $i$ independently picks a mixed strategy $p_i^t$ using a no-regret algorithm (for instance multiplicative weights), and then receives the cost vector $c_i^t(s_i)=\mathbb E_{s_{-i}\sim\sigma^t_{-i}}[C_i(s_i,s_{-i})]$, where $\sigma^t=\prod_jp_j^t$ and $\sigma_{-i}^t$ is the product of the other players' distributions.

:::

The dynamics are well defined and cheap: with multiplicative weights each round updates one weight per strategy per player, and $O(\frac{\ln n}{\varepsilon^2})$ rounds suffice for regret $\varepsilon$ (here $n$ is the largest strategy set).

::: {#prp-no-regret-cce .proposition name="Time averages are approximate CCE"}

Suppose that after $T$ rounds every player has regret at most $\varepsilon$ with respect to each of their strategies. Then the time-averaged distribution $\sigma=\frac1T\sum_t\sigma^t$ satisfies, for every player $i$ and deviation $s_i'$,

$$
\mathbb E_{s\sim\sigma}[C_i(s)]\le\mathbb E_{s\sim\sigma}[C_i(s_i',s_{-i})]+\varepsilon ,
$$

that is, it is an $\varepsilon$-approximate coarse correlated equilibrium (@def-coarse-correlated-equilibrium).

:::

::: {.proof}

By definition $\mathbb E_{s\sim\sigma}[C_i(s)]=\frac1T\sum_t\mathbb E_{s\sim\sigma^t}[C_i(s)]$ is $i$'s time-averaged expected cost under their algorithm, and $\mathbb E_{s\sim\sigma}[C_i(s_i',s_{-i})]=\frac1T\sum_t\mathbb E_{s\sim\sigma^t}[C_i(s_i',s_{-i})]$ is their time-averaged cost of playing $s_i'$ every day. The regret bound says the former exceeds the latter by at most $\varepsilon$. $\square$

:::

The algorithms need no regret against *adaptive* adversaries: player $i$'s strategy influences the others' future costs and so influences $i$'s own future cost vectors.

::: {#cor-no-regret-poa .corollary name="Robust price of anarchy for learning"}

In a $(\lambda,\mu)$-smooth game ($\mu<1$) with objective $\mathrm{cost}$, if player $i$ has regret at most $R_i$ for every strategy after $T$ rounds, the time-averaged expected cost satisfies

$$
\frac1T\sum_t\mathbb E_{s\sim\sigma^t}[\mathrm{cost}(s)]\ \le\ \frac\lambda{1-\mu}\,\mathrm{cost}(s^*)+\frac{\sum_iR_i}{1-\mu}.
$$

:::

::: {.proof}

Repeat the proof of @thm-smooth-cce-poa with $\sigma$ the time average: the CCE step (@prp-no-regret-cce) holds up to the additive $R_i$ for player $i$, so
$$
\mathbb E_\sigma[\mathrm{cost}]\le\sum_i\big(\mathbb E_\sigma[C_i(s_i^*,s_{-i})]+R_i\big)\le\lambda\,\mathrm{cost}(s^*)+\mu\,\mathbb E_\sigma[\mathrm{cost}]+\sum_iR_i,
$$
and rearrange. $\square$

:::

::: {#rmk-no-regret-dynamics-1}

Three messages: very simple learning rules lead quickly to approximate CCE; CCE are therefore a plausible prediction of play; and price-of-anarchy bounds from smoothness hold for learning dynamics, not only for equilibria, so they are robust to the behavioural model.

:::
