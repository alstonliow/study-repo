::: {.problem #prob-mit18433-5-q8 origin="external" source="mit18433-5-q8"}
We are given $n$ jobs that each take one unit of processing time. All jobs are available at time 0, and job $j$ has a profit of $c_j$ and a deadline $d_j$. The profit for job $j$ will only be earned if the job completes by time $d_j$. The problem is to find an ordering of the jobs that maximizes the total profit. First, prove that if a subset of the jobs can be completed on time, then they can also be completed on time if they are scheduled in the order of their deadlines. Now, let $E(M)=\{1,2,\cdots,n\}$ and let $\mathcal I(M)=\{J\subseteq E(M):J\text{ can be completed on time}\}$. Prove that $M$ is a matroid and describe how to find an optimal ordering for the jobs.
:::

::: {.problem #prob-clrs3e-16-q4 origin="external" source="clrs3e-16-q4"}
**Scheduling variations**

Consider the following algorithm for the problem from Section 16.5 of scheduling unit-time tasks with deadlines and penalties. Let all $n$ time slots be initially empty, where time slot $i$ is the unit-length slot of time that finishes at time $i$. We consider the tasks in order of monotonically decreasing penalty. When considering task $a_j$, if there exists a time slot at or before $a_j$'s deadline $d_j$ that is still empty, assign $a_j$ to the latest such slot, filling it. If there is no such slot, assign task $a_j$ to the latest of the as yet unfilled slots.

**a.** Argue that this algorithm always gives an optimal answer.

**b.** Use the fast disjoint-set forest presented in Section 21.3 to implement the algorithm efficiently. Assume that the set of input tasks has already been sorted into monotonically decreasing order by penalty. Analyze the running time of your implementation.
:::
