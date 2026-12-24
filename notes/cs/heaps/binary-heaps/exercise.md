::: {.problem #prob-mit6006s20-4-q2 origin="external" source="mit6006s20-4-q2"}
**Heap Practice**

For each array below, draw it as a complete binary tree and state whether the tree is a max-heap, a min-heap, or neither. If the tree is neither, turn the tree into a min-heap by repeatedly swapping items that are adjacent in the tree. Communicate your swaps by drawing a sequence of trees, marking on each tree the pair that was swapped.

(a) `[4, 12, 8, 21, 14, 9, 17]`

(b) `[701, 253, 24, 229, 17, 22]`

(c) `[2, 9, 13, 8, 0, 2]`

(d) `[1, 3, 6, 5, 4, 9, 7]`

(Footnote: Recall from Lecture 8 that a binary tree is complete if it has exactly $2^i$ nodes of depth $i$ for all $i$ except possibly the largest, and at the largest depth, all nodes are as far left as possible.)
:::

::: {.problem #prob-mit6006s20-4-q3 origin="external" source="mit6006s20-4-q3"}
**Gardening Contest**

Gardening company Wonder-Grow sponsors a nation-wide gardening contest each year where they rate gardens around the country with a positive integer score. A garden is designated by a garden pair $(s_i,r_i)$, where $s_i$ is the garden's assigned score and $r_i$ is the garden's unique positive integer registration number.

(a) To support inclusion and reduce competition, Wonder-Grow wants to award identical trophies to the top $k$ gardens. Given an unsorted array $A$ of garden pairs and a positive integer $k\le|A|$, describe an $O(|A|+k\log|A|)$-time algorithm to return the registration numbers of $k$ gardens in $A$ with highest scores, breaking ties arbitrarily.

(b) Wonder-Grow decides to be more objective and award a trophy to every garden receiving a score strictly greater than a reference score $x$. Given a max-heap $A$ of garden pairs, describe an $O(n_x)$-time algorithm to return the registration numbers of all gardens with score larger than $x$, where $n_x$ is the number of gardens returned.

(Footnote: In this class, when an integer or string appears in an input, without listing an explicit bound on its size, you should assume that it is provided inside a constant number of machine words in the input.)
:::

::: {.problem #prob-mit6006s20-4-q4 origin="external" source="mit6006s20-4-q4"}
**Solar Supply**

Entrepreneur Bonty Murns owns a set $S$ of $n$ solar farms in the town of Fallmeadow. Each solar farm $(s_i,c_i)\in S$ is designated by a unique positive integer address $s_i$ and a farm capacity $c_i$: a positive integer corresponding to the maximum energy production rate the farm can support. Many buildings in Fallmeadow want power. A building $(b_j,d_j)$ is designated by a unique name string $b_j$ and a demand $d_j$: a positive integer corresponding to the building's energy consumption rate.

To receive power, a building in Fallmeadow must be connected to a single solar farm under the restriction that, for any solar farm $s_i$, the sum of demand from all the buildings connected to $s_i$ may not exceed the farm's capacity $c_i$. Describe a database supporting the following operations, and for each operation, specify whether your running time is worst-case, expected, and/or amortized.

| operation | specification |
|---|---|
| `initialize(S)` | Initialize database with a list $S=((s_0,c_0),\dots,(s_{n-1},c_{n-1}))$ corresponding to $n$ solar farms in $O(n)$ time. |
| `power_on(b_j, d_j)` | Connect a building with name $b_j$ and demand $d_j$ to any solar farm having available capacity at least $d_j$ in $O(\log n)$ time (or return that no such solar farm exists). |
| `power_off(b_j)` | Remove power from the building with name $b_j$ in $O(\log n)$ time. |
| `customers(s_i)` | Return the names of all buildings supplied by the farm at address $s_i$ in $O(k)$ time, where $k$ is the number of building names returned. |
:::

::: {.problem #prob-mit6006r-8-q4 origin="external" source="mit6006r-8-q4"}
**Proximate Sorting**: An array of distinct integers is $k$-proximate if every integer of the array is at most $k$ places away from its place in the array after being sorted, i.e., if the $i$th integer of the unsorted input array is the $j$th largest integer contained in the array, then $|i-j|\le k$. In this problem, we will show how to sort a $k$-proximate array faster than $\Theta(n\log n)$.

(a) Prove that insertion sort (as presented in this class, without any changes) will sort a $k$-proximate array in $O(nk)$ time.

(b) $\Theta(nk)$ is asymptotically faster than $\Theta(n^2)$ when $k=o(n)$, but is not asymptotically faster than $\Theta(n\log n)$ when $k=\omega(\log n)$. Describe an algorithm to sort a $k$-proximate array in $O(n\log k)$ time, which can be faster (but no slower) than $\Theta(n\log n)$.
:::

::: {.problem #prob-clrs3e-6-q2 origin="external" source="clrs3e-6-q2"}
**Analysis of $d$-ary heaps**

A *$d$-ary heap* is like a binary heap, but (with one possible exception) non-leaf nodes have $d$ children instead of $2$ children.

**a.** How would you represent a $d$-ary heap in an array?

**b.** What is the height of a $d$-ary heap of $n$ elements in terms of $n$ and $d$?

**c.** Give an efficient implementation of EXTRACT-MAX in a $d$-ary max-heap. Analyze its running time in terms of $d$ and $n$.

**d.** Give an efficient implementation of INSERT in a $d$-ary max-heap. Analyze its running time in terms of $d$ and $n$.

**e.** Give an efficient implementation of INCREASE-KEY$(A,i,k)$, which flags an error if $k<A[i]$, but otherwise sets $A[i]=k$ and then updates the $d$-ary max-heap structure appropriately. Analyze its running time in terms of $d$ and $n$.
:::

::: {.problem #prob-clrs3e-6-q3 origin="external" source="clrs3e-6-q3"}
**Young tableaus**

An $m\times n$ *Young tableau* is an $m\times n$ matrix such that the entries of each row are in sorted order from left to right and the entries of each column are in sorted order from top to bottom. Some of the entries of a Young tableau may be $\infty$, which we treat as nonexistent elements. Thus, a Young tableau can be used to hold $r\le mn$ finite numbers.

**a.** Draw a $4\times4$ Young tableau containing the elements $\{9,16,3,2,4,8,5,14,12\}$.

**b.** Argue that an $m\times n$ Young tableau $Y$ is empty if $Y[1,1]=\infty$. Argue that $Y$ is full (contains $mn$ elements) if $Y[m,n]<\infty$.

**c.** Give an algorithm to implement EXTRACT-MIN on a nonempty $m\times n$ Young tableau that runs in $O(m+n)$ time. Your algorithm should use a recursive subroutine that solves an $m\times n$ problem by recursively solving either an $(m-1)\times n$ or an $m\times(n-1)$ subproblem. (*Hint:* Think about MAX-HEAPIFY.) Define $T(p)$, where $p=m+n$, to be the maximum running time of EXTRACT-MIN on any $m\times n$ Young tableau. Give and solve a recurrence for $T(p)$ that yields the $O(m+n)$ time bound.

**d.** Show how to insert a new element into a nonfull $m\times n$ Young tableau in $O(m+n)$ time.

**e.** Using no other sorting method as a subroutine, show how to use an $n\times n$ Young tableau to sort $n^2$ numbers in $O(n^3)$ time.

**f.** Give an $O(m+n)$-time algorithm to determine whether a given number is stored in a given $m\times n$ Young tableau.
:::
