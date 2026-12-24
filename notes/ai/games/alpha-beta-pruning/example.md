<!-- Added 2026-12-24: our own tree; every bound computed by a short Python script. -->

::: {#exm-alpha-beta-pruning-depth-four .example name="Bounds through a tree of depth four" level="easy"}

*Problem:* A complete binary tree of depth $4$ has a max node at the root, then min, max and min nodes, then $16$ leaves. Read from left to right, the leaves under the root's left child are
$[[[20,8],[9,13]],[[15,17],[5,2]]]$
and under its right child
$[[[19,7],[12,3]],[[11,6],[10,4]]]$.
Run alpha-beta pruning (@def-alpha-beta-pruning) and give $(\alpha,\beta)$ at every node visited.

*Solution:*

1. A node is named by its path from the root: L is the left child, LR the right child of L, and so on. The rows are in the order in which the calls return.

| node | (α, β) on entry | children seen | (α, β) at exit | returns |
|---------|--------------|----------|--------------|---------|
| LLL (min) | (−∞, ∞) | 20, 8 | (−∞, 8) | 8 |
| LLR (min) | (8, ∞) | 9, 13 | (8, 9) | 9 |
| LL (max) | (−∞, ∞) | 8, 9 | (9, ∞) | 9 |
| LRL (min) | (−∞, 9) | 15, 17 | (−∞, 9) | 15 |
| LR (max) | (−∞, 9) | 15 | (15, 9), cut | 15 |
| L (min) | (−∞, ∞) | 9, 15 | (−∞, 9) | 9 |
| RLL (min) | (9, ∞) | 19, 7 | (9, 7) | 7 |
| RLR (min) | (9, ∞) | 12, 3 | (9, 3) | 3 |
| RL (max) | (9, ∞) | 7, 3 | (9, ∞) | 7 |
| R (min) | (9, ∞) | 7 | (9, 7), cut | 7 |
| root (max) | (−∞, ∞) | 9, 7 | (9, ∞) | 9 |

2. At the max node LR the first child gives $15\ge\beta=9$: the parent L already has a child worth $9$ and will not take a larger one, so LRR with the leaves $5,2$ is skipped.

3. At the min node R the first child gives $7\le\alpha=9$: the root already has $9$, so RR with the leaves $11,6,10,4$ is skipped.

4. RLL and RLR also end with $\beta\le\alpha$, but at their last leaf, so nothing is left to skip.

5. The root keeps the move to L, since $7$ is not strictly larger than $9$. The value is $9$, after $10$ of the $16$ leaves. The $7$ returned by R is only an upper bound: its exact value is $6$.

6. No node has $\alpha=\beta$ here, so pruning at $\alpha\ge\beta$ and at $\alpha>\beta$ visit the same nodes.

:::
