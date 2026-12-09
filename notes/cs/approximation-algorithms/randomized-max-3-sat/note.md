---
title: "Randomised MAX-3-SAT"
sources: [clrs3e-35.4]
requires: [cs/approximation-algorithms/approximation-algorithms]
status: draft
---

<!-- Added 2026-12-09 after CLRS 3e, Section 35.4 (first part; the LP-rounding part is not covered here), in our own words; proofs written out in steps. -->

Some randomised algorithms compute only approximate answers. For satisfiability this gives a very short algorithm: if an instance of 3-CNF-SAT (@def-3sat) cannot be satisfied, we can still ask for an assignment that satisfies as many clauses as possible, and a coin flip per variable already gets within a constant factor.

::: {#def-randomized-approximation .definition name="Randomised approximation ratio"}

A randomised algorithm for an optimisation problem has *approximation ratio* $\rho(n)$ if on every input of size $n$ the expected cost $C$ of its solution and the optimal cost $C^*$ satisfy
$$\max\Bigl\{\frac C{C^*},\frac{C^*}C\Bigr\}\le\rho(n),$$
the ratio of @def-approximation-ratio taken for the expected cost. Such an algorithm is a *randomised $\rho(n)$-approximation algorithm*.

:::

::: {#def-max-3-cnf .definition name="MAX-3-CNF satisfiability"}

The input is a 3-CNF formula (@def-cnf) with $n$ variables $x_1,\dots,x_n$ and $m$ clauses, each clause consisting of three distinct literals. The goal is an assignment of the variables that maximises the number of satisfied clauses. We also assume that no clause contains both a variable and its negation.

:::

The last assumption can be dropped: a clause containing $x$ and $\neg x$ is always satisfied, which only helps. A formula is satisfiable exactly when the optimum is $m$.

```{=latex}
\begin{algorithm}
\caption{Random assignment for MAX-3-CNF}
\begin{algorithmic}
\INPUT 3-CNF formula with variables $x_1,\dots,x_n$
\OUTPUT an assignment
\FOR{$k=1$ to $n$}
    \STATE set $x_k\gets1$ with probability $\tfrac12$, else $x_k\gets0$, independently of the others
\ENDFOR
\RETURN the assignment
\end{algorithmic}
\end{algorithm}
```

::: {#thm-max-3-sat-random-assignment .theorem name="A random assignment is an $8/7$-approximation"}

Setting every variable independently to $1$ or $0$ with probability $\tfrac12$ satisfies $\tfrac78m$ clauses in expectation, so it is a randomised $\tfrac87$-approximation algorithm for MAX-3-CNF satisfiability.

:::

::: {.proof}

1. Let $Y_j$ be the indicator variable (@def-indicator-variable) that clause $j$ is satisfied, and $Y=Y_1+\dots+Y_m$ the number of satisfied clauses.

2. The clause has three distinct literals, and no variable occurs together with its negation, so the three literals involve three different variables. Their values are independent.

3. The clause fails only if all three literals are $0$, which has probability $(\tfrac12)^3=\tfrac18$. Hence $\Pr[Y_j=1]=1-\tfrac18=\tfrac78$ and $\mathbb E[Y_j]=\tfrac78$ (@prp-expectation-of-indicator).

4. By linearity of expectation (@thm-linearity-of-expectation),
$$\mathbb E[Y]=\sum_{j=1}^m\mathbb E[Y_j]=\frac{7m}8.$$

5. No assignment satisfies more than $m$ clauses, so $C^*\le m$, and the ratio is
$$\frac{C^*}{\mathbb E[Y]}\le\frac m{7m/8}=\frac87.$$
The other quotient $C/C^*$ is at most $1$.

:::

The proof shows more: some assignment satisfies at least $\tfrac78m$ clauses, since the expectation cannot exceed the maximum. Hence every such formula has an assignment satisfying $\tfrac78$ of its clauses. A full count over all assignments of a small formula is worked in @exm-max-3-sat-average.
