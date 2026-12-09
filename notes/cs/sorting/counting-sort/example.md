<!-- Added 2026-12-09: examples after CLRS 3e (Figure 8.2, counting sort of eight keys) in our own words. -->

::: {#exm-counting-sort-prefix-sums .example name="Counting sort with counts and prefix sums" level="easy"}

*Problem:* Sort the keys $A=[2,5,3,0,2,3,0,3]$, which lie in $\{0,\dots,5\}$, by the counting version of @def-counting-sort that uses counts and prefix sums instead of chains.

*Solution:*

1. *Count.* Scan $A$ and count the occurrences of each key $0,\dots,5$:
   $$C=[2,0,2,3,0,1].$$
   Two zeros, no ones, two twos, three threes, no fours, one five; the counts add up to $8$.

2. *Start positions.* The first output position of key $k$ is the number of items with a smaller key. Adding the counts from the left gives
   $$s=[0,\;2,\;2,\;4,\;7,\;7],$$
   for example $s_3=2+0+2=4$. The keys $0$ occupy positions $0,1$, the keys $2$ positions $2,3$, the keys $3$ positions $4,5,6$ and the key $5$ position $7$.

3. *Place in input order.* Read $A$ from the left; write each item at the current position of its key and advance that position by one.
   - $A_0=2$ goes to position $2$ (now $s_2=3$).
   - $A_1=5$ goes to position $7$.
   - $A_2=3$ goes to position $4$ (now $s_3=5$).
   - $A_3=0$ goes to position $0$ (now $s_0=1$).
   - $A_4=2$ goes to position $3$.
   - $A_5=3$ goes to position $5$.
   - $A_6=0$ goes to position $1$.
   - $A_7=3$ goes to position $6$.

4. The output is $B=[0,0,2,2,3,3,3,5]$. Equal keys stay in input order, for instance the three $3$s come from $A_2,A_5,A_7$ in that order, so the sort is stable (@prp-counting-sort).

5. The cost is one pass over $A$ for the counts, one pass over the $u=6$ keys for the sums, and one pass over $A$ for the placement: $\Theta(n+u)$ with $n=8$.

:::
