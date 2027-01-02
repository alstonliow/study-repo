<!-- Solutions marked status="draft" were written by Claude in our own words, checked
     against the official answers; not copied. Owner to review, then remove status. -->

::: {.solution for="prob-mit6046r-6-q2" status="draft"}
*Algorithm.* Sort the events by start time. Keep a min-heap of the clones keyed by the finish time of the last event each one attends. For each event $[s_i,f_i)$ in order: if the heap minimum is at most $s_i$, give the event to that clone and update its key to $f_i$; otherwise create a new clone with key $f_i$. Time $O(n\log n)$.

*Optimality.*

1. *Valid.* A clone receives an event only if its previous event finished by $s_i$, so each clone's events do not overlap.

2. *Lower bound.* Let the depth $d$ be the largest number of events that all contain a common time. Any solution needs at least $d$ clones, since those $d$ events must go to different clones.

3. *Greedy uses $d$.* Suppose the greedy opens clone number $k$ when handling event $i$. Then all $k-1$ existing clones end after $s_i$, and their current events started at or before $s_i$ (events are processed in start order). So those $k-1$ events and event $i$ all contain the time $s_i$: $k\le d$.

So the greedy uses exactly $d$ clones, which is optimal.
:::

::: {.solution for="prob-clrs3e-16-q1" status="draft"}
**a.** *Greedy:* while $n>0$, take the largest coin of value at most $n$ and subtract it.

*Proof.* In an optimal solution:

1. there are at most $4$ pennies ($5$ pennies can be replaced by a nickel);

2. at most $1$ nickel ($2$ nickels are a dime);

3. at most $2$ dimes ($3$ dimes are a quarter and a nickel);

4. not both $2$ dimes and a nickel (they are a quarter).

Each replacement uses fewer coins. So the coins other than quarters are worth at most $24$ cents (with $2$ dimes, $20+4$; with at most $1$ dime, $10+5+4$). Hence the number of quarters is $\lfloor n/25\rfloor$, as the greedy takes. In the rest $r<25$, nickels and pennies are worth at most $9$, so there are $\lfloor r/10\rfloor$ dimes; the pennies are worth at most $4$, which fixes the nickels. So every optimal solution is the greedy one.

**b.** Let $a_i$ be the number of coins $c^i$ in an optimal solution.

1. For $i<k$, $a_i\le c-1$, else $c$ coins $c^i$ could be replaced by one coin $c^{i+1}$, which is fewer.

2. Hence for every $j\le k$ the smaller coins are worth less than $c^j$:
$$\sum_{i<j}a_ic^i\le\sum_{i<j}(c-1)c^i=c^j-1.$$

3. So $a_k=\lfloor n/c^k\rfloor$, then $a_{k-1}$ is the largest possible number for the rest, and so on. These are the greedy choices.

**c.** Coins $\{1,3,4\}$ with $n=6$: greedy takes $4+1+1$, three coins, but $3+3$ uses two.

**d.** Dynamic programming on the amount $m$, with $C[m]$ the smallest number of coins:
$$C[0]=0,\qquad C[m]=1+\min_{i:\,d_i\le m}C[m-d_i].$$

1. It is correct because an optimal solution for $m$ uses some coin $d_i$, and its other coins are an optimal solution for $m-d_i$.

2. Compute $C[1],\dots,C[n]$ in order and record for each $m$ a coin that attains the minimum.

3. Follow the recorded coins from $n$ down to $0$ to list the change.

There are $n$ entries with $k$ choices each: $O(nk)$ time and $O(n)$ space.
:::
