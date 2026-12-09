::: {.problem #prob-mit6046s15-8-q1 origin="external" source="mit6046s15-8-q1"}
**A Simple Simplex Example**

Consider a linear program (LP) consisting of two variables $x_1$ and $x_2$ satisfying the following three constraints:
$$x_1+x_2\le10,\qquad x_2\ge4x_1-20,\qquad x_1+3x_2\le24,\qquad x_1,x_2\ge0.$$
The goal is to maximize the value of the objective function $p=4x_1+x_2$.

(a) Draw a diagram of the feasible region.

(b) Write the given LP in standard form, and transform this standard form representation into slack form.

(c) Use Simplex to solve the resulting slack form LP. Identify the pivots you choose and give the resulting modified LPs and the successive feasible solutions. Indicate the successive solutions on your diagram from Part (a).

(d) Give the dual LP of your standard-form LP from Part (b) and give its optimal value. (Hint: Use your solution to Part (c).)
:::

::: {.problem #prob-mit18065ps-24-q2 origin="external" source="mit18065ps-24-q2"}
Suppose the constraints are $x_1+x_2+2x_3=4$ and $x_1\ge0$, $x_2\ge0$, $x_3\ge0$. Find the three corners of this triangle in $\mathbb{R}^3$. Which corner minimizes the cost $\mathbf{c}^{\mathsf T}\mathbf{x}=5x_1+3x_2+8x_3$ ?
:::

::: {.problem #prob-clrs3e-29-q1 origin="external" source="clrs3e-29-q1"}
**Linear-inequality feasibility**

Given a set of $m$ linear inequalities on $n$ variables $x_1, x_2, \ldots, x_n$, the linear-inequality feasibility problem asks whether there is a setting of the variables that simultaneously satisfies each of the inequalities.

**a.** Show that if we have an algorithm for linear programming, we can use it to solve a linear-inequality feasibility problem. The number of variables and constraints that you use in the linear-programming problem should be polynomial in $n$ and $m$.

**b.** Show that if we have an algorithm for the linear-inequality feasibility problem, we can use it to solve a linear-programming problem. The number of variables and linear inequalities that you use in the linear-inequality feasibility problem should be polynomial in $n$ and $m$, the number of variables and constraints in the linear program.
:::

::: {.problem #prob-clrs3e-29-q2 origin="external" source="clrs3e-29-q2"}
**Complementary slackness**

Complementary slackness describes a relationship between the values of primal variables and dual constraints and between the values of dual variables and primal constraints. Let $\bar{x}$ be a feasible solution to the primal linear program given in (29.16)--(29.18), and let $\bar{y}$ be a feasible solution to the dual linear program given in (29.83)--(29.85). Complementary slackness states that the following conditions are necessary and sufficient for $\bar{x}$ and $\bar{y}$ to be optimal:
$$\sum_{i=1}^{m} a_{ij}\bar{y}_i = c_j \quad\text{or}\quad \bar{x}_j = 0 \qquad\text{for } j = 1, 2, \ldots, n$$
and
$$\sum_{j=1}^{n} a_{ij}\bar{x}_j = b_i \quad\text{or}\quad \bar{y}_i = 0 \qquad\text{for } i = 1, 2, \ldots, m.$$

**a.** Verify that complementary slackness holds for the linear program in lines (29.53)--(29.57).

**b.** Prove that complementary slackness holds for any primal linear program and its corresponding dual.

**c.** Prove that a feasible solution $\bar{x}$ to a primal linear program given in lines (29.16)--(29.18) is optimal if and only if there exist values $\bar{y} = (\bar{y}_1, \bar{y}_2, \ldots, \bar{y}_m)$ such that

1. $\bar{y}$ is a feasible solution to the dual linear program given in (29.83)--(29.85),
2. $\sum_{i=1}^{m} a_{ij}\bar{y}_i = c_j$ for all $j$ such that $\bar{x}_j > 0$, and
3. $\bar{y}_i = 0$ for all $i$ such that $\sum_{j=1}^{n} a_{ij}\bar{x}_j < b_i$.
:::

::: {.problem #prob-clrs3e-29-q3 origin="external" source="clrs3e-29-q3"}
**Integer linear programming**

An integer linear-programming problem is a linear-programming problem with the additional constraint that the variables $x$ must take on integral values. Exercise 34.5-3 shows that just determining whether an integer linear program has a feasible solution is NP-hard, which means that there is no known polynomial-time algorithm for this problem.

**a.** Show that weak duality (Lemma 29.8) holds for an integer linear program.

**b.** Show that duality (Theorem 29.10) does not always hold for an integer linear program.

**c.** Given a primal linear program in standard form, let us define $P$ to be the optimal objective value for the primal linear program, $D$ to be the optimal objective value for its dual, $IP$ to be the optimal objective value for the integer version of the primal (that is, the primal with the added constraint that the variables take on integer values), and $ID$ to be the optimal objective value for the integer version of the dual. Assuming that both the primal integer program and the dual integer program are feasible and bounded, show that
$$IP \le P = D \le ID.$$
:::

::: {.problem #prob-clrs3e-29-q4 origin="external" source="clrs3e-29-q4"}
**Farkas's lemma**

Let $A$ be an $m \times n$ matrix and $c$ be an $n$-vector. Then Farkas's lemma states that exactly one of the systems
$$\begin{aligned} Ax &\le 0, \\ c^{\mathsf T}x &> 0 \end{aligned}$$
and
$$\begin{aligned} A^{\mathsf T}y &= c, \\ y &\ge 0 \end{aligned}$$
is solvable, where $x$ is an $n$-vector and $y$ is an $m$-vector. Prove Farkas's lemma.
:::

::: {.problem #prob-clrs3e-29-q5 origin="external" source="clrs3e-29-q5"}
**Minimum-cost circulation**

In this problem, we consider a variant of the minimum-cost-flow problem from Section 29.2 in which we are not given a demand, a source, or a sink. Instead, we are given, as before, a flow network and edge costs $a(u,v)$. A flow is feasible if it satisfies the capacity constraint on every edge and flow conservation at every vertex. The goal is to find, among all feasible flows, the one of minimum cost. We call this problem the minimum-cost-circulation problem.

**a.** Formulate the minimum-cost-circulation problem as a linear program.

**b.** Suppose that for all edges $(u,v) \in E$, we have $a(u,v) > 0$. Characterize an optimal solution to the minimum-cost-circulation problem.

**c.** Formulate the maximum-flow problem as a minimum-cost-circulation problem linear program. That is given a maximum-flow problem instance $G = (V,E)$ with source $s$, sink $t$ and edge capacities $c$, create a minimum-cost-circulation problem by giving a (possibly different) network $G' = (V',E')$ with edge capacities $c'$ and edge costs $a'$ such that you can discern a solution to the maximum-flow problem from a solution to the minimum-cost-circulation problem.

**d.** Formulate the single-source shortest-path problem as a minimum-cost-circulation problem linear program.
:::
