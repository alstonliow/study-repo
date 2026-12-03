::: {.problem #prob-cs364ae-6-q49 origin="external" source="cs364ae-6-q49"}
Deduce from the first main result in lecture (i.e., that an equilibrium flow costs no more than an optimal flow with twice the traffic) the following statement.

Given a network $G=(V,E)$ and cost function $c_e$ for each edge $e\in E$, define modified cost functions by $\tilde c_e(x)=c_e(x/2)/2$ for each $e\in E$. If $\tilde f$ is an equilibrium flow in the network $G$ with the modified cost functions $\{\tilde c_e\}_{e\in E}$ and $f^*$ is an optimal flow in the network $G$ with the original cost functions $\{c_e\}_{e\in E}$, then the cost of $\tilde f$ (with respect to the modified cost functions) is no more than the cost of $f^*$ (with respect to the original cost functions).

Also, if $c_e(x)=1/(u_e-x)$, then what is $\tilde c_e(x)$?
:::

::: {.problem #prob-cs364ae-6-q50 origin="external" source="cs364ae-6-q50"}
Prove that for every network and $\delta>0$, the equilibrium flow has total travel time at most $\frac1\delta$ times that of an optimal flow that routes $(1+\delta)$ times as much traffic.
:::

::: {.problem #prob-cs364ae-6-q51 origin="external" source="cs364ae-6-q51"}
Prove that the bound in the previous exercise is tight: for every $\delta,\epsilon>0$ there is a network in which the equilibrium flow has total travel time at least $(\frac1\delta-\epsilon)$ times that of an optimal flow that routes $(1+\delta)$ times as much traffic.
:::

::: {.problem #prob-cs364ae-6-q52 origin="external" source="cs364ae-6-q52"}
Extend to multicommodity networks the result that the cost of an equilibrium flow is at most that of an optimal flow that routes twice as much traffic (between each origin-destination pair).
:::
