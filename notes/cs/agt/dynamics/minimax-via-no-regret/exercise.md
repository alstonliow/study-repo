::: {.problem #prob-cs364ae-9-q80 origin="external" source="cs364ae-9-q80"}
Let $A$ denote the matrix of row player payoffs of a two-player zero-sum game. Prove that a pair $\hat x,\hat y$ of mixed distributions is a mixed Nash equilibrium if and only if it is a minimax pair, meaning
$$\hat x\in\operatorname*{argmax}_x\min_yx^\top Ay\qquad\text{and}\qquad\hat y\in\operatorname*{argmin}_y\max_xx^\top Ay.$$
:::

::: {.problem #prob-cs364ae-9-q81 origin="external" source="cs364ae-9-q81"}
Prove that if $(x_1,y_1)$ and $(x_2,y_2)$ are mixed Nash equilibria of a two-player zero-sum game, then so are $(x_1,y_2)$ and $(x_2,y_1)$.
:::

::: {.problem #prob-cs364ap-5-q32 origin="external" source="cs364ap-5-q32"}
Show that each of the following problems can be formulated directly as a linear programming problem.

(i) Given the payoff matrix of a two-player zero-sum game, compute a mixed-strategy Nash equilibrium.

(ii) Given a $k$-player game in ``normal form'' --- a list of the payoffs $\pi_i(s)$ for every player $i$ and outcome $s\in S_1\times\cdots\times S_k$ --- compute a coarse correlated equilibrium.

(iii) Given a $k$-player game in normal form, compute a correlated equilibrium.
:::
