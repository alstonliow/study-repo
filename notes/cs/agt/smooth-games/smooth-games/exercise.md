::: {.problem #prob-cs364ae-7-q64 origin="external" source="cs364ae-7-q64"}
Prove that if $s$ is an $\epsilon$-approximate Nash equilibrium of a $(\lambda,\mu)$-smooth cost-minimization game --- meaning that $C_i(s)\le(1+\epsilon)C_i(s_i',s_{-i})$ for every player $i$ and deviation $s_i'\in A_i$ --- with $\epsilon<\frac1\mu-1$, then the cost of $s$ is at most $\frac{\lambda(1+\epsilon)}{1-\mu(1+\epsilon)}$ times that of an optimal outcome.
:::

::: {.problem #prob-cs364ap-4-q28 origin="external" source="cs364ap-4-q28"}
Consider $n$ identical machines and $m$ selfish jobs (the players). Each job $j$ has a processing time $p_j$. Once jobs have chosen machines, the jobs on each machine are processed serially from shortest to longest. (You can assume that the $p_j$'s are distinct.) For example, if jobs with processing times $1$, $3$, and $5$ are scheduled on a common machine, then they will complete at times $1$, $4$, and $9$, respectively. The following questions concern the game in which players choose machines in order to minimize their completion times, and the objective function of minimizing the sum $\sum_{j=1}^mC_j$ of the jobs' completion times.

(a) Define the rank $R_j$ of job $j$ in a schedule as the number of jobs on $j$'s machine with processing time at least $p_j$ (including $j$ itself). For example, if jobs with processing times $1$, $3$, and $5$ are scheduled on a common machine, then they have ranks $3$, $2$, and $1$, respectively.

Prove that in these scheduling games, the objective function value of an outcome can also be written as $\sum_{j=1}^mp_jR_j$.

(b) Prove that the following algorithm produces an optimal outcome: (i) sort the jobs from largest to smallest; (ii) for $i=1,2,\dots,m$, assign the $i$th job in this ordering to machine $i\bmod m$ (where machine $0$ means machine $m$).

(c) Prove that for every such scheduling game, the expected objective function value of every coarse correlated equilibrium is at most twice that of an optimal outcome.

[Hint: In Lecture 14, the $(\lambda,\mu)$-smoothness condition was required for all pairs $s,s^*$ of outcomes. Weaken the definition so that this condition only needs to hold for some optimal outcome $s^*$ and all outcomes $s$. Observe that the POA of coarse correlated equilibria remains at most $\frac\lambda{1-\mu}$ assuming only this weaker condition (with the same proof as before). Prove that these scheduling games satisfy this weaker condition with $\lambda=2$ and $\mu=0$.]

*Note (these notes):* The handout writes $i\bmod m$ and machine $m$ in part (b), but there are $n$ machines, so the intended assignment is to machine $i\bmod n$.
:::
