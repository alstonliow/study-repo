<!-- Added 2026-12-09: examples after CLRS 3e (Section 16.1, the eleven-activity instance of Figure 16.1) in our own words. -->

::: {#exm-earliest-finish-eleven .example name="Earliest finish on eleven requests" level="easy"}

*Problem:* Eleven requests have intervals $[s(i),f(i))$:

| $i$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $s(i)$ | 1 | 3 | 0 | 5 | 3 | 5 | 6 | 8 | 8 | 2 | 12 |
| $f(i)$ | 4 | 5 | 6 | 7 | 9 | 9 | 10 | 11 | 12 | 14 | 16 |

Run the rule of @def-earliest-finish and find a largest compatible set (@def-interval-scheduling).

*Solution:*

1. The requests are already sorted by finishing time, so the first choice is request $1$, with $f(1)=4$. Delete every request that starts before $4$: these are $2$ (starts at $3$), $3$ (starts at $0$), $5$ (starts at $3$) and $10$ (starts at $2$).

2. The remaining requests are $4,6,7,8,9,11$. The earliest finish is request $4$, $[5,7)$. Delete the ones starting before $7$: $6$ (starts at $5$) and $7$ (starts at $6$).

3. The remaining requests are $8,9,11$. Choose request $8$, $[8,11)$, and delete request $9$, which starts at $8<11$.

4. Only request $11$, $[12,16)$, is left, and $s(11)=12\ge f(8)=11$, so it is compatible. The greedy set is $\{1,4,8,11\}$, of size $4$.

5. This is largest: checking all subsets of the eleven requests by computer finds no compatible set of size $5$, as @thm-earliest-finish guarantees.

6. The optimal set is not unique. The set $\{2,4,9,11\}$ is also compatible, with intervals $[3,5),[5,7),[8,12),[12,16)$ (an interval ending at $5$ and one starting at $5$ do not overlap, since the intervals are half-open), and has the same size $4$. The theorem promises only that some optimal set contains the greedy first choice, and it does not say that every optimal set does.

:::
