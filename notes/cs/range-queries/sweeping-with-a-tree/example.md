<!-- Added 2026-12-25; our own numbers, computed by script. -->

::: {#exm-sweeping-with-a-tree-crossings .example name="Three horizontal and four vertical segments" level="easy"}

*Problem:* Count the pairs that share a point among the horizontal segments $h_1=[1,6]\times\{2\}$, $h_2=[3,8]\times\{5\}$, $h_3=[6,9]\times\{7\}$ and the vertical segments $v_1=\{3\}\times[1,5]$, $v_2=\{5\}\times[3,4]$, $v_3=\{6\}\times[2,7]$, $v_4=\{9\}\times[0,4]$.

*Solution:*

1. The heights of the horizontal segments give $Y=(2,5,7)$, so the Fenwick tree has the places $1..3$.

2. The events, sorted by $x$ and then by type ($0$ add, $1$ ask, $2$ remove):

| $x$ | type | action | $T[1..3]$ after it | $\mathit{ans}$ |
|---|---|---|---|---|
| 1 | 0 | add $h_1$: add$(1,+1)$ | $(1,1,0)$ | 0 |
| 3 | 0 | add $h_2$: add$(2,+1)$ | $(1,2,0)$ | 0 |
| 3 | 1 | ask $v_1$: $a=0$, $b=2$, $2-0=2$ | $(1,2,0)$ | 2 |
| 5 | 1 | ask $v_2$: $a=1$, $b=1$, $1-1=0$ | $(1,2,0)$ | 2 |
| 6 | 0 | add $h_3$: add$(3,+1)$ | $(1,2,1)$ | 2 |
| 6 | 1 | ask $v_3$: $a=0$, $b=3$, $3-0=3$ | $(1,2,1)$ | 5 |
| 6 | 2 | remove $h_1$: add$(1,-1)$ | $(0,1,1)$ | 5 |
| 8 | 2 | remove $h_2$: add$(2,-1)$ | $(0,0,1)$ | 5 |
| 9 | 1 | ask $v_4$: $a=0$, $b=1$, $0-0=0$ | $(0,0,1)$ | 5 |
| 9 | 2 | remove $h_3$: add$(3,-1)$ | $(0,0,0)$ | 5 |

3. The answer is $5$. At $x=3$ the segment $h_2$ is added before $v_1$ asks, so their common end point is counted. At $x=6$ the segment $h_3$ starts before $v_3$ asks and $h_1$ is removed after it, so $v_3$ counts all three.

:::
