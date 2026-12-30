---
title: "Multi-Armed Bandits and Regret"
sources: [res-lattimore-bandits-regret, res-lattimore-bandits-regret-decomposition]
requires: [ai/reinforcement-learning/exploration]
status: draft
---

<!-- Added 2026-12-03 from Lattimore and Szepesvári, Bandit Algorithms (2020), sections 4.4 and 4.5 (regret and the regret decomposition), in our own wording. The proof of the decomposition, the linear regret of $\epsilon$-greedy with a fixed $\epsilon$ and its proof, and the two-arm example are our own. -->

A *bandit* is the simplest reinforcement-learning problem: there is no state, and an action changes nothing except what the agent learns. Every round the agent picks one of $k$ actions, called *arms* (as on the levers of a slot machine), and sees a random reward. It must trade exploiting the arm that looks best against trying other arms to learn about them (@def-epsilon-greedy); this note makes that trade-off precise.

::: {#def-stochastic-bandit .definition name="Stochastic $k$-armed bandit"}

A *stochastic $k$-armed bandit* is a tuple of reward distributions $(P_1,\dots,P_k)$, unknown to the agent, with means $\mu_i=E[X]$ for $X\sim P_i$. In each round $t=1,\dots,n$ the agent chooses an arm $A_t\in\{1,\dots,k\}$, using only the arms and rewards of the earlier rounds, and then receives a reward $X_t\sim P_{A_t}$, drawn independently of the past given $A_t$. The number $n$ is the *horizon*. Write

$$
\mu^*=\max_i\mu_i,\qquad \Delta_i=\mu^*-\mu_i,\qquad T_i(t)=\sum_{s=1}^t\mathbf{1}[A_s=i],
$$

for the best mean, the *suboptimality gap* of arm $i$, and the number of pulls of arm $i$ in the first $t$ rounds.

:::

The agent wants a large total reward $\sum_tX_t$, but the sum is random and the distributions are unknown, so the aim is stated relative to an agent who knows the best arm.

::: {#def-bandit-regret .definition name="Regret of a bandit policy"}

The *regret* of a policy after $n$ rounds is

$$
R_n=n\mu^*-E\Bigl[\sum_{t=1}^nX_t\Bigr],
$$

the expected total reward that is lost compared with pulling a best arm in every round. The expectation is over the rewards and any randomness of the policy.

:::

This is @def-regret for a bandit, measured in expected reward. The regret is never negative, and it is $0$ for the policy that always pulls a best arm, which exists but cannot be implemented without knowing the means. A good policy has regret that grows *sublinearly* in $n$: then the average reward per round tends to $\mu^*$. Linear regret means that a fixed fraction of the rounds is wasted for ever.

::: {#lem-regret-decomposition .lemma name="Regret decomposition"}

For every policy,

$$
R_n=\sum_{i=1}^k\Delta_i\,E[T_i(n)].
$$

:::

::: {.proof}

1. Given $A_t$, the reward $X_t$ has mean $\mu_{A_t}$, so $E[X_t]=E[\mu_{A_t}]=\sum_i\mu_i\Pr(A_t=i)$. Summing over $t$ gives $E\bigl[\sum_tX_t\bigr]=\sum_i\mu_iE[T_i(n)]$, because $E[T_i(n)]=\sum_t\Pr(A_t=i)$.

2. Every round pulls exactly one arm, so $\sum_iT_i(n)=n$ and $n\mu^*=\sum_i\mu^*E[T_i(n)]$.

3. Subtracting, $R_n=\sum_i(\mu^*-\mu_i)E[T_i(n)]$.

:::

The decomposition says that regret is the number of pulls of each bad arm, weighted by how bad it is. A policy needs few pulls of arms with a large gap, and may afford more pulls of nearly optimal arms. Every analysis of a bandit algorithm bounds $E[T_i(n)]$ for each $i$ with $\Delta_i>0$.

The lemma also says how to measure regret in a simulation, where the program knows the means: add $\Delta_{A_t}$ in every round, and average the total over many independent runs. This estimates $R_n$ with less noise than summing the random rewards.

::: {#prp-epsilon-greedy-linear-regret .proposition name="Fixed exploration gives linear regret"}

Let a policy pull, in each round, an arm drawn uniformly from all $k$ arms with probability $\epsilon$, and otherwise any arm. Then

$$
R_n\ \ge\ \frac{\epsilon n}{k}\sum_{i=1}^k\Delta_i.
$$

In particular the $\epsilon$-greedy policy with a fixed $\epsilon>0$ has regret linear in $n$ whenever some arm is suboptimal.

:::

::: {.proof}

1. In every round arm $i$ is pulled with probability at least $\epsilon/k$, so $E[T_i(n)]\ge\epsilon n/k$ for every $i$.

2. Apply @lem-regret-decomposition and keep the lower bound on each term.

:::

So the exploration rate must shrink over time. The next notes give algorithms whose regret grows only like $\log n$, or like a power of $n$ below $1$.

::: {#exm-bandit-two-arms .example name="Two arms"}

Arm $1$ pays $1$ with probability $0.6$ and arm $2$ pays $1$ with probability $0.4$ (Bernoulli rewards), so $\mu^*=0.6$ and $\Delta_2=0.2$. A policy that pulls arm $2$ half of the $n=1000$ rounds has $R_n=0.2\cdot500=100$. A policy that pulls it $50$ times has $R_n=10$. A policy that is $\epsilon$-greedy with $\epsilon=0.1$ pulls arm $2$ at least $50$ times in expectation just by exploring, so its regret is at least $10$ however well it has learned which arm is best, and the bound of @prp-epsilon-greedy-linear-regret grows as $n$ grows.

:::
