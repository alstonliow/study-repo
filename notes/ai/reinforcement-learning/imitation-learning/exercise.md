<!-- Statements from UC Berkeley CS285 (Fall 2023) Homework 1; the extra-credit SwitchDAgger question is not included. -->

::: {.problem #prob-cs285hw-1-q1 origin="external" source="cs285hw-1-q1"}
Consider the problem of imitation learning within a discrete MDP with horizon $T$ and an expert policy $\pi^*$. We gather expert demonstrations from $\pi^*$ and fit an imitation policy $\pi_\theta$ to these trajectories so that
$$
\mathbb{E}_{p_{\pi^*}(s)}\pi_\theta(a\neq\pi^*(s)\mid s)=\frac1T\sum_{t=1}^T\mathbb{E}_{p_{\pi^*}(s_t)}\pi_\theta(a_t\neq\pi^*(s_t)\mid s_t)\le\varepsilon,
$$
i.e., the expected likelihood that the learned policy $\pi_\theta$ disagrees with the expert $\pi^*$ within the training distribution $p_{\pi^*}$ of states drawn from random expert trajectories is at most $\varepsilon$.

For convenience, the notation $p_\pi(s_t)$ indicates the state distribution under $\pi$ at time step $t$ while $p(s)$ indicates the state marginal of $\pi$ across time steps, unless indicated otherwise.

1. Show that $\sum_{s_t}|p_{\pi_\theta}(s_t)-p_{\pi^*}(s_t)|\le2T\varepsilon$.

   [Hint: In lecture, we showed a similar inequality under the stronger assumption $\pi_\theta(a_t\neq\pi^*(s_t)\mid s_t)\le\varepsilon$ for every $s_t\in\operatorname{supp}(p_{\pi^*})$. Try converting the inequality above into an expectation over $p_{\pi^*}$ and use a union bound ($\Pr[\cup_iE_i]\le\sum_i\Pr[E_i]$) to get the desired result.]

2. Consider the expected return of the learned policy $\pi_\theta$ for a state-dependent reward $r(s_t)$, where we assume the reward is bounded with $|r(s_t)|\le R_{\max}$:
   $$
   J(\pi)=\sum_{t=1}^T\mathbb{E}_{p_\pi(s_t)}r(s_t).
   $$
   (a) Show that $J(\pi^*)-J(\pi_\theta)=O(T\varepsilon)$ when the reward only depends on the last state, i.e., $r(s_t)=0$ for all $t<T$.

   (b) Show that $J(\pi^*)-J(\pi_\theta)=O(T^2\varepsilon)$ for an arbitrary reward.
:::
