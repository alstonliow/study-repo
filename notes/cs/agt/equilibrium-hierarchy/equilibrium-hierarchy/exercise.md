::: {.problem #prob-cs364ae-7-q57 origin="external" source="cs364ae-7-q57"}
In lecture, we defined a mixed Nash equilibrium of a cost-minimization game to be a set $\sigma_1,\dots,\sigma_k$ of distributions over the strategy sets $A_1,\dots,A_k$ such that
$$\mathbb E_{s\sim\sigma}[C_i(s)]\le\mathbb E_{s\sim\sigma}[C_i(s_i',s_{-i})]$$
for every player $i$ and (pure) deviation $s_i'\in A_i$, where $\sigma=\sigma_1\times\cdots\times\sigma_k$ is the product distribution induced by the players' mixed strategies.

Suppose instead we allow mixed-strategy deviations. That is, consider the distributions $\sigma_1,\dots,\sigma_k$ that satisfy
$$\mathbb E_{s\sim\sigma}[C_i(s)]\le\mathbb E_{s_i'\sim\sigma_i',\,s\sim\sigma}[C_i(s_i',s_{-i})]$$
for every player $i$ and distribution $\sigma_i'$ over $A_i$. Show that $\sigma_1,\dots,\sigma_k$ satisfy this condition if and only if it is a mixed Nash equilibrium in the sense of our original definition.
:::

::: {.problem #prob-cs364ae-7-q58 origin="external" source="cs364ae-7-q58"}
Consider a cost-minimization game and a product distribution $\sigma=\sigma_1\times\cdots\times\sigma_k$. Show that $\sigma$ is a correlated equilibrium of the game if and only if $\sigma_1,\dots,\sigma_k$ form a mixed Nash equilibrium of the game.
:::

::: {.problem #prob-cs364ae-7-q59 origin="external" source="cs364ae-7-q59"}
Consider a cost-minimization game. Prove that a distribution $\sigma$ over outcomes $A_1\times\cdots\times A_k$ is a correlated equilibrium if and only if it has the following property: for every player $i$ and function $\delta:A_i\to A_i$,
$$\mathbb E_{s\sim\sigma}[C_i(s)]\le\mathbb E_{s\sim\sigma}[C_i(\delta(s_i),s_{-i})].$$
:::

::: {.problem #prob-cs364ae-7-q60 origin="external" source="cs364ae-7-q60"}
Prove that every correlated equilibrium of a cost-minimization game is also a coarse correlated equilibrium.
:::

::: {.problem #prob-cs364ae-7-q61 origin="external" source="cs364ae-7-q61"}
Consider an atomic selfish routing network that has four players with the same source $s$ and destination $t$, and six parallel edges from $s$ to $t$, each with cost function $c(x)=x$.

Consider the distribution $\sigma$ over outcomes that randomizes uniformly over all outcomes with the following properties:

(1) There is one edge with two players.

(2) There are two edges with one player each (so three edges are empty).

(3) The set of edges with at least one player is either $\{1,3,5\}$ or $\{2,4,6\}$.

Prove that $\sigma$ is a coarse correlated equilibrium but not a correlated equilibrium.
:::
