---
title: "MAP Inference by Linear Programming and Dual Decomposition"
sources: [cs228-5]
requires: [ai/graphical-models/graph-cuts-map]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "MAP inference", linear programming, dual decomposition and other methods, in our own wording. -->

Graph cuts need a special energy. Two approximate methods cover general MRFs: relax MAP to a linear program, or split the model into easy pieces and force them to agree through Lagrange multipliers.

::: {#def-map-ilp .definition name="MAP as an integer program"}

For a pairwise MRF with $\theta_i=\log\phi_i$, $\theta_{ij}=\log\phi_{ij}$, introduce indicator variables $\mu_i(x_i)$ and $\mu_{ij}(x_i,x_j)$ and solve
$$
\max_\mu\ \sum_i\sum_{x_i}\theta_i(x_i)\mu_i(x_i)+\sum_{(i,j)\in E}\sum_{x_i,x_j}\theta_{ij}(x_i,x_j)\mu_{ij}(x_i,x_j)
$$
subject to $\mu\in\{0,1\}$, $\sum_{x_i}\mu_i(x_i)=1$, $\sum_{x_i,x_j}\mu_{ij}(x_i,x_j)=1$, and the consistency constraints $\sum_{x_i}\mu_{ij}(x_i,x_j)=\mu_j(x_j)$, $\sum_{x_j}\mu_{ij}(x_i,x_j)=\mu_i(x_i)$. Its optimum is the MAP value, with each $\mu$ the indicator of the MAP assignment.

:::

Integer programming is NP-hard. The *LP relaxation* replaces $\mu\in\{0,1\}$ by $0\le\mu\le1$: the objective is then an upper bound on the MAP value, the LP is easy to solve, and when its solution is integral it is exactly the MAP assignment. Otherwise one rounds, or tightens the relaxation. The relaxed $\mu$ range over the *local polytope*, which contains the true marginal polytope of the model.

## Dual decomposition

::: {#def-map-dual-decomposition .definition name="Dual decomposition"}

Write the objective as $\sum_i\theta_i(x_i)+\sum_{f}\theta_f(x_f)$ over variables and factors. Optimising every term separately gives the upper bound $\sum_i\max\theta_i+\sum_f\max\theta_f$, loose because the copies $x^f_i$ of the variable in each factor need not agree. Adding multipliers $\delta_{fi}(x_i)$ on the agreement constraints gives, for every $\delta$,
$$
L(\delta)=\sum_i\max_{x_i}\Bigl(\theta_i(x_i)+\sum_{f\ni i}\delta_{fi}(x_i)\Bigr)+\sum_f\max_{x^f}\Bigl(\theta_f(x^f)-\sum_{i\in f}\delta_{fi}(x^f_i)\Bigr)\ \ge\ p^\star,
$$
where $p^\star$ is the MAP value (the sign conventions only fix the direction of $\delta$).

:::

::: {#thm-dual-decomposition-tight .theorem name="Agreement certifies optimality"}

If for some $\delta$ the maximisers of all the terms in $L(\delta)$ can be chosen to agree, i.e. there is $\bar x$ with $\bar x_i$ maximising its variable term and $\bar x^f=\bar x_{f}$ maximising each factor term, then $\bar x$ is a MAP assignment and $L(\delta)=p^\star$.

:::

::: {.proof}

1. If the maximisers agree, then at $\bar x$ the multiplier terms cancel: in the variable terms they add $\sum_f\delta_{fi}(\bar x_i)$, in the factor terms they subtract the same quantity.
2. Hence $L(\delta)=\sum_i\theta_i(\bar x_i)+\sum_f\theta_f(\bar x_f)$, the objective value at $\bar x$, so $L(\delta)\le p^\star$.
3. Combined with $L(\delta)\ge p^\star$ we get $L(\delta)=p^\star$ and $\bar x$ is optimal.

:::

The best bound is $\min_\delta L(\delta)$, a convex problem. It is minimised by subgradient steps (each requires maximising single terms, easy when the factors are small or the graph has small treewidth), or by block coordinate descent over the multipliers of one factor, which looks like loopy max-product and decreases $L$ at every step without a step size, but can stop at a non-optimal point. If the agreement is not reached, decoding is NP-hard in general; variables with a unique maximiser can be fixed and the rest solved exactly.

## Other methods

*Local search* improves a joint assignment by moves chosen with domain knowledge, without guarantees. *Branch and bound* searches the assignments exhaustively and prunes with upper bounds from the LP or its dual. *Simulated annealing* runs MCMC on $p_t\propto\exp(\frac1t\sum_c\theta_c)$ while lowering the temperature $t$, so that $p_t$ concentrates on the MAP assignment; a slow enough cooling schedule is guaranteed to find it, but needs much tuning.
