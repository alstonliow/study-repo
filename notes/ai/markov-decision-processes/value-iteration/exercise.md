::: {.problem #prob-cs221hw-4-q1 origin="external" source="cs221hw-4-q1"}
In this problem, you will perform value iteration updates manually on a basic game to build your intuitions about solving MDPs. In this MDP, we have that:

- The set of possible states in this game is $\text{States} = \{-2, -1, 0, +1, +2\}$.
- The set of possible actions is $\text{Actions}(s) = \{a_1, a_2\}$ for all states that are not end states.
- The starting state is $0$ and there are two end states, $-2$ and $+2$.

Recall that the transition function $T: \text{States} \times \text{Actions} \rightarrow \Delta\text{States}$ (distribution over states) encodes the probability of transitioning to a next state $s'$ after being in state $s$ and taking action $a$ as $T(s, a, s')$.

In this MDP, the transition dynamics are given as follows: $\forall i \in \{-1, 0, 1\} \subseteq \text{States}$,

- $T(i, a_1, i-1) = 0.8$ and $T(i, a_1, i+1) = 0.2$
- $T(i, a_2, i-1) = 0.7$ and $T(i, a_2, i+1) = 0.3$

Think of this MDP as a chain formed by states $\{-2, -1, 0, +1, +2\}$. In words, action $a_1$ has an 80% chance of moving the agent backwards in the chain and a 20% chance of moving the agent forward. Similarly, action $a_2$ has a 70% chance of sending the agent backwards and a 30% chance of moving the agent forward. We will use a discount factor $\gamma = 1$.

The reward function for this MDP is:

$$\text{Reward}(s,a,s') = \begin{cases} 10 & \text{if } s' = -2, \\ 50 & \text{if } s' = +2, \\ -5 & \text{otherwise}. \end{cases}$$

(a) What is the value of $V^*_i(s)$ for each $s \in \text{States}$ after each iteration $i \in \{1, 2\}$ of value iteration? Recall that $\forall s \in \text{States}$, $V^*_0(s) = 0$ and, for any $i$, end state $s_{\text{end}}$, we have $V^*_i(s_\text{end}) = 0$.

*Expected:* The $V^*_i(s)$ of all 5 states after each iteration $i = 1, 2$ (10 values in total), with your work shown: for each non-end state and each iteration, write out the expected value of each action (for example, $0.8 \cdot (\ldots) + 0.2 \cdot (\ldots)$) and which one is the max. We need to see this work to give partial credit, so don't report only the final values.

(b) Using $V^*_2(\cdot)$, what is the corresponding optimal policy $\pi^*$ for all non-end states?

*Expected:* For each non-end state, the expected value of $a_1$ and of $a_2$ computed using $V^*_2$ (written out as in 1a), and the resulting optimal action $\pi^*(s)$.

*Note (these notes):* Only the written parts of this handout problem are given here; its programming parts are left out (SPEC §17.13.1, item 4).
:::

::: {.problem #prob-cs188hw-4-q1 origin="external" source="cs188hw-4-q1"}
**MDP.** Pacman is in the following grid, starting at state $H$. He can take any one of four actions: Up, Down, Left and Right. If he tries to take an action that would move him towards a wall, then he stays in place. For example, if he goes down from $H$, he will remain at $H$. $A$, $E$, and $F$ are exit states. From an exit state, there is **only** an Exit action available, which results in Pacman going to the terminal state and collecting the appropriate award shown in the diagram and listed below.

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm, y=1cm]
\draw[hl cell] (0.0,0.0) rectangle (1.6,-1.0);
\node[lab, align=center] at (0.8,-0.5) {$A$\\$+125$};
\draw[cell frame] (1.6,0.0) rectangle (3.2,-1.0);
\node[lab, align=center] at (2.4000000000000004,-0.5) {$B$};
\draw[cell frame] (3.2,0.0) rectangle (4.800000000000001,-1.0);
\node[lab, align=center] at (4.0,-0.5) {$C$};
\draw[cell frame] (0.0,-1.0) rectangle (1.6,-2.0);
\node[lab, align=center] at (0.8,-1.5) {$D$};
\draw[hl cell] (1.6,-1.0) rectangle (3.2,-2.0);
\node[lab, align=center] at (2.4000000000000004,-1.5) {$E$\\$-25$};
\draw[hl cell] (3.2,-1.0) rectangle (4.800000000000001,-2.0);
\node[lab, align=center] at (4.0,-1.5) {$F$\\$+25$};
\draw[cell frame] (0.0,-2.0) rectangle (1.6,-3.0);
\node[lab, align=center] at (0.8,-2.5) {$G$};
\draw[cell frame] (1.6,-2.0) rectangle (3.2,-3.0);
\node[lab, align=center] at (2.4000000000000004,-2.5) {$H$};
\draw[cell frame] (3.2,-2.0) rectangle (4.800000000000001,-3.0);
\node[lab, align=center] at (4.0,-2.5) {$I$};
\end{tikzpicture}
\end{center}
```



For any exit state $s$ and action $a$:
$$
R(s,a=\text{Exit},s'=\text{Exit})=\begin{cases}125 & \text{if } s=A\\ -25 & \text{if } s=E\\ 25 & \text{if } s=F\\ 0 & \text{otherwise}\end{cases}
$$

Assume all actions are deterministic unless otherwise specified.

1. Fill in the optimal action(s) for $H$ when $\gamma=1$.

   Up Left Right
2. Fill in the optimal action(s) for $H$ when $\gamma=\frac{1}{5}$.

   Up Left Right
3. Fill in the optimal action(s) for $H$ when $\gamma=\frac{1}{10}$.

   Up Left Right

Assume for the next two parts only that the transition function for the MDP is deterministic for all transitions except the following:
$$
T(H,\text{Right},I)=p\qquad T(H,\text{Left},E)=p
$$
$$
T(H,\text{Right},E)=1-p\qquad T(H,\text{Left},G)=1-p
$$
What values of $p$ for the given discount factor $\gamma$ would ensure that Pacman strictly prefers taking action Right from $H$:

4. $\gamma=1$

   0 0.1 0.5 0.9 1 None of the above
5. $\gamma=\frac{1}{10}$

   0 0.1 0.5 0.9 1 None of the above

Consider the following new grid:

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm, y=1cm]
\draw[hl cell] (1.7,0.0) rectangle (3.4,-1.0);
\node[lab, align=center] at (2.55,-0.5) {$E$\\$-100$};
\draw[cell frame] (0.0,-1.0) rectangle (1.7,-2.0);
\node[lab, align=center] at (0.85,-1.5) {$A$\\$+0$};
\draw[cell frame] (1.7,-1.0) rectangle (3.4,-2.0);
\node[lab, align=center] at (2.55,-1.5) {$C$\\$+0$};
\draw[hl cell] (3.4,-1.0) rectangle (5.1,-2.0);
\node[lab, align=center] at (4.25,-1.5) {$F$\\$-50$};
\draw[cell frame] (0.0,-2.0) rectangle (1.7,-3.0);
\node[lab, align=center] at (0.85,-2.5) {$B$\\$-1$};
\draw[hl cell] (1.7,-2.0) rectangle (3.4,-3.0);
\node[lab, align=center] at (2.55,-2.5) {$D$\\$+100$};
\end{tikzpicture}
\end{center}
```



Here, $D$, $E$ and $F$ are exit states.

Pacman starts in state $A$. The reward for entering each state is reflected in the grid. Assume that discount factor $\gamma=1$.

6. Write the optimal values $V^*(s)$ for $s=A$ and $s=C$ and the optimal policy $\pi^*(s)$ for $s=A$.

   $V^*(A)=$ $V^*(C)=$ $\pi^*(A)=$ Up Down Left Right
7. Now, instead of Pacman, Pacbaby is travelling in this grid. Pacbaby has a more limited set of actions than Pacman and can never go left. Hence, Pacbaby has to choose between actions: Up, Down and Right.

   Pacman is rational, but Pacbaby is indecisive. If Pacbaby enters state $C$, Pacbaby finds the two best actions and randomly, with equal probability, chooses between the two. Let $\pi^*(s)$ represent the optimal policy for **Pacman**. Let $V(s)$ be the values under the policy where Pacbaby acts according to $\pi^*(s)$ for all $s\ne C$, and follows the indecisive policy when at state $C$. What are the values $V(s)$ for $s=A$ and $s=C$?

   $V(A)=$ $V(C)=$
8. Now Pacman knows that Pacbaby is going to be indecisive when at state $C$ and he decides to recompute the optimal policy for Pacbaby at all other states, anticipating his indecisiveness at $C$. What is Pacbaby's new policy $\pi(s)$ and new value $V(s)$ for $s=A$?

   $V(A)=$ $\pi(A)=$ Up Down Left Right

*Note (these notes):* Grids redrawn; highlighted squares are exit states.
:::

::: {#prob-value-iteration-code .problem .coding origin="adapted" source="res-stanford-cs221-hw-mountaincar" packages="numpy"}
Implement value iteration (@def-value-iteration) for an MDP given by arrays. Write `value_iteration(T, R, end, gamma, tol=1e-10)`.

- States are `0, ..., S-1` and actions `0, ..., A-1`; every action is available in every state.
- `T[s, a, t]` is the probability of moving from `s` to `t` with action `a`, and `R[s, a, t]` the reward of that move; both arrays have shape `(S, A, S)`.
- `end` is a boolean array of shape `(S,)`: end states have value $0$.
- Iterate from $V^{(0)}=0$ until the largest change of a value is below `tol`. Return `(V, pi)`: the values, an array of shape `(S,)`, and the greedy policy, an integer array of shape `(S,)` (for end states any action). Among tied actions take the smallest.

```{.python .starter}
import numpy as np


def value_iteration(T, R, end, gamma, tol=1e-10):
    """Return (V, pi) for the MDP with transition array T and reward array R."""
    ...
```

```{.python .tests}
import itertools
import numpy as np


def number_line(n, p, left, right):
    """States 0..n-1 on a line; 0 and n-1 are end states. Action 0 tries to
    move left, action 1 right; it succeeds with probability p, else the move
    goes the other way. Entering 0 pays `left`, entering n-1 pays `right`,
    every other move costs 1."""
    T, R = np.zeros((n, 2, n)), np.full((n, 2, n), -1.0)
    R[:, :, 0], R[:, :, n - 1] = left, right
    for s in range(1, n - 1):
        T[s, 0, s - 1] += p
        T[s, 0, s + 1] += 1 - p
        T[s, 1, s + 1] += p
        T[s, 1, s - 1] += 1 - p
    end = np.zeros(n, dtype=bool)
    end[[0, n - 1]] = True
    return T, R, end


def best_by_brute_force(T, R, end, gamma):
    """Optimal values: evaluate every deterministic policy exactly."""
    S = len(end)
    best = np.full(S, -np.inf)
    for pi in itertools.product(range(T.shape[1]), repeat=S):
        P = np.array([T[s, pi[s]] for s in range(S)])
        r = np.array([P[s] @ R[s, pi[s]] for s in range(S)])
        P[end], r[end] = 0, 0
        best = np.maximum(best, np.linalg.solve(np.eye(S) - gamma * P, r))
    return best


def test_number_line():
    for p, left, right, gamma in [(0.8, 10, 50, 1.0), (0.7, 20, 5, 0.9), (1.0, 3, 30, 0.5)]:
        T, R, end = number_line(6, p, left, right)
        V, pi = value_iteration(T, R, end, gamma)
        assert np.allclose(V, best_by_brute_force(T, R, end, gamma), atol=1e-6)
        assert V[0] == 0 and V[-1] == 0


def test_greedy_policy():
    T, R, end = number_line(5, 0.9, 1, 100)
    V, pi = value_iteration(T, R, end, 1.0)
    assert list(pi[1:4]) == [1, 1, 1]
    T, R, end = number_line(5, 0.9, 100, 1)
    assert list(value_iteration(T, R, end, 1.0)[1][1:4]) == [0, 0, 0]


def test_ties_take_smallest_action():
    # one state, two identical actions that loop with reward 1
    T = np.ones((1, 2, 1))
    R = np.ones((1, 2, 1))
    V, pi = value_iteration(T, R, np.array([False]), 0.5)
    assert np.isclose(V[0], 2.0) and pi[0] == 0
```
:::

<!-- Added 2026-12-30 from Stanford CS234 (Winter 2026) Assignment 1, problem 1. Point values dropped. No solution: the course does not allow solutions to be published. -->

::: {.problem #prob-cs234hw-1-q1 origin="external" source="cs234hw-1-q1"}
Consider an agent managing inventory for a store, which is represented as an MDP. The stock level $s$ refers to the number of items currently in stock (between $0$ and $10$, inclusive). At any time, the agent has two actions: sell (decrease stock by one, if possible) or buy (increase stock by one, if possible).

- If $s>0$ and the agent sells, it receives $+1$ reward for the sale and the stock level transitions to $s-1$. If $s=0$ nothing happens.
- If $s<9$ and the agent buys, it receives no reward and the stock level transitions to $s+1$.
- The owner of the store likes to see a fully stocked inventory at the end of the day, so the agent is rewarded with $+100$ if the stock level ever reaches the maximum level $s=10$.
- $s=10$ is also a terminal state and the problem ends if it is reached.

The reward function, denoted as $r(s,a,s')$, can be summarized concisely as follows:

- $r(s,\text{sell},s-1)=1$ for $s>0$ and $r(0,\text{sell},0)=0$
- $r(s,\text{buy},s+1)=0$ for $s<9$ and $r(9,\text{buy},10)=100$. The last condition indicates that transitioning from $s=9$ to $s=10$ (fully stocked) yields $+100$ reward.

The stock level is assumed to always start at $s=3$ at the beginning of the day. We will consider how the agent's optimal policy changes as we adjust the finite horizon $H$ of the problem. Recall that the horizon $H$ refers to a limit on the number of time steps the agent can interact with the MDP before the episode terminates, regardless of whether it has reached a terminal state. We will explore properties of the optimal policy (the policy that achieves highest episode reward) as the horizon $H$ changes.

Consider, for example, $H=4$. The agent can sell for three steps, transitioning from $s=3$ to $s=2$ to $s=1$ to $s=0$ receiving rewards $+1$, $+1$, and $+1$ for each sell action. At the fourth step, the inventory is empty so it can sell or buy, receiving no reward regardless. Then the problem terminates since time has expired.

(a) Starting from the initial state $s=3$, is it possible to a choose a value of $H$ that results in the optimal policy taking both buy and sell steps during its execution? Explain why or why not.

(b) In the infinite-horizon discounted setting, is it possible to choose a fixed value of $\gamma\in[0,1)$ such that the optimal policy starting from $s=3$ never fully stocks the inventory? You do not need to propose a specific value, but simply explain your reasoning either way.

(c) Consider two versions of this inventory MDP. In the first version, the MDP is an infinite-horizon MDP with discount factor $\gamma$. In the second version, the MDP is a finite-horizon MDP with horizon $H$, no discount factor, and episodes that terminate after exactly $H$ time steps even if a terminal state has not been reached. Does there ever exist a choice of $\gamma$ such that the optimal policy for the infinite-horizon MDP is the same as the optimal policy for the finite-horizon MDP with horizon $H$? If so, give a concrete example of values of $\gamma$ and $H$ for which this holds.

(d) Using the same setup as in part (c), does there always exist a discount factor $\gamma$ such that the optimal policy for the infinite-horizon MDP matches the optimal policy for the finite-horizon MDP for any $H$? Briefly justify your answer in 1--2 sentences.
:::

<!-- Added 2026-12-30 from Stanford CS234 (Winter 2026) Assignment 1, problem 3. Point values dropped. No solution: the course does not allow solutions to be published. -->

::: {.problem #prob-cs234hw-1-q3 origin="external" source="cs234hw-1-q3"}
In this problem, we will study value functions and properties of the Bellman backup operator.

**Definitions:** Recall that a value function is a $|S|$-dimensional vector where $|S|$ is the number of states of the MDP. When we use the term $V$ in these expressions as an "arbitrary value function", we mean that $V$ is an arbitrary $|S|$-dimensional vector which need not be aligned with the definition of the MDP at all. On the other hand, $V^\pi$ is a value function that is achieved by some policy $\pi$ in the MDP. For example, say the MDP has $2$ states and only negative immediate rewards. $V=[1,1]$ would be a valid choice for $V$ even though this value function can never be achieved by any policy $\pi$, but we can never have a $V^\pi=[1,1]$. This distinction between $V$ and $V^\pi$ is important for this question and more broadly in reinforcement learning.

**Properties of Bellman Operators:** In the first part of this problem, we will explore some general and useful properties of the Bellman backup operator, which was introduced during lecture. We know that the Bellman backup operator $B$, defined below is a contraction with the fixed point as $V^*$, the optimal value function of the MDP. The symbols have their usual meanings. $\gamma$ is the discount factor and $0\le\gamma<1$. In all parts, $\|v\|=\max_s|v(s)|$ is the infinity norm of the vector.
$$
(BV)(s)=\max_a\Bigl(r(s,a)+\gamma\sum_{s'\in S}p(s'|s,a)V(s')\Bigr)
$$
We also saw the contraction operator $B^\pi$ with the fixed point $V^\pi$, which is the Bellman backup operator for a particular policy given below:
$$
(B^\pi V)(s)=r(s,\pi(s))+\gamma\sum_{s'\in S}p(s'|s,\pi(s))V(s')
$$
In this case, we'll assume $\pi$ is deterministic, but it doesn't have to be in general. In class, we showed that $\|BV-BV'\|\le\gamma\|V-V'\|$ for two arbitrary value functions $V$ and $V'$.

(a) Show that the analogous inequality, $\|B^\pi V-B^\pi V'\|\le\gamma\|V-V'\|$, also holds.

(b) Prove that the fixed point for $B^\pi$ is unique. Recall that the fixed point is defined as $V$ satisfying $V=B^\pi V$. You may assume that a fixed point exists. *Hint: Consider proof by contradiction.*

(c) Suppose that $V$ and $V'$ are vectors satisfying $V(s)\le V'(s)$ for all $s$. Show that $B^\pi V(s)\le B^\pi V'(s)$ for all $s$. Note that all of these inequalities are elementwise.

**Bellman Residuals:** Having gained some intuition for value functions and the Bellman operators, we now turn to understanding how policies can be extracted and what their performance might look like. We can extract a greedy policy $\pi$ from an arbitrary value function $V$ using the equation below.
$$
\pi(s)=\operatorname*{arg\,max}_a\Bigl[r(s,a)+\gamma\sum_{s'\in S}p(s'|s,a)V(s')\Bigr]
$$
It is often helpful to know what the performance will be if we extract a greedy policy from an arbitrary value function. To see this, we introduce the notion of a Bellman residual.

Define the Bellman residual to be $(BV-V)$ and the Bellman error magnitude to be $\|BV-V\|$.

(d) For what value function $V$ does the Bellman error magnitude $\|BV-V\|$ equal $0$? Why?

(e) Prove the following statements for an arbitrary value function $V$ and any policy $\pi$. *Hint: Try leveraging the triangle inequality by inserting a zero term.*
$$
\|V-V^\pi\|\le\frac{\|V-B^\pi V\|}{1-\gamma}
$$
$$
\|V-V^*\|\le\frac{\|V-BV\|}{1-\gamma}
$$

The result you proved in part (e) will be useful in proving a bound on the policy performance in the next few parts. Given the Bellman residual, we will now try to derive a bound on the policy performance, $V^\pi$.

(f) Let $V$ be an arbitrary value function and $\pi$ be the greedy policy extracted from $V$. Let $\varepsilon=\|BV-V\|$ be the Bellman error magnitude for $V$. Prove the following for any state $s$. *Hint: Try to use the results from part (e).*
$$
V^\pi(s)\ge V^*(s)-\frac{2\varepsilon}{1-\gamma}
$$

(g) Give an example real-world application or domain where having a lower bound on $V^\pi(s)$ would be useful.

(h) Suppose we have another value function $V'$ and extract its greedy policy $\pi'$. $\|BV'-V'\|=\varepsilon=\|BV-V\|$. Does the above lower bound imply that $V^\pi(s)=V^{\pi'}(s)$ at any $s$?

A little bit more notation: define $V\le V'$ if $\forall s$, $V(s)\le V'(s)$.

What if our algorithm returns a $V$ that satisfies $V^*\le V$? I.e., it returns a value function that is better than the optimal value function of the MDP. Once again, remember that $V$ can be any vector, not necessarily achievable in the MDP but we would still like to bound the performance of $V^\pi$ where $\pi$ is extracted from said $V$. We will show that if this condition is met, then we can achieve an even tighter bound on policy performance.

(i) Using the same notation and setup as part (e), if $V^*\le V$, show the following holds for any state $s$.
$$
V^\pi(s)\ge V^*(s)-\frac{\varepsilon}{1-\gamma}
$$
where $\varepsilon=\|BV-V\|$ (as above) and the policy $\pi$ is the greedy policy induced by $V$. *Hint: Recall that $\forall\pi$, $V^\pi\le V^*$. (why?)*

**Intuition:** A useful way to interpret the results from parts (h) (and (i)) is based on the observation that a constant immediate reward of $r$ at every time-step leads to an overall discounted reward of $r+\gamma r+\gamma^2r+\ldots=\frac{r}{1-\gamma}$. Thus, the above results say that a state value function $V$ with Bellman error magnitude $\varepsilon$ yields a greedy policy whose reward per step (on average), differs from optimal by at most $2\varepsilon$. So, if we develop an algorithm that reduces the Bellman residual, we're also able to bound the performance of the policy extracted from the value function outputted by that algorithm, which is very useful!

**Challenges:** Try to prove the following if you're interested. These parts will not be graded.

(j) It's not easy to show that the condition $V^*\le V$ holds because we often don't know $V^*$ of the MDP. Show that if $BV\le V$ then $V^*\le V$. Note that this sufficient condition is much easier to check and does not require knowledge of $V^*$. *Hint: Try to apply induction. What is $\lim_{n\to\infty}B^nV$?*

(k) It is possible to make the bounds from parts (i) and (f) tighter. Let $V$ be an arbitrary value function and $\pi$ be the greedy policy extracted from $V$. Let $\varepsilon=\|BV-V\|$ be the Bellman error magnitude for $V$. Prove the following for any state $s$:
$$
V^\pi(s)\ge V^*(s)-\frac{2\gamma\varepsilon}{1-\gamma}
$$
Further, if $V^*\le V$, prove for any state $s$
$$
V^\pi(s)\ge V^*(s)-\frac{\gamma\varepsilon}{1-\gamma}
$$
:::
