---
title: "Designing Subproblems"
sources: [mit6006-16, mit6006r-16, mit6006-17, mit6006r-17]
requires: [cs/algorithm-design/recursive-algorithms]
aliases: [cs/dynamic-programming/subproblem-design, cs/dynamic-programming/more-dynamic-programs, cs/algorithm-design/more-dynamic-programs]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 16 and Recitation 16, in our own wording; examples our own (checked by computation); proofs written out in steps. On 2026-11-25 the longest common subsequence, the longest increasing subsequence and the alternating coin game moved to their own notes (one problem per note, SPEC §8.6); this note is their overview. The test for a state and its example were added on 2026-12-24 in our own words. The last four rows of the table were the note More Dynamic Programs (Lecture 17 and Recitation 17) until 2026-12-27. -->

How does one find subproblems for which a relation exists? Write a solution as a sequence of choices, and ask what the later choices must know about the earlier ones. That knowledge, and nothing more, has to be a parameter of the subproblem.

## What a subproblem must remember

::: {#prp-subproblem-state-test .proposition name="Test for a state"}

Let every solution be a finite sequence of choices, and let its value be the sum of the gains of its choices. Give every beginning $p$ of a solution a *state*. Suppose that for any two beginnings $p$ and $q$ with the same state and every continuation $r$

1. $pr$ is a solution if and only if $qr$ is, and
2. the choices in $r$ gain as much after $p$ as after $q$.

Then of all beginnings with the same state only one of largest value is needed: replacing the beginning of a solution by it never makes the solution worse.

:::

::: {.proof}

Let $q$ have the largest value among the beginnings with its state, and let $pr$ be a solution whose beginning $p$ has the same state. By 1, $qr$ is a solution. By 2, its value is the value of $q$ plus the gain of $r$, which is at least the value of $p$ plus the gain of $r$, the value of $pr$.

:::

So there is one subproblem per state. A state that fails the test makes the program wrong, and the failure shows on a small input.

::: {#exm-subproblem-state-two-days .example name="A state that forgets too much"}

Each day we do activity $A$ or $B$, but never the same one on two days in a row. On day $1$ they gain $10$ and $9$, on day $2$ they gain $10$ and $1$. Find the largest total.

1. *State: the day only.* The best beginning after day $1$ is $A$ with $10$. Then day $2$ must be $B$, and the total is $11$.
2. This is wrong: $B$ and then $A$ gives $9+10=19$. The beginnings $A$ and $B$ have the same state, but the continuation $A$ is allowed only after $B$. Condition 1 fails.
3. *State: the day and the last activity.* Let $x(i,c)$ be the largest total of days $1,\dots,i$ with activity $c$ on day $i$. Then $x(1,A)=10$ and $x(1,B)=9$, and
$$x(2,A)=10+x(1,B)=19,\qquad x(2,B)=1+x(1,A)=11.$$
The answer is $\max\{19,11\}=19$.

:::

## Common subproblems

Natural choices are prefixes, suffixes or substrings of a sequence, and pairs of these for several sequences. If they fail the test, *constrain* them (the subsequence starts with this item) or *expand* them by another parameter (whose turn it is).

| problem | subproblems | technique | time |
|---|---|---|---|
| longest common subsequence (@sec-cs-algorithm-design-lcs) | pairs of suffixes $x(i,j)$ | two sequences at once | $O(\lvert A\rvert\cdot\lvert B\rvert)$ |
| longest increasing subsequence (@sec-cs-algorithm-design-lis) | suffixes starting with $A[i]$ | constraint | $O(\lvert A\rvert^2)$ |
| alternating coin game (@sec-cs-dp-intervals-trees-subsets-coin-game) | substrings $x(i,j)$, and whose turn | expansion | $\Theta(n^2)$ |
| single-source shortest paths (@exm-bellman-ford-dp) | vertices, and the number of edges | expansion | $O(\lvert V\rvert(\lvert V\rvert+\lvert E\rvert))$ |
| all-pairs shortest paths, Floyd–Warshall (@sec-cs-shortest-paths-floyd-warshall) | pairs of vertices, and the allowed intermediate vertices | expansion | $\Theta(\lvert V\rvert^3)$ |
| arithmetic parenthesization (@sec-cs-dp-intervals-trees-subsets-arithmetic-parenthesization) | substrings, and minimum or maximum | expansion | $O(n^3)$ |
| piano fingering (@sec-cs-algorithm-design-piano-fingering) | suffixes, and the finger of the first note | expansion | $O(nF^2)$ |

More parameters give the relation more to work with, but they multiply the number of subproblems. The usual trade-off is between that number and the work per subproblem. The states that contest problems use again and again are collected in @sec-cs-algorithm-design-dynamic-programming-techniques.
