<!-- Added 2026-12-28: our own numbers, computed by a script. -->

::: {#exm-bitmask-dp-groups .example name="Fewest groups for four weights"}

*Problem:* put items with weights $4,8,6,1$ into as few groups of weight at most $10$ as possible.

*Solution:* apply @prp-bitmask-dp-groups. Item $i$ is bit $i-1$ of the mask, and the sets are handled in the order of their masks. If several items give the same pair, keep the smallest item.

| mask | $S$ | $\mathrm{best}(S)$ | last item |
|---|---|---|---|
| $0$ | $\emptyset$ | $(1,0)$ |  |
| $1$ | $\{1\}$ | $(1,4)$ | $1$ |
| $2$ | $\{2\}$ | $(1,8)$ | $2$ |
| $3$ | $\{1,2\}$ | $(2,4)$ | $1$ |
| $4$ | $\{3\}$ | $(1,6)$ | $3$ |
| $5$ | $\{1,3\}$ | $(1,10)$ | $1$ |
| $6$ | $\{2,3\}$ | $(2,6)$ | $3$ |
| $7$ | $\{1,2,3\}$ | $(2,8)$ | $2$ |
| $8$ | $\{4\}$ | $(1,1)$ | $4$ |
| $9$ | $\{1,4\}$ | $(1,5)$ | $1$ |
| $10$ | $\{2,4\}$ | $(1,9)$ | $2$ |
| $11$ | $\{1,2,4\}$ | $(2,4)$ | $1$ |
| $12$ | $\{3,4\}$ | $(1,7)$ | $3$ |
| $13$ | $\{1,3,4\}$ | $(2,1)$ | $4$ |
| $14$ | $\{2,3,4\}$ | $(2,6)$ | $3$ |
| $15$ | $\{1,2,3,4\}$ | $(2,9)$ | $2$ |

So two groups are needed. Walking back from mask $15$ by the last items gives $2, 4, 1, 3$: the items were put in the order $3, 1, 4, 2$.
The groups have the weights $6,4$ and $1,8$.

:::

::: {#exm-bitmask-dp-tiling .example name="Domino tilings of a 2 by 3 board"}

*Problem:* count the domino tilings of a board with $2$ rows and $3$ columns by the profile algorithm.

*Solution:* a mask is written with bit $1$ first and bit $0$ last. The table shows the nonzero entries of $D$ after each cell; at the start $D[00]=1$.

| cell (row, column) | nonzero entries of $D$ |
|---|---|
| $(1,1)$ | $D[01]=1$, $D[10]=1$ |
| $(2,1)$ | $D[00]=1$, $D[11]=1$ |
| $(1,2)$ | $D[01]=2$, $D[10]=1$ |
| $(2,2)$ | $D[00]=2$, $D[11]=1$ |
| $(1,3)$ | $D[01]=3$ |
| $(2,3)$ | $D[00]=3$ |

The answer is $D[00]=3$.

:::
