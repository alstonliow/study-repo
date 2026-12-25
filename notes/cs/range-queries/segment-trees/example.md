<!-- Added 2026-12-25; our own numbers, computed by script. -->

::: {#exm-segment-trees-best-block .example name="Four numbers on eight entries" level="medium"}

*Problem:* For $a=(2,-3,4,-1,3,-5,2,1)$ build the tree of @prp-segment-tree-best-block, then find the largest block sum inside positions $1..6$.

*Solution:*

1. A leaf with entry $x$ is $(x,x^+,x^+,x^+)$. The rows below go from the leaves to the root; node $v$ joins the nodes $2v$ and $2v+1$.

| $v$ | segment | $t$ | $p$ | $q$ | $b$ |
|---|---|---|---|---|---|
| 8 | $[0,0]$ | 2 | 2 | 2 | 2 |
| 9 | $[1,1]$ | -3 | 0 | 0 | 0 |
| 10 | $[2,2]$ | 4 | 4 | 4 | 4 |
| 11 | $[3,3]$ | -1 | 0 | 0 | 0 |
| 12 | $[4,4]$ | 3 | 3 | 3 | 3 |
| 13 | $[5,5]$ | -5 | 0 | 0 | 0 |
| 14 | $[6,6]$ | 2 | 2 | 2 | 2 |
| 15 | $[7,7]$ | 1 | 1 | 1 | 1 |
| 4 | $[0,1]$ | -1 | 2 | 0 | 2 |
| 5 | $[2,3]$ | 3 | 4 | 3 | 4 |
| 6 | $[4,5]$ | -2 | 3 | 0 | 3 |
| 7 | $[6,7]$ | 3 | 3 | 3 | 3 |
| 2 | $[0,3]$ | 2 | 3 | 3 | 4 |
| 3 | $[4,7]$ | 1 | 3 | 3 | 3 |
| 1 | $[0,7]$ | 3 | 5 | 4 | 6 |

2. At the root, $t=2+1=3$, $p=\max(3,\,2+3)=5$, $q=\max(3,\,1+3)=4$ and $b=\max(4,\,3,\,3+3)=6$.

3. The query for $[1,6]$ takes the maximal nodes inside it, from left to right, and joins them one at a time to the empty segment $(0,0,0,0)$.

| $v$ | segment | node | joined so far |
|---|---|---|---|
| 9 | $[1,1]$ | $(-3,0,0,0)$ | $(-3,0,0,0)$ |
| 5 | $[2,3]$ | $(3,4,3,4)$ | $(0,1,3,4)$ |
| 6 | $[4,5]$ | $(-2,3,0,3)$ | $(-2,3,1,6)$ |
| 14 | $[6,6]$ | $(2,2,2,2)$ | $(0,3,3,6)$ |

4. The answer is the last $b$, which is $6$ (the block $(4,-1,3)$).

:::

::: {#exm-segment-trees-descent .example name="Descent to a threshold" level="easy"}

*Problem:* For $a=(5,3,8,1,4,7,2,6)$ and a tree of maxima, find the first position $k\ge3$ with $a_k\ge6$.

*Solution:*

1. The calls of $\mathrm{Find}$, in the order in which they are made:

| call | $v$ | segment | $s(v)$ | what happens |
|---|---|---|---|---|
| 1 | 1 | $[0,7]$ | 8 | search the children |
| 2 | 2 | $[0,3]$ | 8 | search the children |
| 3 | 4 | $[0,1]$ | 5 | $r<3$: none |
| 4 | 5 | $[2,3]$ | 8 | search the children |
| 5 | 10 | $[2,2]$ | 8 | $r<3$: none |
| 6 | 11 | $[3,3]$ | 1 | maximum below $6$: none |
| 7 | 3 | $[4,7]$ | 7 | search the children |
| 8 | 6 | $[4,5]$ | 7 | search the children |
| 9 | 12 | $[4,4]$ | 4 | maximum below $6$: none |
| 10 | 13 | $[5,5]$ | 7 | leaf: return $5$ |

2. The answer is $k=5$, with $a_5=7$. Node $5$ has maximum $8\ge6$, but the $8$ stands before position $3$: its two children both return "none", and the search goes on to the right.

:::
