<!-- Added 2026-12-28: our own numbers, computed by a script. -->

::: {#exm-mitm-both-ends .example name="From 1 to 20 from both ends"}

*Problem:* a move adds $3$ to a positive integer or doubles it. Find the smallest number of moves from $1$ to $20$.

*Solution:* a move backwards subtracts $3$ (if the result is positive) or halves an even number.

| moves | forwards from $1$ | backwards from $20$ |
|---|---|---|
| $0$ | $1$ | $20$ |
| $1$ | $2,4$ | $10,17$ |
| $2$ | $4,5,7,8$ | $5,7,14$ |

The levels are built in turn, one from each side. No number is on both sides before the last level backwards, and then $5$ and $7$ are. So four moves are needed, for example $1\to2\to5\to10\to20$ or $1\to4\to7\to10\to20$.

:::
