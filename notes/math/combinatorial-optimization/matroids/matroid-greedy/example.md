<!-- Added 2026-12-09: examples after CLRS 3e (Section 16.4, scheduling unit-time tasks with deadlines and penalties) in our own words. -->

::: {#exm-matroid-greedy-scheduling .example name="Greedy on the scheduling matroid" level="medium"}

*Problem:* Seven unit-time tasks $1,\dots,7$ have deadlines $d=(4,2,4,3,1,4,6)$ and penalties $w=(70,60,50,40,30,20,10)$, paid when a task finishes after its deadline. A set of tasks is *independent* if it can be scheduled with no task late. Use @def-matroid-greedy with the penalties as weights to find a set of on-time tasks of largest total penalty, and so the schedule with the least total penalty.

*Solution:*

1. *The independence test.* Put the tasks of a set in order of deadline; the $k$-th one then finishes at time $k$. The set is independent if and only if for every time $t$ at most $t$ of its tasks have deadline $\le t$: if more than $t$ tasks had to finish by time $t$, one of them is late, and if the condition holds, the $k$-th task in the deadline order has deadline $\ge k$. Write $N_t(S)$ for that count. That these sets form a matroid is the content of the exercise of this note; here we only use the test.

2. *The order.* The weights $70,60,50,40,30,20,10$ are already decreasing, so greedy examines the tasks in the order $1,2,\dots,7$.

3. Task $1$ (deadline $4$): $S=\{1\}$ has $N_4=1\le4$, accepted. Task $2$ (deadline $2$): $S=\{1,2\}$ has $N_2=1$, $N_4=2$, accepted. Task $3$ (deadline $4$): $N_4=3\le4$, accepted. Task $4$ (deadline $3$): $N_3=2$ (tasks $2$ and $4$) and $N_4=4\le4$, accepted.

4. Task $5$ (deadline $1$): $S=\{1,2,3,4,5\}$ has $N_4=5>4$, so it is dependent and task $5$ is rejected. Task $6$ (deadline $4$): again $N_4=5>4$, rejected. Task $7$ (deadline $6$): $N_4=4$, $N_6=5\le6$, so $S=\{1,2,3,4,7\}$ is independent and task $7$ is accepted.

5. By @thm-matroid-greedy the set $\{1,2,3,4,7\}$ has the largest weight among independent sets of size $5$, and no independent set is larger. Its weight is $70+60+50+40+10=230$ out of a total of $280$, so the penalty is $280-230=50$, from the late tasks $5$ and $6$ ($30+20$).

6. A schedule: the on-time tasks in deadline order $2,4,1,3,7$ finishing at times $1,\dots,5$ (deadlines $2,3,4,4,6$ are met), then the late tasks $5,6$ at times $6$ and $7$. The total penalty is $30+20=50$.

:::
