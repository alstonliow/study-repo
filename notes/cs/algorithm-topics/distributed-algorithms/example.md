<!-- Added 2026-12-29: a run of our own (checked by computation). -->

::: {#exm-distributed-algorithms-luby .example name="Luby's algorithm on a six-cycle" level="easy"}

*Problem:* The network is the cycle $1,2,3,4,5,6,1$. In the first phase the processes pick $0.62, 0.35, 0.81, 0.17, 0.44, 0.55$. Run @def-luby-mis.

*Solution:*

1. In phase 1 each number is compared with the two neighbours'. Processes $1$ and $3$ are larger than both, so they join.

| process | own | neighbours' | result |
|---|---|---|---|
| 1 | 0.62 | 0.55, 0.35 | joins |
| 2 | 0.35 | 0.62, 0.81 | leaves |
| 3 | 0.81 | 0.35, 0.17 | joins |
| 4 | 0.17 | 0.81, 0.44 | leaves |
| 5 | 0.44 | 0.17, 0.55 | stays |
| 6 | 0.55 | 0.44, 0.62 | leaves |

2. $2$ and $6$ are neighbours of $1$, and $2$ and $4$ are neighbours of $3$; they leave.

3. In phase 2 only $5$ is active. It has no active neighbour, so it joins whatever number it draws.

4. The result is $\{1,3,5\}$. All six edges were removed in phase 1, more than the expected half.

:::
