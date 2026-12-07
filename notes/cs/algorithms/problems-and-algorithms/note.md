---
title: "Problems, Algorithms and Models of Computation"
sources: [mit6006-1, mit6006r-1]
requires: [math/discrete/sequences/big-o]
status: draft
---

<!-- Added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 1 and Recitation 1, in our own wording. Reviewed 2026-12-07: example, trace and listing moved to example.md; remarks rewritten as prose. -->

## Problems and algorithms

::: {#def-computational-problem .definition name="Computational problem"}

A *computational problem* is a binary relation between *inputs* and *outputs*: it says, for each input, which outputs are correct. Usually the relation is given by a predicate that a correct output must satisfy, not by a list. We study problems whose inputs can be arbitrarily large, with the *input size* (often written $n$) as a parameter.

:::

::: {#def-algorithm .definition name="Algorithm"}

An *algorithm* is a deterministic procedure, given by a finite description, that maps each input to a single output. An algorithm *solves* a problem if it returns a correct output for every input of the problem.

:::

Because an algorithm has a fixed size but must handle inputs of every size, it has to loop or call itself, and its correctness is proved by induction (@sec-math-discrete-proof-induction). Birthday matching, with a trace, a correctness proof and its running time, is worked in @exm-birthday-matching.

## Efficiency

We measure the running time of an algorithm by the number of fixed-time operations it performs, as a function of the input size, and compare functions with asymptotic notation (@def-big-o, @def-big-omega-big-theta-extra). An algorithm is *efficient* if its running time is bounded by a polynomial in the input size.

At about $10^9$ operations per second and $n=1000$, $\Theta(\log n)$ takes about $10$ ns, $\Theta(n)$ a microsecond and $\Theta(n^2)$ a millisecond, while an exponential algorithm, $2^{\Theta(n)}$, needs about $2^{1000}\approx10^{301}$ operations, far beyond the age of the universe. Polynomial versus exponential is the line between feasible and infeasible.

## The model of computation

To count "fixed-time operations" we must say which operations take constant time. That choice is a *model of computation*.

::: {#def-word-ram .definition name="Word-RAM"}

In the *word-RAM* model with word size $w$, memory is an array of $w$-bit *words*, each with an address. In $O(1)$ time the processor can

1. do integer arithmetic ($+,-,\times$, integer division, remainder), comparisons and bitwise operations on a constant number of words, and
2. read or write the word at a given address.

Addresses must fit in a word, so a machine that stores $n$ words needs $w\ge\log_2n$.

:::

Unless a problem says otherwise, each input number fits in a word, so that comparing or adding two of them costs $O(1)$. When numbers can be longer, their length becomes a parameter of the running time: adding two $b$-bit numbers takes $O(\lceil b/w\rceil)$ time.

## Data structures and how to solve a problem

A *data structure* stores a non-constant amount of data and supports a set of operations on it. The operations it promises form its *interface*; the data structure itself is one way to implement them (@sec-cs-data-structures-interfaces).

A problem is solved in one of two ways. Either *reduce* it to a problem you already know how to solve, using a known data structure (arrays, hash tables, balanced trees, heaps), a sorting algorithm, or a graph algorithm (breadth-first search, shortest paths); or *design* a new recursive algorithm by brute force, decrease and conquer, divide and conquer, dynamic programming, or a greedy method (@sec-cs-algorithm-design-recursive-algorithms).
