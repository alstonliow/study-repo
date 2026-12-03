::: {.problem #prob-cs364ae-7-q55 origin="external" source="cs364ae-7-q55"}
Consider an atomic selfish routing game with affine cost functions. Let $C(f)$ denote the total travel time of a flow $f$ and $\Phi(f)$ the value of Rosenthal's potential function for $f$. Prove that
$$\tfrac12C(f)\le\Phi(f)\le C(f)$$
for every flow $f$.
:::

::: {.problem #prob-cs364ap-4-q22 origin="external" source="cs364ap-4-q22"}
(a) Consider an atomic selfish routing game in which all players have the same source vertex and sink vertex (and each controls one unit of flow). Assume that edge cost functions are nondecreasing, but do not assume that they are affine. Prove that a (pure-strategy) Nash equilibrium (i.e., an equilibrium flow) can be computed in polynomial time.

[Hint: Remember the potential function from Lecture 13. You can assume without proof that the minimum-cost flow problem can be solved in polynomial time. If you haven't seen the min-cost flow problem before, you can read about it in any book on ``combinatorial optimization''. Be sure to discuss the issue of fractional vs. integral flows, and explain how (or if) you use the hypothesis that edge cost functions are nondecreasing.]

(b) Prove that in an atomic selfish routing network of parallel links, every equilibrium flow minimizes the potential function.

(c) Show by example that (b) does not hold in general networks, even when all players have a common source and sink vertex.
:::

::: {.problem #prob-cs364ap-4-q23 origin="external" source="cs364ap-4-q23"}
This problem develops some theory about potential games, which were introduced in Lecture 13. We consider an abstract finite game with $n$ players with finite strategy sets $S_1,\dots,S_n$. Each player has a payoff function $\pi_i$ mapping outcomes (elements of $S_1\times\cdots\times S_n$) to real numbers. Recall that a potential function $\Phi$ for such a game is defined by the following property: for every outcome $s\in S_1\times\cdots\times S_n$, every player $i$, and every deviation $s_i'\in S_i$,
$$\pi_i(s_i',s_{-i})-\pi_i(s_i,s_{-i})=\Phi(s_i',s_{-i})-\Phi(s_i,s_{-i}).$$

(a) A team game is a game in which all players have the same payoff function: $\pi_1(s)=\cdots=\pi_n(s)$ for every outcome $s$. In a dummy game, the payoff of every player $i$ is independent of its strategy: $\pi_i(s_i,s_{-i})=\pi_i(s_i',s_{-i})$ for every $s_{-i}$ and every $s_i,s_i'\in S_i$.

Prove that a game with payoffs $\pi_1,\dots,\pi_n$ is a potential game (i.e., admits a potential function $\Phi$) if and only if it is the sum of a team game $\pi_1^t,\dots,\pi_n^t$ and a dummy game $\pi_1^d,\dots,\pi_n^d$ (i.e., $\pi_i(s)=\pi_i^t(s)+\pi_i^d(s)$ for every $i$ and $s$).

(b) Prove that if a game admits two potential functions $\Phi_1$ and $\Phi_2$, then $\Phi_1$ and $\Phi_2$ differ by a constant. That is, for some $c\in\mathbb R$, $\Phi_1(s)=\Phi_2(s)+c$ for every outcome $s$ of the game.

Thus, it is well defined to speak of ``the potential function maximizer'' of a potential game.

(c) Prove that a finite game admits a potential function if and only if for every two outcomes $s^1$ and $s^2$ that differ in two players' choices (say players $i$ and $j$),
$$\pi_i(s_i^2,s_{-i}^1)-\pi_i(s^1)+\pi_j(s^2)-\pi_j(s_i^2,s_{-i}^1)=\pi_j(s_j^2,s_{-j}^1)-\pi_j(s^1)+\pi_i(s^2)-\pi_i(s_j^2,s_{-j}^1).$$
:::

::: {.problem #prob-cs364ap-4-q24 origin="external" source="cs364ap-4-q24"}
Recall from Lecture 13 that a congestion game is like an atomic selfish routing game except we drop the assumption that strategies represent paths in a network. That is, there is a ground set $E$ (previously, the edges), and each $e\in E$ has a cost function $c_e$. Each player $i$ has a strategy set $S_i$, and each strategy $s_i\in S_i$ is a subset of $E$ (previously, a path). In an outcome $s$, if $x_e$ players are using a strategy that contains $e$, then player $i$'s cost is $\sum_{e\in s_i}c_e(x_e)$. We effectively proved in lecture that every congestion game is a potential game. In this problem we prove the converse.

Two games $G_1$ and $G_2$ are isomorphic if: (i) they have the same number $k$ of players; (ii) for each $i$, there is a bijection $f_i$ from the strategies $A_i$ of player $i$ in $G_1$ to the strategies $B_i$ of player $i$ in $G_2$; and (iii) these bijections preserve payoffs, so that $\pi_i^1(s_1,\dots,s_n)=\pi_i^2(f_1(s_1),\dots,f_n(s_n))$ for every player $i$ and outcome $s_1,\dots,s_n$ of $G_1$. (Here $\pi^1$ and $\pi^2$ are the payoff functions of $G_1$ and $G_2$, respectively.)

(a) Prove that every team game (see Problem 22) is isomorphic to a congestion game.

(b) Prove that every dummy game (see Problem 22) is isomorphic to a congestion game.

(c) Prove that every potential game is isomorphic to a congestion game.
:::
