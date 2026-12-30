---
title: "Invariants of Operations"
sources: []
requires: [math/discrete/proof/state-machines, cs/algorithm-patterns/prefix-sums]
status: draft
---

<!-- Added 2026-12-29 in our own words (a technique note, owner decision 2026-12-24). No registered source; TODO: add a source if one is integrated later. The examples are our own, checked by a script. -->

A problem allows an operation, any number of times, and asks what can be reached. Trying out sequences of operations leads nowhere, because there are too many. Ask first what the operation *cannot* change (@thm-invariant-principle).

| the operation | look at |
|---|---|
| moves an amount from one item to another | the sum |
| changes two items at once | the parity of a count, a sum or a difference |
| XORs the same number into two items | the XOR of all items |
| swaps two items | the items as a multiset, the cycles |
| adds to a whole block | the differences of neighbours |

## Both directions

An invariant proves only that something is impossible. For the answer "yes" one also has to show how to get there, usually by fixing the items one after another.

::: {#prp-invariants-neighbour-flips .proposition name="Turning neighbouring coins"}

Coins lie in a row, and an operation turns over two neighbouring coins. One row of heads and tails can be changed into another of the same length if and only if the numbers of heads in both have the same parity.

:::

::: {.proof}

1. *Necessary.* An operation changes the number of heads by $-2$, $0$ or $2$, so the parity never changes.

2. *Sufficient.* Go from left to right. If coin $i$ is wrong, turn coins $i$ and $i+1$. This does not touch the coins before $i$, so after step $n-1$ all coins but the last are right.

3. The parity of the heads is still the same as at the start, so it is the parity of the target. All other coins agree, so the last one is right too.

:::

The quantity need not be a sum. If an operation replaces two numbers $a,b$ by $a+b+ab$, then $(a+1)(b+1)-1$ appears. So the product of all $x+1$ never changes. From $1,2,3$ the last number is $2\cdot3\cdot4-1=23$, whatever the order.

A colouring can show the quantity too. Colour the cells of an $8\times8$ board like a chessboard and remove two opposite corners. These have the same colour, so $32$ cells of one colour and $30$ of the other are left. A domino covers one cell of each colour, so the difference $2$ stays, and the board can never be covered completely.

To find such a quantity, write down what an operation does to two items and look for an expression that is the same before and after.

## Better variables

Sometimes an operation changes many numbers, but only one or two numbers of another description. Then describe the state in that way.

::: {#prp-invariants-block-additions .proposition name="Building an array from blocks"}

Start with $n$ zeros; an operation adds $1$ to all items of a block. With $a_0=0$, the fewest operations that reach the integers $a_1,\dots,a_n\ge0$ are
$$\sum_{i=1}^n\max(0,\,a_i-a_{i-1}).$$

:::

::: {.proof}

1. Look at the differences $d_i=a_i-a_{i-1}$. Adding $1$ to the block from $l$ to $r$ raises $d_l$ by $1$, lowers $d_{r+1}$ by $1$ if $r<n$, and changes nothing else (@prp-prefix-sums-difference).

2. *At least so many.* At the start all $d_i$ are $0$. An operation raises only one of them, by $1$. So the sum of the positive $d_i$ grows by at most $1$ each time.

3. *Enough.* If the array is not zero, take the first positive item, at place $l$, and the longest block of positive items that starts there. Undo one operation on this block. Then $d_l$ was positive and falls by $1$. The difference after the block, if there is one, was negative, since the next item is $0$, and rises by $1$. So the sum falls by exactly $1$, and it is $0$ only when all items are $0$.

:::

For $2,3,1$ the sum is $2+1+0=3$.

Prefix sums, XORs of neighbours, positions instead of values, or $a_i-i$ instead of $a_i$ are other descriptions worth a try. The right one makes the operation small.

## Swaps and cycles

::: {#prp-invariants-swaps .proposition name="Fewest swaps that sort"}

Draw an arrow from each place $i$ of a permutation $p$ of $1,\dots,n$ to the place $p_i$. The arrows form $c$ cycles. Swapping the items at two places changes $c$ by exactly $1$, and the fewest swaps that sort $p$ are $n-c$.

:::

::: {.proof}

1. Swapping $p_i$ and $p_j$ exchanges the ends of two arrows. If $i$ and $j$ lie on one cycle, it is cut into two. If they lie on different cycles, these are joined to one. No other cycle changes.

2. The sorted permutation has $n$ cycles, one for each place. Each swap adds at most one cycle, so at least $n-c$ swaps are needed.

3. As long as some $p_i\ne i$, swapping the items at $i$ and $p_i$ puts the item $p_i$ in its place and cuts its cycle. So $n-c$ swaps are enough.

:::

For $2,3,1,5,4$ the cycles are $1\to2\to3\to1$ and $4\to5\to4$, so $5-2=3$ swaps are needed. Every swap also changes the *parity* of $n-c$. So with exactly $m$ swaps a permutation can be sorted only if $m\ge n-c$ and $m-(n-c)$ is even. For $n\ge2$ this is also enough: swap the same two items twice to waste two swaps.

## Run it backwards

The last operation is often easier to recognise than the first, because nothing has changed or covered its result since. So start at the end: undo the last operation, then the one before it, and go on.

::: {#exm-invariants-backwards .example name="Words built with reversals"}

Start with the empty word. Operation 1 appends an $a$. Operation 2 reverses the word and then appends a $b$. Which words can be built?

1. *Undo.* If a word ends in $a$, its last operation was 1: remove the $a$. If it ends in $b$, it was 2: remove the $b$ and reverse the rest.

2. *Numbers.* For $abba$ this gives $abb$, then $ba$, then $b$, then the empty word. So the operations were $2,1,2,1$.

3. *Answer.* Each step removes one letter, so the process always ends with the empty word. Hence every word can be built, and in exactly one way.

:::

Forwards there are $2^n$ sequences of $n$ operations to try; backwards every step is forced. A program does not reverse anything: it keeps the two ends of the word and notes which one is the end now. That takes $O(n)$ time.

If the last operation is not unique, ask whether the choice matters. If undoing one of them never spoils another, any order will do.

## Something that only falls

A quantity of nonnegative integers that every operation lowers ends the process, and it also bounds the work (@thm-strictly-decreasing-terminates). If an operation replaces $x$ by the sum of its digits, a number up to $10^9$ falls to at most $81$ the first time, then to at most $16$, then to one digit. After three times it never changes again. So even if the operation is applied to long blocks, the items that still change can be visited one by one: at most three visits each.
