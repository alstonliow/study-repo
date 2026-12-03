::: {.problem #prob-cs364ap-5-q33 origin="external" source="cs364ap-5-q33"}
Consider a two-player, non-zero sum game, specified by payoff matrices $A$ and $B$, in which both players have $n$ strategies. Assume that all payoffs are rational numbers between $0$ and $1$.

(a) The support of a mixed strategy is the set of pure strategies that are played with strictly positive probability. Suppose you were promised that there was a mixed-strategy Nash equilibrium of $(A,B)$ with row and column supports $S$ and $T$, respectively. Show how you can then recover such an equilibrium in polynomial time.

[Hint: you may use the fact that linear programs can be solved in polynomial time.]

(b) Give a $2^{O(n)}$-time algorithm to compute an exact mixed-strategy Nash equilibrium of a two-player game.

(c) Consider a mixed-strategy Nash equilibrium $(x^*,y^*)$ of $(A,B)$. Suppose we draw $K=(s\log n)/\epsilon^2$ independent samples $(r_1,c_1),\dots,(r_K,c_K)$ from the product distribution $x^*\times y^*$, where $\epsilon>0$ is a parameter and $s>0$ is a sufficiently large constant. Form the corresponding empirical distributions $\hat x$ and $\hat y$, where components are the frequencies of play in the sequence. Prove that, with high probability, $(\hat x,\hat y)$ is an $\epsilon$-approximate Nash equilibrium in the sense that every strategy in a player's support has expected payoff within (additive) $\epsilon$ of that of a best response.

[Hint: if you don't know about them, read up about Chernoff Bounds.]

(d) Use (an extension of) (a) and (c) to give an $n^{O((\log n)/\epsilon^2)}$-time algorithm for computing an $\epsilon$-approximate mixed-strategy Nash equilibrium of a two-player game.

(e) Extend your algorithm and analysis to compute, with the same running time bound, an $\epsilon$-approximate mixed-strategy Nash equilibrium with expected total payoff close to that of the best (maximum-payoff) exact Nash equilibrium.
:::

::: {.problem #prob-cs364ap-5-q34 origin="external" source="cs364ap-5-q34"}
We continue the study of algorithms for approximate Nash equilibria in bimatrix games, in the sense of the previous problem. However, we'll use a weaker definition of approximate equilibria than in Problem 33: now, we'll call $(\hat x,\hat y)$ an $\epsilon$-approximate Nash equilibrium if $\hat x^\top A\hat y\ge x^\top A\hat y-\epsilon$ for all row mixed strategies $x$ and $\hat x^\top B\hat y\ge\hat x^\top By-\epsilon$ for all column mixed strategies $y$.

(a) Prove that there is a $\frac12$-approximate Nash equilibrium in which one player plays a pure strategy and the other randomizes uniformly between two strategies.

(b) Consider the following idea for improving on (a). Suppose we form the matrix $A-B$, view it as a zero-sum game, and solve for an exact mixed-strategy Nash equilibrium $(x^*,y^*)$. (By Problem 32, this can be done in polynomial time.) Perhaps $(x^*,y^*)$ is an $\epsilon$-approximate Nash equilibrium for $(A,B)$ for a satisfactory value of $\epsilon$; if not, we generalize (a) and have one player play a pure strategy while the other randomizes (not necessarily uniformly) between a pure strategy and its optimal strategy for $A-B$.

Can you use these ideas (with appropriate parameter choices) to improve upon the result in (a)? What is the minimum value of $\epsilon$ for which your algorithm computes an $\epsilon$-approximate Nash equilibrium in polynomial time?
:::

::: {.problem #prob-cs364ap-5-q35 origin="external" source="cs364ap-5-q35"}
Consider again the problem of computing some exact mixed-strategy Nash equilibrium of a (non-zero-sum) bimatrix game.

(a) A bimatrix game $(A,B)$ is symmetric if both players have the same strategy set and $B=A^\top$. (Rock-Paper-Scissors and the Prisoner's Dilemma are both examples.) Nash's theorem (or the Lemke-Howson algorithm) can be adapted to show that every symmetric game has a symmetric Nash equilibrium, in which both players employ the same mixed strategy. Prove that the problem of computing a mixed Nash equilibrium of a general bimatrix game polynomial-time reduces to that of computing a symmetric Nash equilibrium of a symmetric bimatrix game.

(b) Prove that the problem of computing a mixed Nash equilibrium of a general bimatrix game polynomial-time reduces to that of computing any Nash equilibrium of a symmetric bimatrix game.

(c) Prove that the problem of computing a mixed Nash equilibrium of a general bimatrix game polynomial-time reduces to that of computing an asymmetric Nash equilibrium of a symmetric bimatrix game, if one exists.
:::
