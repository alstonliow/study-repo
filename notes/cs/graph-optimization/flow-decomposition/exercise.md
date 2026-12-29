::: {.problem #prob-mit6854ps-2-q1 origin="external" source="mit6854ps-2-q1"}
Given a directed graph $G=(V,E)$, a source $s\in V$, a sink $t\in V$ and a length function $l:E\to\mathbb R$, the fattest path problem is to find a simple path $P$ from $s$ to $t$ which maximizes $\min_{(v,w)\in P}l(v,w)$.

(a) Give a modification of Dijkstra's algorithm for the shortest path problem which solves the fattest path problem. Argue correctness of your algorithm.

(b) Suppose that all arcs lengths are integer-valued between 1 and $m$ where $m=|E|$. Can you provide an implementation of your algorithm that runs in $O(m)$ time? (Hint: Do not use any fancy priority queue.)
:::

::: {.problem #prob-mit6854ps-2-q2 origin="external" source="mit6854ps-2-q2"}
In this problem, you will show that the fattest augmenting path algorithm for the maximum flow problem can be implemented to run in $O(m)$ time per iteration after some basic preprocessing. Remember that in the fattest augmenting path algorithm, the augmenting path with largest minimum residual capacity is chosen at every iteration.

(a) Show that if we have a total ordering of the residual capacities then the fattest augmenting path can be found in $O(m)$ time.

(b) Show that, this total ordering of the residual capacities can be maintained in $O(m)$ time after pushing flow along one augmenting path (how do the residual capacities change)?

(c) What is the running time of the resulting implementation of the fattest augmenting path algorithm?
:::
