<!-- Added 2026-12-25; our own numbers, computed by script. -->

::: {#exm-lazy-propagation-assign-add .example name="Assign and add with push-downs" level="medium"}

*Problem:* For $a=(3,1,4,1,5,9,2,6)$ with range sums, do in this order: assign $5$ to positions $0..3$, add $2$ to $0..7$, assign $1$ to $2..5$, then ask for the sum of $1..4$. Tags are pairs (assign, add) as in the note.

*Solution:*

1. After the build: $s(1)=31$, $s(2)=9$, $s(3)=22$, $s(4)=4$, $s(5)=5$, $s(6)=14$, $s(7)=8$. All tags are "none". Each table lists every node that changes, in order; $s(v)$ and $t(v)$ are the values after the action. "push $u$" applies $t(u)$ to a child, and $t(u)$ is then "none".

2. Assign $5$ to $0..3$, the tag $(5,0)$:

| action | $v$ | segment | $s(v)$ | $t(v)$ |
|---|---|---|---|---|
| apply | 2 | $[0,3]$ | 20 | $(5,0)$ |
| recompute | 1 | $[0,7]$ | 42 | none |

3. Add $2$ to $0..7$, the tag $(\bot,2)$. The root is covered:

| action | $v$ | segment | $s(v)$ | $t(v)$ |
|---|---|---|---|---|
| apply | 1 | $[0,7]$ | 58 | $(\bot,2)$ |

4. Assign $1$ to $2..5$, the tag $(1,0)$. Node $2$ still holds the older assignment below the addition of the root, so the order of the push-downs matters:

| action | $v$ | segment | $s(v)$ | $t(v)$ |
|---|---|---|---|---|
| push 1 | 2 | $[0,3]$ | 28 | $(5,2)$ |
| push 1 | 3 | $[4,7]$ | 30 | $(\bot,2)$ |
| push 2 | 4 | $[0,1]$ | 14 | $(5,2)$ |
| push 2 | 5 | $[2,3]$ | 14 | $(5,2)$ |
| apply | 5 | $[2,3]$ | 2 | $(1,0)$ |
| recompute | 2 | $[0,3]$ | 16 | none |
| push 3 | 6 | $[4,5]$ | 18 | $(\bot,2)$ |
| push 3 | 7 | $[6,7]$ | 12 | $(\bot,2)$ |
| apply | 6 | $[4,5]$ | 2 | $(1,0)$ |
| recompute | 3 | $[4,7]$ | 14 | none |
| recompute | 1 | $[0,7]$ | 30 | none |

5. Query $1..4$:

| action | $v$ | segment | $s(v)$ | $t(v)$ |
|---|---|---|---|---|
| push 4 | 8 | $[0,0]$ | 7 | (leaf) |
| push 4 | 9 | $[1,1]$ | 7 | (leaf) |
| push 6 | 12 | $[4,4]$ | 1 | (leaf) |
| push 6 | 13 | $[5,5]$ | 1 | (leaf) |

6. The query adds the covered nodes $9$, $5$, $12$: $7 + 2 + 1=10$. The array is now $(7,7,1,1,1,1,4,8)$, which gives the same sum.

:::
