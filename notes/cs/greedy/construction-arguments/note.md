---
title: "Construction Arguments"
sources: []
requires: [cs/greedy/construction-techniques, cs/graph-algorithms/depth-first-search]
status: draft
---

<!-- Added 2026-12-28 in our own words (a technique note, owner decision 2026-12-24). No registered source; TODO: add a source if one is integrated later. The examples are our own, checked by a script. -->

Patterns found by brute force (@sec-cs-greedy-construction-techniques) stop helping when the input is arbitrary, for example any array or any graph. Then the construction comes out of an argument: why must an object exist at all? Five arguments cover most cases.

| what the statement gives | argument |
|---|---|
| each condition ties one element to the next | one free choice, the rest follows |
| conditions only between neighbours in a grid or tree | two classes, one rule for each |
| "as few as possible" | a bound first, then an object that meets it |
| "find an $A$ or a $B$" | run a search; if it finds no $A$, read off a $B$ |
| a limited number of operations | bring the input into an easy form, the cheaper of two ways |

## One free choice

If every condition ties an element to the one before it, the whole object follows from its first element. So count what is free, usually one number, and find it from a condition on all elements together.

::: {#exm-construction-differences .example name="A permutation from its differences"}

Find a permutation $p$ of $1,\dots,n$ with given differences $q_i=p_{i+1}-p_i$. Let $s_1=0$ and $s_{i+1}=s_i+q_i$. Then $p_i=p_1+s_i$, and the smallest value must be $1$, so $p_1=1-\min_is_i$. Nothing is left to choose: compute $p$ and check that it is a permutation. For $q=(-2,1,2)$ we get $s=(0,-2,-1,1)$, $p_1=3$ and $p=(3,1,2,4)$.

:::

## Two classes

Colour a grid like a chessboard, or a tree by the parity of the depth. Neighbours have different colours. If each colour gets its own kind of value, all conditions between neighbours hold at once, and every element is decided alone.

::: {#exm-construction-two-classes .example name="One forbidden value per cell"}

Fill a grid with numbers from $1$ to $4$ such that neighbours differ, where each cell forbids one number. Black cells use only $1$ and $2$, white cells only $3$ and $4$. Each cell has two numbers to choose from and forbids at most one of them, so one is left, and a black number never equals a white one.

:::

## A bound, then an object that meets it

For a smallest number of colours, moves or groups, look for a small part of the input that already forces a number, and then try to reach exactly this number everywhere.

::: {#exm-construction-bound .example name="Close numbers get different colours"}

Colour $1,\dots,n$ with $n\ge3$ such that numbers at distance $1$ or $2$ get different colours, with as few colours as possible. The numbers $1,2,3$ are at distance $1$ or $2$ from each other, so three colours are needed. Colouring $i$ by $i\bmod3$ uses three, and equal colours are at distance at least $3$.

:::

Small cases ($n=1,2$ here) may need fewer: handle them apart.

## Either one or the other

When the statement asks for an $A$ *or* a $B$, some algorithm that looks for an $A$ leaves a structure behind when it fails, and that structure holds a $B$. In graphs this is often a depth-first search, because every edge joins a vertex to one of its ancestors.

::: {#prp-path-or-independent-set .proposition name="A long path or many separate vertices"}

Every connected graph with $n$ vertices has a simple path with at least $\sqrt n$ vertices or a set of at least $\sqrt n$ vertices no two of which are adjacent. One of them is found in $O(|V|+|E|)$ time.

:::

::: {.proof}

1. Take a DFS tree and let $D$ be the largest number of vertices on a path from the root down to a vertex. If $D\ge\sqrt n$, that path is the first object.

2. Otherwise the $n$ vertices lie on $D<\sqrt n$ levels, so some level has more than $\sqrt n$ of them.

3. An undirected DFS has only tree edges and back edges (@def-dfs-edge-kinds), so adjacent vertices are ancestor and descendant and lie on different levels. Hence no two vertices of one level are adjacent.

:::

## An easy form first

With a limited number of operations, split the work into two steps: bring the input into a form for which a fixed list of operations always works, then apply that list. Count both steps against the limit.

Often there are two such forms, and what is expensive for one is cheap for the other. If the two costs add up to at most $C$, the cheaper one costs at most $\lfloor C/2\rfloor$. For example, $n$ coins can be made equal, one coin turned per operation, by turning all heads or all tails. These are $n$ turns together, so $\lfloor n/2\rfloor$ always suffice. For $n$ alternating coins it cannot be done with fewer.

Whatever the argument was, check the object with a small validator on random inputs, and the bound by brute force on the smallest sizes.
