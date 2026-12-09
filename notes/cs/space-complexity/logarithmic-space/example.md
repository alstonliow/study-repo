<!-- Added 2026-12-09: examples after Sipser 3e (Examples 8.18, 8.19) in our own words. -->

::: {#exm-path-guess-trace .example name="The NL machine for PATH on a small graph" level="easy"}

*Problem:* Run the machine of @prp-path-nl on the graph with nodes $1,\dots,4$, edges $1\to2$, $1\to3$, $2\to4$, $3\to3$, with $s=1$ and $t=4$, and then with $t$ replaced by a fifth node $5$ that has no incoming edge.

*Solution:*

1. *Work tape.* The machine keeps the current node $v$ and a step counter $i$, each written in binary with $\lceil\log_2 m\rceil$ bits, where $m$ is the number of nodes. Here $m=4$ (or $5$), so two to three bits each.

2. *Accepting branch.* Start with $v=1$, $i=0$. Guess the edge $1\to2$: $v=2$, $i=1$. Guess $2\to4$: $v=4$, $i=2$. Now $v=t$, so accept.

3. *Rejecting branches.* The branch that guesses $1\to3$ and then $3\to3$ forever stays at $3$; when $i$ reaches $m=4$ it rejects. A branch at node $4$ with no out-edge simply has no move and rejects.

4. *Second query.* With $t=5$, no branch ever has $v=5$, since no edge enters $5$, so every branch rejects after at most $m$ steps. Hence $\langle G,1,5\rangle\notin\mathit{PATH}$.

5. *Why the counter.* Without the bound $m$ the branch looping at $3$ would not halt. Because a shortest path visits distinct nodes, a path exists iff one with fewer than $m$ edges exists, so the cutoff loses nothing.

:::

::: {#exm-config-count .example name="Counting configurations of a log-space machine" level="medium"}

*Problem:* A TM with a read-only input tape and one work tape has $5$ states and $3$ work-tape symbols (including blank). On inputs of length $n$ it uses at most $\lceil\log_2 n\rceil$ work cells. Bound the number of configurations (@def-configuration-graph).

*Solution:*

1. *Ingredients.* A configuration is a state, the input head position, the content of the used work cells, and the work head position.

2. *Counting.* There are $5$ states, $n$ input positions (plus a constant for end markers), at most $3^{\lceil\log_2 n\rceil}$ work contents and at most $\lceil\log_2 n\rceil$ work head positions.

3. *Simplifying.* $3^{\lceil\log_2 n\rceil}\le 3\cdot3^{\log_2 n}=3\cdot n^{\log_23}$. The number of configurations is therefore at most
$$
5\cdot n\cdot 3\,n^{\log_2 3}\cdot\lceil\log_2n\rceil=O\big(n^{1+\log_23}\log n\big)\subseteq O(n^{3}),
$$
since $1+\log_23<2.6$ and $\log n=O(n^{0.4})$.

4. *Consequence.* A polynomial number of nodes in $G_{M,w}$ is what the proof of @thm-nl-in-p needs; in particular a log-space machine that halts cannot run for more than this many steps.

:::
