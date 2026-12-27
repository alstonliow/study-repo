---
title: "Dynamic Programming on Intervals"
sources: [mit6046-10, mit6046-1, mit6046r-1, mit6046r-5]
requires: [cs/algorithm-design/subproblem-design]
aliases: [cs/dynamic-programming/interval-subproblems, cs/algorithm-design/interval-subproblems]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lectures 1 and 10 and Recitations 1 and 5, in our own wording; examples our own (checked by computation); proofs written out in steps. The alternating coin game of Lecture 10 is @exm-coin-game. On 2026-11-25 weighted interval scheduling, the longest palindromic subsequence, optimal binary search trees and stacking blocks (in @sec-cs-algorithm-design-lis) moved to their own notes (one problem per note, SPEC §8.6); this note is their overview. -->

Items stand in a row, and in each step neighbouring items are merged, cut or removed. Which order of the steps is cheapest? There are far too many orders to try, but only $O(n^2)$ contiguous pieces of the row, and one subproblem for each piece is often enough.

## Guess the last step

::: {#exm-interval-merging-piles .example name="Merging piles"}

Piles of sizes $a_1,\dots,a_n$ stand in a row. A step merges two neighbouring piles into one and costs the size of the new pile. What is the least total cost until one pile is left? Take the sizes $4,2,3,4$.

1. *Subproblems:* $F(i,j)$ is the least cost of merging the piles $i,\dots,j$ into one, for $1\le i\le j\le n$.
2. *Relation:* guess the *last* step. It joins the pile made from $i,\dots,k$ with the one made from $k+1,\dots,j$, and costs $s(i,j)=a_i+\dots+a_j$:
   $$F(i,j)=s(i,j)+\min_{i\le k<j}\bigl\{F(i,k)+F(k+1,j)\bigr\}\qquad(i<j).$$
3. *Order:* by increasing length $j-i$, since both parts are shorter.
4. *Base:* $F(i,i)=0$.
5. *Original:* $F(1,n)$. Storing the best $k$ for every piece recovers the steps.
6. *Time:* $O(n^2)$ pieces with at most $n$ choices each, so $O(n^3)$. The sums $s(i,j)$ come from prefix sums (@sec-cs-algorithm-patterns-prefix-sums).

The table for $4,2,3,4$:

| length | pieces | $F$ |
|---|---|---|
| $2$ | $4,2$ and $2,3$ and $3,4$ | $6$, $5$, $7$ |
| $3$ | $4,2,3$ | $9+\min\{0+5,\ 6+0\}=14$ |
| $3$ | $2,3,4$ | $9+\min\{0+7,\ 5+0\}=14$ |
| $4$ | $4,2,3,4$ | $13+\min\{0+14,\ 6+7,\ 14+0\}=26$ |

The best plan merges $4,2$ and $3,4$ first. Always merging the cheapest pair starts with $2,3$ and costs $5+9+13=27$.

:::

```{=latex}
\begin{algorithm}
\caption{Merging piles}
\begin{algorithmic}
\INPUT Sizes $a_1,\dots,a_n$
\OUTPUT The least cost of merging them into one pile
\STATE $F(i,i)\gets0$ for every $i$
\FOR{$\ell=2$ to $n$}
    \FOR{$i=1$ to $n-\ell+1$}
        \STATE $j\gets i+\ell-1$; $F(i,j)\gets\infty$
        \FOR{$k=i$ to $j-1$}
            \STATE $F(i,j)\gets\min\{F(i,j),\ F(i,k)+F(k+1,j)+s(i,j)\}$
        \ENDFOR
    \ENDFOR
\ENDFOR
\RETURN $F(1,n)$
\end{algorithmic}
\end{algorithm}
```

::: {#prp-interval-split .proposition name="Why the relation is right"}

$F(i,j)$ as computed by the relation is the least cost of merging the piles $i,\dots,j$.

:::

::: {.proof}

By induction on $j-i$. For $i=j$ nothing has to be done.

1. *Every plan is counted.* Let $i<j$. The last step of any plan joins two piles, made from $i,\dots,k$ and $k+1,\dots,j$ for some $k$. Every earlier step works inside one of the two parts. So the plan costs $s(i,j)$ plus the costs of a plan for each part, which by induction is at least $s(i,j)+F(i,k)+F(k+1,j)$.

2. *Every value is reached.* For the best $k$, carry out a best plan for each part, one after the other, and then join.

:::

The first step would be a bad guess: after merging two piles in the middle, the row contains a new pile. It is a different row, not one of the pieces $i,\dots,j$, so it would need a new subproblem. After guessing the last step the two sides never meet before it, so they are *independent*. This is what to look for in every problem of this kind.

## Other relations

*Only the ends.* If items can be taken or added only at the two ends of a piece, $F(i,j)$ depends on $F(i+1,j)$, $F(i,j-1)$ and perhaps $F(i+1,j-1)$, and the whole table takes $O(n^2)$ time. Sorting sometimes creates such a row. Say $n$ numbers are chosen one after another, and each step costs the largest minus the smallest number chosen so far. After sorting, it is best if the chosen numbers always form a piece $a_i\le\dots\le a_j$. The one chosen last is then an end of the piece:
$$F(i,j)=a_j-a_i+\min\{F(i+1,j),F(i,j-1)\},\qquad F(i,i)=0.$$

*The item handled last.* Suppose removing item $k$ brings a gain $c(x,k,y)$, where $x$ and $y$ are its neighbours at that moment, and the total gain should be as large as possible. Put a fixed item $0$ before the row and an item $n+1$ after it. Guess the item $k$ of the piece that is removed *last*. All other items of the piece are gone by then, so its neighbours are the items $i-1$ and $j+1$ just outside the piece:
$$F(i,j)=\max_{i\le k\le j}\bigl\{F(i,k-1)+F(k+1,j)+c(i-1,k,j+1)\bigr\},$$
with value $0$ for an empty piece. The item removed *first* does not split the piece, because its two neighbours meet afterwards.

*Pieces with a common border.* In a polygon with corners $1,\dots,n$, a diagonal from $i$ to $j$ cuts off the piece with corners $i,\dots,j$, and two neighbouring pieces share a corner. If the polygon is cut into triangles and the triangle $i,k,j$ costs $w(i,k,j)$, guess the third corner $k$ of the triangle at the side from $i$ to $j$:
$$F(i,j)=\min_{i<k<j}\bigl\{F(i,k)+F(k,j)+w(i,k,j)\bigr\},\qquad F(i,i+1)=0.$$

*Ends that match.* Say a step removes a contiguous palindrome, and as few steps as possible should remove everything. If $a_i=a_j$, the two ends can leave together with the last palindrome of the inside. So $F(i,j)$ is the smaller of the best split $F(i,k)+F(k+1,j)$ and, if $a_i=a_j$, $F(i+1,j-1)$. Two equal neighbours have an empty inside and need one step: $F(i,i+1)=1$, not $0$. Such small cases are easy to get wrong, so check them by hand.

*A piece may be impossible.* Say two equal neighbours $x$ may be merged into one $x+1$. The sum of $2^x$ over a piece never changes, so a piece can become at most *one* single number. Let $F(i,j)$ be this number, or a mark for "impossible". It is $x+1$ if $F(i,k)=F(k+1,j)=x$ for some $k$. The largest number that can be made is the best entry of the *whole* table, not $F(1,n)$.

For $n=500$ the $O(n^3)$ relation takes about $n^3/6\approx2\cdot10^7$ steps, which is fast. For $n=5000$ only relations with $O(1)$ work per piece fit, and the table already has $2.5\cdot10^7$ entries.

## The problems

| problem | subproblems | guess | time |
|---|---|---|---|
| alternating coin game (@sec-cs-dp-intervals-trees-subsets-coin-game) | substrings | the coin taken | $\Theta(n^2)$ |
| arithmetic parenthesization (@sec-cs-dp-intervals-trees-subsets-arithmetic-parenthesization) | substrings, min or max | the last operation | $O(n^3)$ |
| longest palindromic subsequence (@sec-cs-dp-intervals-trees-subsets-longest-palindromic-subsequence) | substrings | whether the two ends match | $O(n^2)$ |
| optimal binary search tree (@sec-cs-dp-intervals-trees-subsets-optimal-bst) | intervals of keys | the root | $O(n^3)$ |

Weighted interval scheduling (@sec-cs-algorithm-design-weighted-interval-scheduling) and stacking blocks (@exm-stacking-blocks) were taught alongside these, but use suffix subproblems.
