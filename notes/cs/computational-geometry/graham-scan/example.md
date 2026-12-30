<!-- 2026-12-30: our own run of the monotone chain. -->

::: {#exm-graham-scan-chain .example name="The two chains on nine points" level="easy"}

*Problem:* Run the monotone chain on the nine points of @exm-graham-scan-1.

*Solution:*

1. Sorted by $(x,y)$: $(0,2),(1,4),(2,0),(2,2),(3,3),(3,6),(4,4),(5,1),(6,3)$.

2. Lower chain. Each row is one point $p$; the stack is written after pushing $p$.

| $p$ | popped | stack |
|---|---|---|
| $(0,2)$ | | $(0,2)$ |
| $(1,4)$ | | $(0,2),(1,4)$ |
| $(2,0)$ | $(1,4)$ | $(0,2),(2,0)$ |
| $(2,2)$ | | $(0,2),(2,0),(2,2)$ |
| $(3,3)$ | $(2,2)$ | $(0,2),(2,0),(3,3)$ |
| $(3,6)$ | | $(0,2),(2,0),(3,3),(3,6)$ |
| $(4,4)$ | $(3,6),(3,3)$ | $(0,2),(2,0),(4,4)$ |
| $(5,1)$ | $(4,4)$ | $(0,2),(2,0),(5,1)$ |
| $(6,3)$ | | $(0,2),(2,0),(5,1),(6,3)$ |

3. Upper chain, over the reversed list.

| $p$ | popped | stack |
|---|---|---|
| $(6,3)$ | | $(6,3)$ |
| $(5,1)$ | | $(6,3),(5,1)$ |
| $(4,4)$ | $(5,1)$ | $(6,3),(4,4)$ |
| $(3,6)$ | $(4,4)$ | $(6,3),(3,6)$ |
| $(3,3)$ | | $(6,3),(3,6),(3,3)$ |
| $(2,2)$ | $(3,3)$ | $(6,3),(3,6),(2,2)$ |
| $(2,0)$ | | $(6,3),(3,6),(2,2),(2,0)$ |
| $(1,4)$ | $(2,0),(2,2)$ | $(6,3),(3,6),(1,4)$ |
| $(0,2)$ | | $(6,3),(3,6),(1,4),(0,2)$ |

4. Drop the last point of each chain and join them: $(0,2),(2,0),(5,1),(6,3),(3,6),(1,4)$. This is the hull of @exm-graham-scan-1.

:::
