---
title: "Hashing Techniques"
sources: []
requires: [cs/data-structures/hashing]
status: draft
---

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24: techniques get their own notes). No registered source states these; TODO: add a source if one is integrated later. The examples are our own. -->

A loop over all pairs $i<j$ often asks one question again and again: is there an earlier item with a certain property? If the property can be written as a *key*, a hash table (@def-hash-table) answers in $O(1)$ expected time, and the inner loop disappears.

The work lies in choosing the key.

| what the statement asks | key to store |
|---|---|
| two items with a given sum | the value itself |
| a condition that links $a_i,i$ with $a_j,j$ | everything that depends on $i$ alone |
| four items with a given sum | the sums of pairs |
| objects that are "the same" up to some change | a standard form of the object |
| does $x$ come before $y$? | first and last position of each value |

All times below are expected times, with $n$ the number of items.

## Look for the missing partner

To find $i<j$ with $a_i+a_j=t$, go through $j=1,2,\dots$ and ask whether $t-a_j$ has been stored. Only then store $a_j$ with its position. Asking first and storing second makes sure that an item is not paired with itself.

For $a=(5,1,7,3)$ and $t=8$: nothing is stored when $5$ arrives, and $7$ is missing for $1$. When $7$ arrives, $1$ is in the table, so the pair is $(2,3)$. This takes $O(n)$ time and needs no sorting.

## Separate the two indices

If a condition links two items and their positions, move everything about $i$ to one side and everything about $j$ to the other. For example,
$$a_j-a_i=j-i\iff a_j-j=a_i-i.$$
So the pairs that satisfy it are the pairs with equal keys $a_i-i$. Go through $j$, add the number of earlier items with the same key to the answer, then count item $j$ under its key.

For $a=(3,5,5,6,7)$ and $i=1,\dots,5$ the keys are $2,3,2,2,2$. The four equal keys give $0+1+2+3=6$ pairs. In general the number of pairs can reach $n(n-1)/2$, so it needs `long long`.

Counting subarrays with a given sum is the same step, with prefix sums as keys (@prp-prefix-sums-count).

## Store sums of pairs

::: {#prp-hashing-techniques-four-sum .proposition name="Four items with a given sum"}

Four different positions with $a_i+a_j+a_k+a_l=t$ can be found, or shown not to exist, in $O(n^2)$ time.

:::

```{=latex}
\begin{algorithm}
\caption{Four items with sum $t$}
\begin{algorithmic}
\INPUT Array $a[1..n]$, target $t$
\OUTPUT Four different positions whose items have sum $t$, or "none"
\STATE $H\gets$ empty hash table from sums to pairs of positions
\FOR{$k=1$ to $n$}
    \FOR{$l=k+1$ to $n$}
        \IF{$H$ contains $t-a[k]-a[l]$, with the pair $(i,j)$}
            \RETURN $(i,j,k,l)$
        \ENDIF
    \ENDFOR
    \FOR{$i=1$ to $k-1$}
        \STATE store the pair $(i,k)$ in $H$ under $a[i]+a[k]$
    \ENDFOR
\ENDFOR
\RETURN "none"
\end{algorithmic}
\end{algorithm}
```

::: {.proof}

1. When the round $k$ starts, $H$ holds the sums of exactly the pairs $i<j$ with $j<k$. So a reported solution has $i<j<k<l$, and its positions are different.

2. If a solution exists, name its positions $i<j<k<l$. In round $k$, at the latest, the table holds a pair with sum $a_i+a_j=t-a_k-a_l$, and the test succeeds at $l$.

3. Both inner loops make at most $n$ steps of $O(1)$ expected time in each of the $n$ rounds.

:::

## Give equal objects equal keys

Two words are anagrams if one is a rearrangement of the other. Sorting the letters gives both the same key: *listen* and *silent* become *eilnst*. In general, choose a *standard form* such that two objects count as the same exactly when their forms are equal, and use the form as the key.

For words of length $m$, sorting costs $O(m\log m)$ per word. The list of the $26$ letter counts works too, in $O(m)$ time.

## Store positions, or only the first and the last

To answer many questions "is there an $x$ somewhere before a $y$?", it is enough to store the first position of every value and the last one. The answer is yes exactly when the first position of $x$ is smaller than the last position of $y$.

## Start only at the beginning of a run

What is the longest run of consecutive integers $x,x+1,x+2,\dots$ that all occur in an array, in any order? Put all values into a hash set. Counting upwards from every value can take $\Theta(n^2)$ time. So count only from values $x$ for which $x-1$ is not in the set: these are the starts of the runs. Each value is then visited in one run only, and the total time is $O(n)$.

For $8,3,1,9,2,20$ the starts are $1$, $8$ and $20$, with runs of length $3$, $2$ and $1$.

## In C++

`std::unordered_map` and `std::unordered_set` are hash tables; `std::map` and `std::set` are search trees, with $O(\log n)$ time per operation in the worst case and with the keys in order.

- *Chosen inputs can make the hash table slow.* The common implementations use an integer as its own hash value, taken modulo the number of slots. If all keys are multiples of that number, they collide. In one measurement, inserting $60\,000$ such keys took $0.8$ seconds instead of $0.002$. On Codeforces other participants may submit such inputs. Use `std::map`, or mix each key with a random number chosen when the program starts, so that the hash function is not known in advance. This is the idea of a random hash function in @thm-chain-length.
- *Reading creates entries.* `m[x]` inserts $x$ with the value $0$ if it is absent. To ask only whether $x$ is there, use `m.count(x)` or `m.find(x)`.
- *Pairs and vectors* have no hash function in the standard library. They can be keys of `std::map` directly.
