<!-- Added 2026-12-30: our own game and numbers, computed by script. -->

::: {#exm-monte-carlo-tree-search-run .example name="Eight simulations of a take-away game" level="medium"}

*Problem:* From a pile of $4$ stones two players take $1$ or $2$ in turn, and whoever takes the last stone wins. Run @def-monte-carlo-tree-search for $8$ simulations with $c=1$. On a tie choose "take $1$", and try untried moves in the order $1,2$.

*Solution:*

1. A node is named by the pile it leaves: the root is $4$, and "$4\to3$" means taking $1$ from $4$. The random moves are listed, so that the run can be repeated.

2. In the score column, "4: a, b (1)" means that at the node with $4$ stones the two moves scored $a$ and $b$, and take $1$ was chosen.

| sim | selection | new node | rollout | $v$ |
|---|---|---|---|---|
| 1 | none | $4\to3$ | 1, 1, 1 | $-1$ |
| 2 | none | $4\to2$ | 2 | $-1$ |
| 3 | 4: $-0.167$, $-0.167$ (1) | $3\to2$ | 2 | $-1$ |
| 4 | 4: 0.741, 0.048 (1) | $3\to1$ | 1 | $-1$ |
| 5 | 4: 1.013, 0.177 (1) | | | |
| | 3: 0.048, 0.048 (1) | $2\to1$ | 1 | $-1$ |
| 6 | 4: 0.634, 0.269 (1) | | | |
| | 3: 0.833, 0.177 (1) | $2\to0$ | none | $+1$ |
| 7 | 4: 0.799, 0.339 (1) | | | |
| | 3: 0.399, 0.269 (1) | | | |
| | 2: 0.048, 2.048 (2) | none | none | $+1$ |
| 8 | 4: 0.903, 0.395 (1) | | | |
| | 3: 0.169, 0.339 (2) | $1\to0$ | none | $+1$ |

3. For instance in simulation 3 the root has $N=2$ and each child $N_a=1$, $W_a=-1$, so both scores are $-1+\sqrt{\ln2}\approx-0.167$. In simulation 7 selection reaches a terminal node, so nothing is added.

4. After each simulation the two root moves have these $(N,W)$:

| sim | take 1 | take 2 |
|---|---|---|
| 1 | $1,-1$ | |
| 2 | $1,-1$ | $1,-1$ |
| 3 | $2,0$ | $1,-1$ |
| 4 | $3,1$ | $1,-1$ |
| 5 | $4,0$ | $1,-1$ |
| 6 | $5,1$ | $1,-1$ |
| 7 | $6,2$ | $1,-1$ |
| 8 | $7,3$ | $1,-1$ |

5. The most visited move is take $1$ ($7$ of $8$). It leaves $3$ stones, from which the opponent loses with correct play, so it is the winning move.

6. A test for a program: with $c=1$ and $1000$ simulations it should take $n\bmod3$ stones from a pile of $n=4,5,7,8,10,11$. Our program did so in $40$ of $40$ random seeds for each.

:::
