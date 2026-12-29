::: {.problem #prob-cs188d-4-q1 origin="external" source="cs188d-4-q1"}
**MDPs: Micro-Blackjack.** In micro-blackjack, you repeatedly draw a card (with replacement) that is equally likely to be a 2, 3, or 4. You can either Draw or Stop if the total score of the cards you have drawn is less than 6. If your total score is 6 or higher, the game ends, and you receive a utility of 0. When you Stop, your utility is equal to your total score (up to 5), and the game ends. When you Draw, you receive no utility. There is no discount ($\gamma=1$). Let's formulate this problem as an MDP with the following states: 0, 2, 3, 4, 5 and a Done state, for when the game ends.

(a) What is the transition function and the reward function for this MDP?

(b) Fill in the following table of value iteration values for the first 4 iterations.

| States | 0 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $V_0$ | | | | | |
| $V_1$ | | | | | |
| $V_2$ | | | | | |
| $V_3$ | | | | | |
| $V_4$ | | | | | |

(c) You should have noticed that value iteration converged above. What is the optimal policy for the MDP?

| States | 0 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $\pi^*$ | | | | | |

(d) Perform one iteration of policy iteration for one step of this MDP, starting from the fixed policy below:

| States | 0 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $\pi_i$ | Draw | Stop | Draw | Stop | Draw |
| $V^{\pi_i}$ | | | | | |
| $\pi_{i+1}$ | | | | | |
:::

::: {.problem #prob-cs229hw-4-q4 origin="external" source="cs229hw-4-q4"}
**Convergence of Policy Iteration**

In this problem we show that the Policy Iteration algorithm, described in the lecture notes, is guarenteed to find the optimal policy for an MDP. First, define $B^\pi$ to be the Bellman operator for policy $\pi$, defined as follows: if $V'=B(V)$, then
$$
V'(s)=R(s)+\gamma\sum_{s'\in S}P_{s\pi(s)}(s')V(s').
$$

(a) Prove that if $V_1(s)\le V_2(s)$ for all $s\in S$, then $B(V_1)(s)\le B(V_2)(s)$ for all $s\in S$.

(b) Prove that for any $V$,
$$
\|B^\pi(V)-V^\pi\|_\infty\le\gamma\|V-V^\pi\|_\infty
$$
where $\|V\|_\infty=\max_{s\in S}|V(s)|$. Intuitively, this means that applying the Bellman operator $B^\pi$ to any value function $V$, brings that value function “closer” to the value function for $\pi$, $V^\pi$. This also means that applying $B^\pi$ repeatedly (an infinite number of times)
$$
B^\pi(B^\pi(\ldots B^\pi(V)\ldots))
$$
will result in the value function $V^\pi$ (a little bit more is needed to make this completely formal, but we won’t worry about that here).

[Hint: Use the fact that for any $\alpha,x\in\mathbb{R}^n$, if $\sum_i\alpha_i=1$ and $\alpha_i\ge0$, then $\sum_i\alpha_ix_i\le\max_ix_i$.]

(c) Now suppose that we have some policy $\pi$, and use Policy Iteration to choose a new policy $\pi'$ according to
$$
\pi'(s)=\arg\max_{a\in A}\sum_{s'\in S}P_{sa}(s')V^\pi(s').
$$
Show that this policy will never perform worse that the previous one — i.e., show that for all $s\in S$, $V^\pi(s)\le V^{\pi'}(s)$.

[Hint: First show that $V^\pi(s)\le B^{\pi'}(V^\pi)(s)$, then use the proceeding excercises to show that $B^{\pi'}(V^\pi)(s)\le V^{\pi'}(s)$.]

(d) Use the proceeding exercises to show that policy iteration will eventually converge (i.e., produce a policy $\pi'=\pi$). Furthermore, show that it must converge to the optimal policy $\pi^\star$. For the later part, you may use the property that if some value function satisfies
$$
V(s)=R(s)+\gamma\max_{a\in A}\sum_{s'\in S}P_{sa}(s')V(s')
$$
then $V=V^\star$.
:::
