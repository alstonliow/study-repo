---
title: "Interactive Problems"
sources: []
requires: [cs/sorting/binary-search]
aliases: [cs/search-and-bits/interactive-problems]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

<!-- 2026-12-28: rewritten around how to choose the queries; methods and runs in our own words, each checked by a script. -->

An *interactive* problem hides the input: the program asks queries, reads the answers and must identify the hidden object within a query budget $q$. The question is which query to ask next, so that every possible answer brings the end closer.

```
int ask(int i, int j) {
    cout << "? " << i << " " << j << endl;  // flushes
    int r; cin >> r;
    if (r == -1) exit(0);   // the judge has given up
    return r;
}
```

The final answer is printed the way the statement says, often as `! ...`. The judge may be *adaptive*: it chooses the hidden object during the run, consistently with its earlier answers. So the budget must hold for every possible chain of answers.

## The budget

The budget is the first thing to read. About $\log_2$ of the number of candidates points to halving, about $n$ queries to learning or deleting one item per query, about $n\log_2n$ to sorting. A query with two possible answers at best halves the candidates, so $q$ of them distinguish at most $2^q$ objects.

## Halving

::: {#prp-interactive-binary .proposition name="Search with a monotone oracle"}

If a query "is the answer at most $x$?" is monotone in $x$, the hidden value in $[1,N]$ is found with $\lceil\log_2N\rceil$ queries by the usual halving.

:::

Halving does not need a monotone answer. It is enough that a part which surely contains what is wanted gives a half that surely contains it.

::: {#exm-interactive-invariant .example name="A change from 0 to 1"}

A hidden string of $0$s and $1$s has $s_1=0$ and $s_n=1$, and a query returns one $s_i$. Find a place with $s_i=0$ and $s_{i+1}=1$. Keep $l<r$ with $s_l=0$ and $s_r=1$, at first $1$ and $n$. Ask the middle $m$: if $s_m=0$, set $l\gets m$, else $r\gets m$. After $\lceil\log_2(n-1)\rceil$ queries $r=l+1$. The string may change many times; the search finds one of the changes.

:::

If the hidden object is an *order* and a query compares two items, run a comparison sort whose comparison asks the judge. Merge sort or insertion with binary search needs at most $8977$ comparisons for $n=1000$.

## Make the answer say one thing

An answer is often a number, a position or a count, not yes or no. Choose the query so that everything in the answer is known except one piece.

*Compare with an answer you have.* Ask about a range, then about the same range with some elements removed. If the two answers differ, a removed element mattered; if not, none did. This turns any answer into a yes or no, and halving applies.

*One bit at a time.* A hidden permutation $p$ of $0,\dots,n-1$: a query is a string $b_0\dots b_{n-1}$ of bits, and the answer is $b_{p_1},\dots,b_{p_n}$. Let $b_i$ be bit $k$ of $i$. Then the answer at place $j$ is bit $k$ of $p_j$, and $\lceil\log_2n\rceil$ queries give all of $p$.

*Offsets.* A hidden $x<2^{30}$, and a query $(a,b)$ returns $\gcd(x+a,x+b)$. Learn the bits from the lowest. With $r=x\bmod2^i$ known, take $a=2^i-r$ and $b=a+2^{i+1}$. Then $x+a$ is a multiple of $2^i$, and the gcd is $2^{i+1}$ if bit $i$ of $x$ is $1$ and $2^i$ if it is $0$. So $30$ queries suffice (@exm-interactive-offsets).

*Split the bits.* A hidden $x<2^{14}$: a query sends $100$ numbers, and the judge picks one of them, $a$, and returns $a\oplus x$. Send numbers that are $0$ in the half of the bits to be read. The numbers $1,\dots,100$ have their high $7$ bits zero, so the answer shows the high bits of $x$. The numbers $128,256,\dots,100\cdot128$ show the low bits (@exm-interactive-split-bits).

## Delete candidates

Look for a query whose *every* answer rules something out. Then the number of queries is the number of candidates, however the judge answers.

::: {#exm-interactive-star .example name="The star"}

Among $n$ people a *star* knows nobody else and is known by all others. The query $(i,j)$ says whether $i$ knows $j$; find the star, or say that there is none. If $i$ knows $j$, then $i$ is not the star; if not, $j$ is not. So each query deletes a person, and after $n-1$ queries one candidate is left. Checking this person takes at most $2(n-1)$ more. A run is @exm-interactive-star-run.

:::

In a tree or a grid one answer can delete a whole branch or half of the cells. Ask what the answer says about every candidate, not only about the ones in the query.

## Two kinds of queries

If one kind of query has a much smaller budget, spend it only on information that the other kind cannot give, and answer everything else with the cheap kind.

If a query may be asked about any union of parts, the one part that matters among $k$ is found the same way: ask about half of the parts that are left.

## Changing one position at a time

::: {#exm-interactive-bits .example name="Learning a hidden bit string"}

If a query counts the positions where a chosen $n$-bit string agrees with the hidden one, ask $0\dots0$ and then flip one position at a time: whether the count rises or falls gives that bit, with $n+1$ queries in all.

:::

## Ask at random places

Sometimes no fixed query is sure to help, but many queries would. If $g$ of the $N$ places are useful, then $k$ independent random places all miss them with probability
$$\Bigl(1-\frac gN\Bigr)^k\le e^{-kg/N}.$$

For example, a hidden string of $n$ bits has at least $n/4$ ones, and a place with a $1$ is wanted. In a fixed order the first $\frac34n$ places may all hold $0$. But $50$ random places all miss with probability at most $(\frac34)^{50}<10^{-6}$, however large $n$ is. So a fixed budget that is larger than $\log_2n$ and far smaller than $n$ may point to random places.

This needs an object that is fixed before the first query; an adaptive judge could answer $0$ at the first $\frac34n$ places asked. Take the random numbers from `mt19937`, seeded with the clock, so that no test can be prepared against them.

Test with a local judge that holds the hidden object, counts the queries and rejects any beyond the limit.
