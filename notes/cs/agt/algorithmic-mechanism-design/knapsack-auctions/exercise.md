::: {.problem #prob-cs364ae-2-q15 origin="external" source="cs364ae-2-q15"}
Continuing the previous exercise, restrict now to feasible sets $X$ that contain only 0-1 vectors — that is, each bidder either wins or loses. We can thus identify each feasible outcome with a "feasible set" of bidders (the winners in that outcome). Assume further that the environment is "downward closed," meaning that subsets of a feasible set are again feasible.

Recall from lecture that Myerson's payment formula dictates that a winning bidder pays its "critical bid" — the lowest bid at which it would continue to win. Prove that, when $S^*$ is the set of winning bidders and $i\in S^*$, $i$'s critical bid equals the difference between (i) the maximum surplus of a feasible set that excludes $i$ (you should assume there is at least one such set); and (ii) the surplus $\sum_{j\in S^*\setminus\{i\}}v_j$ of the bidders other than $i$ in the chosen outcome $S^*$. Also, is this difference always nonnegative?

Remark: In the above sense, a winning bidder pays its "externality" — the surplus loss it imposes on others.
:::

::: {.problem #prob-cs364ae-2-q16 origin="external" source="cs364ae-2-q16"}
Continuing the previous exercise, consider a 0-1 downward-closed single-parameter environment. Suppose you are given a "black box" that can compute the surplus-maximizing allocation rule $x(b)$ for an arbitrary input $b$. Explain how to compute the payments identified in the previous exercise by invoking this black box multiple times.
:::

::: {.problem #prob-cs364ae-2-q18 origin="external" source="cs364ae-2-q18"}
Prove that the Knapsack auction allocation rule induced by the greedy $\frac12$-approximation algorithm covered in lecture is monotone.
:::

::: {.problem #prob-cs364ap-1-q4 origin="external" source="cs364ap-1-q4"}
Recall the Knapsack problem studied in lecture, and the DSIC 2-approximation mechanism that we gave for it. There are $n$ bidders, each with a private valuation $v_i$ and a publicly known size $c_i$. There is a publicly known budget (or "knapsack capacity") $C$. The feasible allocations correspond to subsets $S$ of bidders for which $\sum_{i\in S}c_i\le C$. We assume that $c_i\le C$ for every $i$.

The problem of computing the surplus-maximizing feasible allocation is precisely the Knapsack problem. Recall that this problem is NP-hard but can be solved in pseudo-polynomial time using dynamic programming (in time $\mathrm{poly}(n)\cdot C$ when the costs and budget are integral, and in time $\mathrm{poly}(n)\cdot\max_iv_i$ when the valuations are integral). In lecture we discussed a well-known 2-approximation algorithm. See any algorithms textbook (or the instructor's Coursera lectures on algorithms) for proofs of these facts.

(a) [Do not hand in.] We next review a fully polynomial-time approximation scheme (FPTAS) for the Knapsack problem. Given a parameter $\epsilon>0$ consider the following algorithm $A_\epsilon$:

- Round each $v_i$ up to the nearest multiple of $\epsilon V/n$, call it $v_i'$.
- Multiply through by $n/\epsilon V$ to get integers $v_1'',\ldots,v_n''$.
- Solve the Knapsack problem for the $v_i''$'s exactly using a pseudo-polynomial-time algorithm.

Recall (or look up the fact) that, if we set the parameter $V$ to be $\max_iv_i$, then the algorithm $A_\epsilon$ runs in polynomial time and gives a $(1-\epsilon)$-approximation for the Knapsack problem.

(b) Prove that if $V$ is fixed up front, then the algorithm $A_\epsilon$ defines a monotone allocation rule (for any $\epsilon$).

(c) Suppose we try to first set $V=\max_iv_i$ and then run the algorithm $A_\epsilon$. Prove that this combined algorithm does not always define a monotone allocation rule.

(d) Give a truthful fully polynomial-time approximation scheme for the Knapsack problem with private valuations. The running time of your algorithm should be polynomial in both $n$ and $1/\epsilon$.

[Hint: Under what conditions does taking the better of two monotone allocation rules yield another monotone allocation rule?]

(e) Suppose, for this part of the problem only, that we have two knapsacks with known capacities. An obvious approach is to use the 2-approximation algorithm discussed in lecture to pack one knapsack, and then to use it again to pack the other knapsack using the remaining bidders. Does this algorithm define a monotone allocation rule? Either prove that it does or give an explicit counterexample.

(f) Suppose, for this part of the problem only, that each bidder $i$ has a private valuation $v_i$ and also a private size $c_i$. The first step of a sealed-bid mechanism thus accepts a reported valuation $b_i$ and a reported capacity $a_i$ from each bidder $i$. The second step of a mechanism decides how much capacity $y_i$ to award to each bidder $i$, subject to the constraint that $\sum_{i=1}^ny_i\le C$. The third step of a mechanism charges a price $p_i$ to each bidder $i$. The utility of a bidder $i$ in an outcome is defined as $v_ix_i-p_i$, where $x_i$ is $1$ if the bidder gets its required capacity ($y_i\ge c_i$) and $0$ otherwise (if $y_i<c_i$). The mechanism from class extends naturally to this setting of private sizes. Specifically, the mechanism uses the 2-approximation algorithm (with the reported data $b$ and $a$) to select a subset $S$ of winning bidders whose reported sizes fit in the knapsack (i.e., $\sum_{i\in S}a_i\le C$). Second, the mechanism awards capacity $a_i$ to each winner $i\in S$ and capacity $0$ to each losing bidder. Third, the mechanism charges payments as if the reported sizes were known a priori: that is, the payment of a winning bidder $i\in S$ is the minimum bid $b_i'$ at which it would continue to win (holding its reported size $a_i$ fixed).

Is this extended mechanism DSIC? Prove it or give an explicit counterexample.
:::
