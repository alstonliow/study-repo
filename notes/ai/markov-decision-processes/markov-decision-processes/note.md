---
title: "Markov Decision Processes"
sources: [cs221-8, cs188-8]
requires: [ai/search/search-problems, math/probability/random-variables/conditional-expectation, math/probability/markov-chains/finite-markov-chains]
aliases: [ai/reinforcement-learning/markov-decision-processes]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-18 from Stanford CS221 (lecture code, commit 3ac2452), Lecture 8 (MDPs, policies, utility, value, Monte Carlo evaluation), in our own wording. The Bellman equation for a policy is stated as a theorem with our own proof. -->

<!-- Repaired 2026-12-24: gridworld with noise and living reward, and stochastic policies, added (our own wording; UC Berkeley CS188 Fall 2025 written homework 4 and the reinforcement learning project use them); the Monte Carlo estimate said in place; remark turned into prose; the idea stated before the definition; the paragraph on discounting moved here from the policy-iteration note (UC Berkeley CS188 Fall 2025, Lecture 8). -->

A search problem (@sec-ai-search-search-problems) assumes that every action has one known outcome. What if an action can lead to several next states, at random? Then no fixed list of actions will do: the answer is a *policy*, an action for every state, judged by the total reward it collects on average.

A small case: take $\$10$ now and stop, or take $\$4$ and, with probability $\tfrac23$, play another round. Such a problem is a *Markov decision process*; once a policy is fixed, it is a Markov chain with rewards (@sec-math-probability-markov-chains-finite-markov-chains).

::: {#def-mdp .definition name="Markov decision process"}

A *Markov decision process* (MDP) consists of a finite set of states with a start state $s_{\text{start}}$; a set $\text{Actions}(s)$ for each state $s$; *transition probabilities* $T(s,a,s')\ge0$ with $\sum_{s'}T(s,a,s')=1$ for each $s$ and $a\in\text{Actions}(s)$; a *reward* $\text{Reward}(s,a,s')\in\mathbb{R}$; a predicate $\text{IsEnd}(s)$ marking end states; and a *discount factor* $0\le\gamma\le1$.

:::

The process is *Markov*: the next state depends on the past only through the current state and action. A search problem is the special case where each $T(s,a,\cdot)$ puts all its mass on one state and rewards are negative costs.

::: {#exm-mdp-dice-game .example name="Dice game"}

In each round you choose to *quit* or *stay*. Quitting pays $10$ and ends the game. Staying pays $4$, then a die is rolled; on $1$ or $2$ the game ends, otherwise there is another round. The states are $\text{in}$ and $\text{end}$, with $T(\text{in},\text{quit},\text{end})=1$, $\text{Reward}=10$, and $T(\text{in},\text{stay},\text{end})=\tfrac13$, $T(\text{in},\text{stay},\text{in})=\tfrac23$, both with reward $4$; take $\gamma=1$.

:::

::: {#fig-markov-decision-processes-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[vertex] (in) at (0,0) {in};
\node[vertex] (end) at (5,0) {end};
\node[box] (q) at (2.5,1.1) {quit};
\node[box] (s) at (2.5,-1.1) {stay};
\draw[->] (in) -- (q);
\draw[->] (in) -- (s);
\draw[->] (q) -- node[edge label,above] {$1$: $+10$} (end);
\draw[->] (s) -- node[edge label,below] {$\frac13$: $+4$} (end);
\draw[->] (s) to[bend left=35] node[edge label,below] {$\frac23$: $+4$} (in);
\end{tikzpicture}
\end{center}
```

The dice game of @exm-mdp-dice-game. State nodes are circles and action nodes boxes; each edge from an action node carries a transition probability and a reward.

:::

::: {#exm-mdp-flaky-tram .example name="Flaky tram"}

Locations are $1,\dots,n$, starting at $1$ and ending at $n$. From $i$ one can walk to $i+1$ (one minute, reward $-1$) or, if $2i\le n$, take the tram to $2i$ (two minutes, reward $-2$), but the tram breaks down with probability $p$ and leaves us at $i$. Maximizing expected reward means minimizing expected travel time. We use $n=10$, $p=0.4$, $\gamma=1$.

:::

::: {#def-mdp-policy .definition name="Policy, rollout, utility"}

A *policy* $\pi$ maps each non-end state $s$ to an action $\pi(s)\in\text{Actions}(s)$. Following $\pi$ from a state $s_0$ produces a random *rollout* (episode, trajectory) $s_0,a_0,r_0,s_1,a_1,r_1,\dots$ with $a_t=\pi(s_t)$, $s_{t+1}$ drawn from $T(s_t,a_t,\cdot)$ and $r_t=\text{Reward}(s_t,a_t,s_{t+1})$, until an end state is reached. Its *utility* is the discounted sum of rewards

$$
\begin{aligned}
u&=r_0+\gamma r_1+\gamma^2r_2+\cdots\\
&=\sum_{t\ge0}\gamma^tr_t .
\end{aligned}
$$

:::

A solution of a search problem is a fixed sequence of actions; a solution of an MDP must be a policy, because later actions depend on random outcomes. A deterministic policy still gives random rollouts and so random utilities. With $\gamma=1$ the future counts as much as the present; with $\gamma=0$ only the first reward counts; in between, a reward $t$ steps ahead is worth $\gamma^t$ of one now.

::: {#def-mdp-value .definition name="Value, Q-value"}

The *value* $V_\pi(s)$ of a policy $\pi$ from state $s$ is the expected utility of a rollout of $\pi$ from $s$, and the *Q-value* $Q_\pi(s,a)$ is the expected utility of first taking action $a$ in $s$ and then following $\pi$. (We assume these expectations are finite: for example $\gamma<1$, or end states are reached with probability $1$.)

:::

::: {#thm-bellman-policy .theorem name="Bellman equations for a policy"}

For every policy $\pi$, $V_\pi(s)=0$ if $\text{IsEnd}(s)$, and otherwise

$$
\begin{aligned}
&V_\pi(s)=Q_\pi(s,\pi(s)),\\
&Q_\pi(s,a)=\sum_{s'}T(s,a,s')\\
&\quad\bigl[\text{Reward}(s,a,s')+\gamma V_\pi(s')\bigr].
\end{aligned}
$$

:::

::: {.proof}

Split off the first step; what remains is a rollout from the next state.

1. From an end state there are no rewards, so the utility is $0$. From another state, following $\pi$ means taking $a=\pi(s)$ first, so $V_\pi(s)=Q_\pi(s,\pi(s))$.

2. Condition on the first transition: after taking $a$ in $s$ we land in $s'$ with probability $T(s,a,s')$ and receive $\text{Reward}(s,a,s')$; the rest of the utility is $\gamma$ times the utility of a rollout of $\pi$ from $s'$.

3. By the Markov property that rollout is distributed as a fresh rollout from $s'$, so its expected utility is $V_\pi(s')$. The law of total expectation (@sec-math-probability-random-variables-conditional-expectation) gives the formula for $Q_\pi(s,a)$.

:::

A *stochastic policy* draws the action in $s$ from a distribution $\pi(\cdot\mid s)$ each time it is there. Conditioning on that action gives $V_\pi(s)=\sum_a\pi(a\mid s)Q_\pi(s,a)$, with $Q_\pi$ as above.

::: {#exm-mdp-dice-values .example name="Values in the dice game"}

For the policy "always quit", $V(\text{in})=10$. For "always stay", the Bellman equation reads $V(\text{in})=\tfrac13(4+0)+\tfrac23(4+V(\text{in}))=4+\tfrac23V(\text{in})$, so $V(\text{in})=12$: staying is better. Its utility is $4$ times the number of rounds, which is geometric with mean $3$.

:::

Discounting with $\gamma<1$ prefers rewards sooner, keeps utilities of infinite rollouts finite (at most $R_{\max}/(1-\gamma)$ when rewards are bounded by $R_{\max}$), and helps the algorithms converge.

It also follows from a natural assumption (a theorem not proved here): if preferences between reward sequences are *stationary* — $[a,b_1,b_2,\dots]\succ[a,c_1,c_2,\dots]$ exactly when $[b_1,b_2,\dots]\succ[c_1,c_2,\dots]$ — then the utility of a sequence must be additive, $\sum_tr_t$, or discounted, $\sum_t\gamma^tr_t$. Other ways to avoid infinite utilities are a finite horizon (stopping after $T$ steps, which makes the optimal policy depend on the time left) and absorbing end states reached with probability $1$.

A common test case is a *gridworld*: the states are the squares of a grid, and the actions are the four directions. An action moves as intended with probability $1-\text{noise}$ and at right angles to it with probability $\text{noise}/2$ to each side; a move into a wall or off the grid leaves the agent where it is.

An *exit square* has one action, which pays the number written on the square and ends the game; every move from any other square pays the same *living reward*. @exm-markov-decision-processes-gridworld shows how $\gamma$, the noise and the living reward change which policy is best.

*Monte Carlo policy evaluation* estimates $V_\pi(s)$ as the average utility of $m$ independent rollouts of $\pi$ from $s$; by the law of large numbers the average tends to $V_\pi(s)$ as $m$ grows.

```{=latex}
\begin{algorithm}
\caption{Monte Carlo policy evaluation}
\begin{algorithmic}
\INPUT A simulator of the MDP, policy $\pi$, state $s$, number of rollouts $m$
\OUTPUT Estimate of $V_\pi(s)$
\FOR{$i=1$ \TO $m$}
    \STATE roll out $\pi$ from $s$, collecting rewards $r_0,r_1,\dots$ until an end state
    \STATE $u_i\gets\sum_t\gamma^tr_t$
\ENDFOR
\RETURN $\frac1m\sum_{i=1}^mu_i$
\end{algorithmic}
\end{algorithm}
```

<!-- No figure for Monte Carlo evaluation: a picture of individual random rollouts or of a running average shows nothing beyond the law of large numbers; policy evaluation by recurrence, which converges to the same value, has its figure in @sec-ai-markov-decision-processes-policy-evaluation. -->

On the flaky tram with $n=10$, $p=0.4$, always walking has utility exactly $-9$, while always taking the tram where possible (from $1$, $2$, $4$, $5$) has random utility. Averaging $100000$ rollouts of the tram policy gives about $-12.0$ (its exact value is $-12$: three tram rides of expected cost $2/0.6$ each, then two walks), so walking is better than this policy.

Monte Carlo needs only the ability to simulate. When $T$ and $\text{Reward}$ are known, the Bellman equations give the values exactly and faster (@sec-ai-markov-decision-processes-policy-evaluation).
