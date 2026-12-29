---
title: "Faster Transitions"
sources: []
requires: [cs/algorithm-design/subproblem-design, cs/range-queries/fenwick-trees, cs/data-structures/stacks-and-queues, cs/algorithm-patterns/two-pointers]
status: draft
---

<!-- Added 2026-12-28 in our own words (a technique note, owner decision 2026-12-24). No registered source; TODO: add a source if one is integrated later. The examples are our own, checked against the full scan. -->

A relation such as $f(i)=a_i+\max_j g(j)$, with $g(j)=f(j)$ or another value fixed once $j$ is handled, costs $O(n^2)$ if every $j$ is tried. Ask three things about the transition: *which* $j$ are allowed, *how* the allowed set changes when $i$ grows, and whether the cost splits into a part from $j$ and a part from $i$. The answers choose a structure that holds the values $g(j)$.

| what the statement gives | structure |
|---|---|
| earlier items with a smaller value | Fenwick tree over the values |
| the last $K$ positions | monotone queue |
| a sum or count between $j$ and $i$ is limited | two pointers and a monotone queue |
| places within distance $w$ in the previous row | monotone queue, one pass per row |
| ranges whose ends move both ways | segment tree |
| a product $c_j\cdot s_i$ in the cost | lines: convex hull trick |

## Smaller values: a Fenwick tree

Items have values $v_i$ and weights $w_i$. The heaviest increasing subsequence that ends at item $i$ is
$$f(i)=w_i+\max\bigl(0,\ \max\{f(j):j<i,\ v_j<v_i\}\bigr).$$
Handle the items in order, so that $j<i$ holds for everything stored. What is left is a maximum over the values below $v_i$: a prefix maximum. In a Fenwick tree over the compressed values (@def-fenwick-tree), let each update and each query take the maximum instead of the sum. This is right because a stored value only grows. It takes $O(n\log n)$ time.

With sums in place of maxima the same tree *counts*, for example increasing subsequences. A maximum over values between two bounds needs a segment tree (@sec-cs-range-queries-segment-trees).

For $v=(3,1,4,2,5)$ and $w=(4,2,3,6,1)$ the values are $f=(4,2,7,8,9)$ (@exm-faster-transitions-values).

## A window that only moves forward: a monotone queue

Let the allowed $j$ be those with $L(i)\le j\le R(i)$, where neither end ever decreases. If a later index $j'$ has $g(j')\ge g(j)$, then $j$ is never needed again: $j'$ stays in the window at least as long. The queue keeps only the other indices, so their values decrease from front to back.

```{=latex}
\begin{algorithm}
\caption{Maximum over a moving window}
\begin{algorithmic}
\INPUT Ends $L(i)$, $R(i)$ for $i=1,\dots,m$, never decreasing
\STATE $j\gets$ smallest index; $q\gets$ empty deque
\FOR{$i=1$ \TO $m$}
    \WHILE{$j\le R(i)$}
        \IF{$j$ can be used, that is, $g(j)$ is finite}
            \WHILE{$q$ not empty and $g(\text{back of }q)\le g(j)$}
                \STATE pop the back
            \ENDWHILE
            \STATE push $j$ at the back
        \ENDIF
        \STATE $j\gets j+1$
    \ENDWHILE
    \WHILE{$q$ not empty and front of $q<L(i)$}
        \STATE pop the front
    \ENDWHILE
    \IF{$q$ not empty}
        \STATE the maximum for $i$ is $g(\text{front of }q)$
    \ELSE
        \STATE no $j$ is allowed for $i$
    \ENDIF
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

::: {#prp-monotone-queue-window .proposition name="Monotone queue"}

The algorithm finds every window maximum, in time linear in $m$ plus the number of indices. In a dynamic program with $g=f$ it needs $R(i)<i$, and $f(i)$ is computed inside step $i$. For a minimum, pop the back while $g(\text{back})\ge g(j)$.

:::

::: {.proof}

1. An index popped from the back has a later index with at least its value, which is in every later window that contains it. An index popped from the front is left of all later windows.

2. So $q$ holds, in increasing order, the indices of the window that no later index up to $R(i)$ matches or beats. Their values strictly decrease, and the front has the maximum.

3. Each index is pushed once and popped at most once.

:::

## Where the window comes from

**The last $K$ positions.** $L(i)=\max(0,i-K)$ and $R(i)=i-1$. With $f(0)=0$, $f(i)=a_i+\max f$ over the window, $K=2$ and $a=(2,-1,-4,3,-2,-5,4)$, the values are $2,1,-2,4,2,-1,6$. If the state also counts something, as in "the best value when $i$ is the $k$-th position chosen", the values for $k$ are computed from those for $k-1$: one pass per $k$ and two rows of memory.

**A limit that only gets stricter.** Cut a sequence $a\ge0$ into blocks with sum at most $S$, where a cut after place $i$ costs $c_i$. Then $f(i)=c_i+\min f(j)$ over the $j<i$ with $a_{j+1}+\dots+a_i\le S$. When $i$ grows these sums only grow, so the left end $L(i)$ only moves right: two pointers find it (@sec-cs-algorithm-patterns-two-pointers), and the queue takes the minimum. For $S=6$, $a=(2,3,1,4,2,2)$ and $c=(5,1,4,6,2,3)$ the left ends are $0,0,0,2,3,4$ and $f=(5,1,4,7,6,9)$.

**Both sides in the previous row.** $\mathrm{new}(x)=\mathrm{gain}(x)+\max\,\mathrm{old}(y)$ over $\lvert y-x\rvert\le w$ on places $1,\dots,n$, with any numbers $\mathrm{gain}(x)$. Now $L(x)=\max(1,x-w)$ and $R(x)=\min(n,x+w)$, neither of which decreases, and each row costs $O(n)$.

@exm-faster-transitions-windows follows the queue in all three cases. If the ends of a window move in both directions, the argument fails: use a segment tree for the range maximum.

## A product of $j$ and $i$: lines

In $f(i)=\min_{j<i}\bigl(f(j)+c_j\cdot s_i\bigr)$ no part of the cost belongs to $j$ alone. But for a fixed $j$ it is a *line* with slope $c_j$ and height $f(j)$, read at $s_i$. So $f(i)$ is the lowest line at $s_i$: the convex hull trick (@sec-cs-dp-intervals-trees-subsets-convex-hull-trick). For example, let $f(0)=0$, $c_0=5$, $s=(2,4,7)$ and $c_1,c_2,c_3=3,1,0$. Then $f(1)=10$, $f(2)=\min(20,22)=20$ and $f(3)=\min(35,31,27)=27$.
