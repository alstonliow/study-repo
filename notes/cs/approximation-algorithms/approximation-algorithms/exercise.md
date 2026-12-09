::: {.problem #prob-mit6046s15-9-q1 origin="external" source="mit6046s15-9-q1"}
**Knapsack**

In the Knapsack problem, we are given a set $A=\{a_1,\dots,a_n\}$ of items, where each $a_i$ has a specified positive integer size $s_i$ and a specified positive integer value $v_i$. We are also given a positive integer knapsack capacity $B$. Assume that $s_i\le B$ for every $i$. The problem is to find a subset of $A$ whose total size is at most $B$ and for which the total value is maximized.

In this problem, we will consider approximation algorithms to solve the Knapsack problem.

Notation: For any subset $S$ of $A$, we write $s_S$ for the total of all the sizes in $S$ and $v_S$ for the total of all the values in $S$. Let $Opt$ denote an optimal solution to the problem.

(a) Consider the following greedy algorithm $Alg_1$ to solve the Knapsack problem:

Order all the items $a_i$ in non-increasing order of their density, which is the ratio of value to size, $\frac{v_i}{s_i}$. Make a single pass through the list, from highest to lowest density. For each item encountered, if it still fits, include it, otherwise exclude it.

Prove that algorithm $Alg_1$ does not guarantee any constant approximation ratio. That is, for any positive integer $k$, there is an input to the algorithm for which the total value of the set of items returned by the algorithm is at most $\frac{v_{Opt}}k$.

(b) Consider the following algorithm $Alg_2$.

If the total size of all the items is $\le B$, then include all the items. If not, then order all the items in non-increasing order of their densities. Without loss of generality, assume that this ordering is the same as the ordering of the item indices. Find the smallest index $i$ in the ordered list such that the total size of the first $i$ items exceeds $B$ (i.e., $\sum_{j=1}^is_j>B$, but $\sum_{j=1}^{i-1}s_j\le B$). If $v_i>\sum_{j=1}^{i-1}v_j$, then return $\{a_i\}$. Otherwise, return $\{a_1,\dots,a_{i-1}\}$.

Prove that $Alg_2$ always yields a 2-approximation to the optimal solution.

(c) Let $A=\{a_1,\dots,a_n\}$ be the input ordered arbitrarily, and $V$ be the largest value for any item; then $nV$ is an upper bound on the total value that could be achieved by any solution. For every $i\in\{1,\dots,n\}$ and $v\in\{1,\dots,nV\}$, define $S_{i,v}$ to be the smallest total size of a subset of $\{a_1,\dots,a_i\}$ whose total value is exactly $v$; $S_{i,v}=\infty$ if no such subset exists.

Give a dynamic programming algorithm $Alg_3$ to solve Knapsack exactly. Specifically, give a recurrence to compute all values of $S_{i,v}$, and explain how to use this to solve the Knapsack problem. Analyze its time complexity.

(d) Finally, we develop $Alg_4$, which is a Fully Polynomial Time Approximation Scheme (FPTAS) for Knapsack. The idea is to use an exact dynamic programming algorithm like the one in Part (c), but instead of using the given (possibly large) values for the items, we use versions of the given values that are suitably scaled and rounded down. As in Part (c), order $A=\{a_1,\dots,a_n\}$ arbitrarily, and let $V$ be the largest value for any item.

For any $\varepsilon$, $0<\varepsilon<1$, $Alg_4$ behaves as follows:

For each item $a_i$ with value $v_i$, define a scaled value $v_i'=\left\lfloor\left(\frac{v_i}V\right)\left(\frac n\varepsilon\right)\right\rfloor$.

Using these scaled values (and the given sizes), run $Alg_3$ and output the set $C$ of items that it returns.

Prove that $Alg_4$ is a FPTAS for Knapsack.
:::

::: {.problem #prob-mit6854ps-5-q1 origin="external" source="mit6854ps-5-q1"}
In the bin packing problem, we are given $n$ items, item $i$ being of length $a_i$ ($0<a_i\le1$), and we need to find the minimum number of bins of length 1 so that no bin contains items whose total length exceeds 1. This problem is NP-hard. Consider the following heuristic, called "First Fit" (FF): Consider the items in any order and place each item into the first bin that still has room for it. Let $L^*$ denote the minimum number of bins needed and let $L_{FF}$ be the number of bins obtained by using First Fit.

(a) Show that $L_{FF}\le2L^*-1$ for any instance.

(b) Show that $L_{FF}\le\alpha L^*+\beta$ for some $\alpha<2$. The best possible answer is $\alpha=1.7$ and $\beta=2$, but this is somewhat tricky to show (or *supposedly* tricky: you might have an easy argument).

Hint to get $\alpha=1.75$ in case you don't have any other idea. Consider three types of bins in the packing obtained by FF. $B_1$ consists of the bins containing items of total length greater than $2/3$, $B_2$ consists of the bins not in $B_1$ containing one item of length greater than 0.5 (and possibly other items) and $B_3$ consists of the remaining bins. Show first that $|B_3|\le2$.
:::

::: {.problem #prob-mit6854ps-5-q2 origin="external" source="mit6854ps-5-q2"}
Consider the following problem. Given a collection $\mathcal F$ of subsets of $\{1,\dots,n\}$ and an integer $k$, find $k$ sets $S_1,\dots,S_k$ in $\mathcal F$ such that $|S_1\cup S_2\cup\dots\cup S_k|$ is maximum. This problem is NP-hard. The greedy algorithm first chooses $S_1$ to be the largest set, and then having constructed $S_1,\dots,S_{i-1}$ chooses $S_i$ to be the set that maximizes
$$\left|S_i\setminus\cup_{j=1}^{i-1}S_j\right|.$$
Show that the greedy algorithm is a $1-\left(1-\frac1k\right)^k$-approximation algorithm.

(Hint: You may want to show that, for any $j$, the union of the first $j$ sets given by the greedy algorithm have a cardinality at least
$$\left(1-\left(1-\frac1k\right)^j\right)OPT,$$
where $OPT$ denotes the maximum cardinality of the union of $k$ sets.)
:::

::: {.problem #prob-clrs3e-35-q1 origin="external" source="clrs3e-35-q1"}
**Bin packing**

Suppose that we are given a set of $n$ objects, where the size $s_i$ of the $i$th object satisfies $0 < s_i < 1$. We wish to pack all the objects into the minimum number of unit-size bins. Each bin can hold any subset of the objects whose total size does not exceed 1.

**a.** Prove that the problem of determining the minimum number of bins required is NP-hard. (Hint: Reduce from the subset-sum problem.)

The first-fit heuristic takes each object in turn and places it into the first bin that can accommodate it. Let $S = \sum_{i=1}^{n} s_i$.

**b.** Argue that the optimal number of bins required is at least $\lceil S \rceil$.

**c.** Argue that the first-fit heuristic leaves at most one bin less than half full.

**d.** Prove that the number of bins used by the first-fit heuristic is never more than $\lceil 2S \rceil$.

**e.** Prove an approximation ratio of 2 for the first-fit heuristic.

**f.** Give an efficient implementation of the first-fit heuristic, and analyze its running time.
:::

::: {.problem #prob-clrs3e-35-q2 origin="external" source="clrs3e-35-q2"}
**Approximating the size of a maximum clique**

Let $G = (V,E)$ be an undirected graph. For any $k \ge 1$, define $G^{(k)}$ to be the undirected graph $(V^{(k)}, E^{(k)})$, where $V^{(k)}$ is the set of all ordered $k$-tuples of vertices from $V$ and $E^{(k)}$ is defined so that $(v_1, v_2, \ldots, v_k)$ is adjacent to $(w_1, w_2, \ldots, w_k)$ if and only if for $i = 1, 2, \ldots, k$, either vertex $v_i$ is adjacent to $w_i$ in $G$, or else $v_i = w_i$.

**a.** Prove that the size of the maximum clique in $G^{(k)}$ is equal to the $k$th power of the size of the maximum clique in $G$.

**b.** Argue that if there is an approximation algorithm that has a constant approximation ratio for finding a maximum-size clique, then there is a polynomial-time approximation scheme for the problem.
:::

::: {.problem #prob-clrs3e-35-q3 origin="external" source="clrs3e-35-q3"}
**Weighted set-covering problem**

Suppose that we generalize the set-covering problem so that each set $S_i$ in the family $\mathcal{F}$ has an associated weight $w_i$ and the weight of a cover $\mathcal{C}$ is $\sum_{S_i \in \mathcal{C}} w_i$. We wish to determine a minimum-weight cover. (Section 35.3 handles the case in which $w_i = 1$ for all $i$.)

Show how to generalize the greedy set-covering heuristic in a natural manner to provide an approximate solution for any instance of the weighted set-covering problem. Show that your heuristic has an approximation ratio of $H(d)$, where $d$ is the maximum size of any set $S_i$.
:::

::: {.problem #prob-clrs3e-35-q4 origin="external" source="clrs3e-35-q4"}
**Maximum matching**

Recall that for an undirected graph $G$, a matching is a set of edges such that no two edges in the set are incident on the same vertex. In Section 26.3, we saw how to find a maximum matching in a bipartite graph. In this problem, we will look at matchings in undirected graphs in general (i.e., the graphs are not required to be bipartite).

**a.** A maximal matching is a matching that is not a proper subset of any other matching. Show that a maximal matching need not be a maximum matching by exhibiting an undirected graph $G$ and a maximal matching $M$ in $G$ that is not a maximum matching. (Hint: You can find such a graph with only four vertices.)

**b.** Consider an undirected graph $G = (V,E)$. Give an $O(E)$-time greedy algorithm to find a maximal matching in $G$.

In this problem, we shall concentrate on a polynomial-time approximation algorithm for maximum matching. Whereas the fastest known algorithm for maximum matching takes superlinear (but polynomial) time, the approximation algorithm here will run in linear time. You will show that the linear-time greedy algorithm for maximal matching in part (b) is a 2-approximation algorithm for maximum matching.

**c.** Show that the size of a maximum matching in $G$ is a lower bound on the size of any vertex cover for $G$.

**d.** Consider a maximal matching $M$ in $G = (V,E)$. Let
$$T = \{v \in V : \text{some edge in } M \text{ is incident on } v\}.$$
What can you say about the subgraph of $G$ induced by the vertices of $G$ that are not in $T$?

**e.** Conclude from part (d) that $2|M|$ is the size of a vertex cover for $G$.

**f.** Using parts (c) and (e), prove that the greedy algorithm in part (b) is a 2-approximation algorithm for maximum matching.
:::

::: {.problem #prob-clrs3e-35-q5 origin="external" source="clrs3e-35-q5"}
**Parallel machine scheduling**

In the parallel-machine-scheduling problem, we are given $n$ jobs, $J_1, J_2, \ldots, J_n$, where each job $J_k$ has an associated nonnegative processing time of $p_k$. We are also given $m$ identical machines, $M_1, M_2, \ldots, M_m$. Any job can run on any machine. A schedule specifies, for each job $J_k$, the machine on which it runs and the time period during which it runs. Each job $J_k$ must run on some machine $M_i$ for $p_k$ consecutive time units, and during that time period no other job may run on $M_i$. Let $C_k$ denote the completion time of job $J_k$, that is, the time at which job $J_k$ completes processing. Given a schedule, we define $C_{\max} = \max_{1 \le j \le n} C_j$ to be the makespan of the schedule. The goal is to find a schedule whose makespan is minimum.

For example, suppose that we have two machines $M_1$ and $M_2$ and that we have four jobs $J_1, J_2, J_3, J_4$, with $p_1 = 2$, $p_2 = 12$, $p_3 = 4$, and $p_4 = 5$. Then one possible schedule runs, on machine $M_1$, job $J_1$ followed by job $J_2$, and on machine $M_2$, it runs job $J_4$ followed by job $J_3$. For this schedule, $C_1 = 2$, $C_2 = 14$, $C_3 = 9$, $C_4 = 5$, and $C_{\max} = 14$. An optimal schedule runs $J_2$ on machine $M_1$, and it runs jobs $J_1$, $J_3$, and $J_4$ on machine $M_2$. For this schedule, $C_1 = 2$, $C_2 = 12$, $C_3 = 6$, $C_4 = 11$, and $C_{\max} = 12$.

Given a parallel-machine-scheduling problem, we let $C^*_{\max}$ denote the makespan of an optimal schedule.

**a.** Show that the optimal makespan is at least as large as the greatest processing time, that is,
$$C^*_{\max} \ge \max_{1 \le k \le n} p_k.$$

**b.** Show that the optimal makespan is at least as large as the average machine load, that is,
$$C^*_{\max} \ge \frac{1}{m}\sum_{1 \le k \le n} p_k.$$

Suppose that we use the following greedy algorithm for parallel machine scheduling: whenever a machine is idle, schedule any job that has not yet been scheduled.

**c.** Write pseudocode to implement this greedy algorithm. What is the running time of your algorithm?

**d.** For the schedule returned by the greedy algorithm, show that
$$C_{\max} \le \frac{1}{m}\sum_{1 \le k \le n} p_k + \max_{1 \le k \le n} p_k.$$
Conclude that this algorithm is a polynomial-time 2-approximation algorithm.
:::

::: {.problem #prob-clrs3e-35-q6 origin="external" source="clrs3e-35-q6"}
**Approximating a maximum spanning tree**

Let $G = (V,E)$ be an undirected graph with distinct edge weights $w(u,v)$ on each edge $(u,v) \in E$. For each vertex $v \in V$, let $\max(v) = \operatorname{argmax}_{(u,v)\in E}\{w(u,v)\}$ be the maximum-weight edge incident on that vertex. Let $S_G = \{\max(v) : v \in V\}$ be the set of maximum-weight edges incident on each vertex, and let $T_G$ be the maximum-weight spanning tree of $G$, that is, the spanning tree of maximum total weight. For any subset of edges $E' \subseteq E$, define $w(E') = \sum_{(u,v)\in E'} w(u,v)$.

**a.** Give an example of a graph with at least 4 vertices for which $S_G = T_G$.

**b.** Give an example of a graph with at least 4 vertices for which $S_G \ne T_G$.

**c.** Prove that $S_G \subseteq T_G$ for any graph $G$.

**d.** Prove that $w(S_G) \ge w(T_G)/2$ for any graph $G$.

**e.** Give an $O(V+E)$-time algorithm to compute a 2-approximation to the maximum spanning tree.
:::

::: {.problem #prob-clrs3e-35-2-q3 origin="external" source="clrs3e-35.2-q3"}
Consider the following closest-point heuristic for building an approximate traveling-salesman tour whose cost function satisfies the triangle inequality. Begin with a trivial cycle consisting of a single arbitrarily chosen vertex. At each step, identify the vertex $u$ that is not on the cycle but whose distance to any vertex on the cycle is minimum. Suppose that the vertex on the cycle that is nearest $u$ is vertex $v$. Extend the cycle to include $u$ by inserting $u$ just after $v$. Repeat until all vertices are on the cycle. Prove that this heuristic returns a tour whose total cost is not more than twice the cost of an optimal tour.
:::
