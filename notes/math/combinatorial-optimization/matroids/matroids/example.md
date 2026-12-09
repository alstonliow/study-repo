<!-- Added 2026-12-09: examples after CLRS 3e (Section 16.4, the scheduling matroid of unit-time tasks) in our own words. -->

::: {#exm-scheduling-matroid-bases .example name="Bases and circuits of a scheduling matroid" level="medium"}

*Problem:* Take the seven unit-time tasks with deadlines $d=(4,2,4,3,1,4,6)$ and call a set $S$ of tasks independent if it can be scheduled with no task late, which holds exactly when for every $t$ at most $t$ tasks of $S$ have deadline $\le t$. Find the bases and circuits (@def-matroid-circuit), and check (I2) of @def-matroid on a pair of sets.

*Solution:*

1. Tasks $1,\dots,6$ have deadlines $4,2,4,3,1,4$, all at most $4$, and task $7$ has deadline $6$. Let $q=|S\cap\{1,\dots,6\}|$ for a set $S$. Then $N_t(S)=q$ for $t=4,5$, and $N_t(S)\le q+1$ for $t=6,7$.

2. At $t=1,2,3$ the counts are at most $1,2,3$ automatically, since only task $5$ has deadline $\le1$, only tasks $2,5$ have deadline $\le2$, and only tasks $2,4,5$ have deadline $\le3$. At $t=4,5$ the condition says $q\le4$, and then $t=6,7$ hold as $q+1\le5$. So $S$ is independent if and only if $q\le4$, that is, if it contains at most $4$ of the tasks $1,\dots,6$.

3. *Bases.* A base is a maximal independent set: it takes $4$ of the tasks $1,\dots,6$ and task $7$. There are $\binom64=15$ bases, all of size $5$, as the matroid property demands.

4. *Circuits.* A circuit is a minimal dependent set. A set violates the condition exactly when it has $5$ or more of tasks $1,\dots,6$; the minimal ones have exactly $5$ of them. So the circuits are the $\binom65=6$ five-element subsets of $\{1,\dots,6\}$, for example $\{1,2,3,4,5\}$ with $N_4=5>4$. Removing any task leaves $4$ of them, which is independent.

5. *Exchange.* Let $X=\{1,2,3,4\}$ and $Y=\{2,3,4,5,7\}$, both independent and $|Y|>|X|$. The elements of $Y\setminus X$ are $5$ and $7$. Adding $5$ to $X$ gives the circuit $\{1,2,3,4,5\}$, dependent. Adding $7$ gives $\{1,2,3,4,7\}$, independent. So (I2) holds, with $e=7$ the only element that works.

:::
