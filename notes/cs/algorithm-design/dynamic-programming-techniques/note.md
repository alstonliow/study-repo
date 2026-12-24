---
title: "Dynamic Programming Techniques"
sources: []
requires: [cs/algorithm-design/subproblem-design]
aliases: [cs/algorithm-patterns/dynamic-programming-techniques]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24: techniques get their own notes). No registered source states these; TODO: add a source if one is integrated later. The examples are our own. -->

Which subproblems does a contest problem need? The statement usually tells: every condition that links a choice to earlier choices must be visible in the state (@prp-subproblem-state-test).

| what the statement says | state | seen in |
|---|---|---|
| items or steps in a row | position | @exm-bowling |
| moves right and down on a grid | cell | below |
| a choice must fit the one before it | position, last choice | @exm-subproblem-state-two-days |
| at most $k$ times, or a limited amount | position, amount used | below, @exm-knapsack |
| at least once, or at most once | position, yes or no | below |
| two sequences | a position in each | @exm-lcs |
| items are taken from both ends, or brackets are placed | first and last item left | @exm-coin-game |
| only the values matter, not their order | value | below |

Start with the smallest state in this table that could work. If it fails, look for the two beginnings that it confuses, and add what tells them apart.

## Paths in a grid

A path from the top left cell goes only right and down and must avoid blocked cells. Every path to a cell comes from the cell above or from the cell on the left, never from both. So the number $N(r,c)$ of paths to a free cell is
$$N(r,c)=N(r-1,c)+N(r,c-1),$$
where cells outside the grid count $0$, a blocked cell counts $0$, and $N(1,1)=1$ if that cell is free.

For a $3\times3$ grid with a blocked middle the rows are $1,1,1$, then $1,0,1$, then $1,1,2$: there are $2$ paths. For a cheapest path, take the minimum in place of the sum and add the cost of the cell. Cells outside the grid and blocked cells then count $\infty$, and the first cell counts its own cost.

## An amount used so far

Conditions such as "at most $k$ times" need a counter in the state. With $k=1$ the counter is a yes or no.

::: {#exm-dp-one-deletion .example name="Largest block sum with one deletion"}

Find the largest sum of a block of consecutive items if at most one item of the block may be deleted and at least one must remain. Take $a=(4,-3,5,-6,2)$.

1. *State:* the last position $i$ of the block, and whether an item has been deleted. Let $x_0(i)$ and $x_1(i)$ be the largest sums without and with a deletion.
2. *Relation:* a block without a deletion starts at $i$ or continues. In a block with a deletion, either an earlier item was deleted, or $a_i$ is the deleted one:
$$\begin{aligned}
x_0(i)&=\max\{a_i,\ x_0(i-1)+a_i\},\\
x_1(i)&=\max\{x_1(i-1)+a_i,\ x_0(i-1)\}.
\end{aligned}$$
3. *Base:* $x_0(1)=a_1$ and $x_1(1)=-\infty$, since one item must remain.
4. *Values:*

   | $i$ | $1$ | $2$ | $3$ | $4$ | $5$ |
   |---|---|---|---|---|---|
   | $a_i$ | $4$ | $-3$ | $5$ | $-6$ | $2$ |
   | $x_0(i)$ | $4$ | $1$ | $6$ | $0$ | $2$ |
   | $x_1(i)$ | $-\infty$ | $4$ | $9$ | $6$ | $8$ |

5. The answer is the largest value in both rows, $9$, from $4+5$ with $-3$ deleted. Without a deletion the best is $6$.

:::

For at most $k$ deletions the second parameter runs from $0$ to $k$, and the time grows from $O(n)$ to $O(nk)$.

When objects with *at least one* special choice are counted, the yes-or-no parameter works too. Often it is shorter to count all objects and subtract those without a special choice.

## Values in place of positions

If the order of the items does not matter and equal items behave alike, sort them or count how often each value occurs. The subproblem is then "only values up to $v$", and all copies of $v$ are treated in one step. For example, let taking the value $v$ forbid $v-1$ and $v+1$, and let $c_v$ be the number of items of value $v$. The largest sum $f(v)$ from values up to $v$ is
$$f(v)=\max\{f(v-1),\ f(v-2)+v\,c_v\},\qquad f(0)=f(-1)=0.$$
The number of subproblems is the largest value, not the number of items.

## Does it fit?

Multiply the number of states by the number of choices per state. About $10^8$ simple steps run in a second.

| limit | program that fits |
|---|---|
| $n\le20$ | all subsets, $2^n\cdot n$ |
| $n\le500$ | $n^3$ |
| $n\le5000$ | $n^2$ |
| $n\le2\cdot10^5$ | $n\log n$, so one position and little work per state |

Check the memory as well: a table of $10^8$ `int` takes $400$ MB. If row $i$ needs only row $i-1$, keep two rows, or one row if the order of the loop allows it (@prp-knapsack-one-row).

## Traps in C++

1. *Impossible states* need a value of their own. For a minimum use a large number such as `1e18` in a `long long`, for a maximum `-1e18`, and never $0$. Adding a cost must not overflow.
2. *Counts modulo $p$* are reduced after every addition. After a subtraction add $p$ before reducing, since `%` keeps the sign.
3. *A memo* needs a mark for "not computed yet" that is not a possible answer, often `-1`.
4. *Recursion* as deep as $10^6$ calls can overflow the stack. Loops in a topological order have no such limit.
5. *Several test cases:* reset only the part of the table that the test uses.
