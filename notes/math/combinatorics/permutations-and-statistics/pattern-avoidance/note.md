---
title: "Pattern Avoidance and Sortable Permutations"
sources: [mit18212-3]
requires: [math/combinatorics/permutations-and-statistics/permutations, math/combinatorics/foundations/catalan-numbers]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 3, in our own wording; proofs written out in steps. -->

::: {#def-pattern-containment .definition name="Pattern containment and avoidance"}

Let $w\in S_n$ and $\pi\in S_k$ with $k\le n$. The permutation $w$ *contains* the pattern $\pi$ if there are indices $i_1<\dots<i_k$ such that $w_{i_1},\dots,w_{i_k}$ are in the same relative order as $\pi_1,\dots,\pi_k$. Otherwise $w$ *avoids* $\pi$ ($\pi$-avoiding).

:::

::: {#exm-pattern-containment .example name="Containing 213"}

$w=(3,5,2,4,1,6)$ contains $213$: the subsequence $3,2,4$ has the relative order $2,1,3$. It also contains $321$ ($5,2,1$), but it avoids $1234$, since its longest increasing subsequence has length $3$.

:::

::: {#fig-pattern-avoidance-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[gridline] (0.45,0.23) -- (0.45,2.93);
\draw[gridline] (0.23,0.45) -- (2.93,0.45);
\draw[gridline] (0.90,0.23) -- (0.90,2.93);
\draw[gridline] (0.23,0.90) -- (2.93,0.90);
\draw[gridline] (1.35,0.23) -- (1.35,2.93);
\draw[gridline] (0.23,1.35) -- (2.93,1.35);
\draw[gridline] (1.80,0.23) -- (1.80,2.93);
\draw[gridline] (0.23,1.80) -- (2.93,1.80);
\draw[gridline] (2.25,0.23) -- (2.25,2.93);
\draw[gridline] (0.23,2.25) -- (2.93,2.25);
\draw[gridline] (2.70,0.23) -- (2.70,2.93);
\draw[gridline] (0.23,2.70) -- (2.93,2.70);
\draw[hl] (0.45,1.35) -- (1.35,0.90);
\draw[hl] (1.35,0.90) -- (1.80,1.80);
\node[hl dot] at (0.45,1.35) {};
\node[dot] at (0.90,2.25) {};
\node[hl dot] at (1.35,0.90) {};
\node[hl dot] at (1.80,1.80) {};
\node[dot] at (2.25,0.45) {};
\node[dot] at (2.70,2.70) {};
\end{tikzpicture}
\end{center}
```

The permutation $(3,5,2,4,1,6)$ drawn as the points $(i,w_i)$. The highlighted points $3,2,4$ form an occurrence of the pattern $213$.

:::

::: {#def-stack-sortable .definition name="Stack-sortable permutation"}

A *stack* is last-in first-out. Feed $w_1,w_2,\dots,w_n$ in order; each entry is pushed onto the stack, and at any moment the top entry may be popped to the output. The permutation $w$ is *stack-sortable* if some sequence of pushes and pops produces the output $1,2,\dots,n$.

:::

::: {#thm-stack-sortable .theorem name="Stack-sortable means 231-avoiding"}

A permutation is stack-sortable if and only if it avoids $231$. The number of such permutations of $[n]$ is the Catalan number $C_n$.

:::

::: {.proof}

1. *Containing 231 prevents sorting.* Suppose $w$ has entries $b,c,a$ in this order of positions with $a<b<c$. In the sorted output $a$ comes first, then $b$, then $c$. When $a$ is read, $b$ and $c$ have both been read but neither can be output yet, so both are on the stack, with $b$ below $c$. Then $c$ leaves the stack before $b$, a contradiction.

2. *Avoiding 231 allows sorting.* Induct on $n$. Write $w=L\,n\,R$ with $n$ the largest entry. If some $b\in L$ and $a\in R$ had $a<b$, then $b,n,a$ would be a $231$; so every entry of $L$ is smaller than every entry of $R$. Both $L$ and $R$ avoid $231$.

3. By induction, sort $L$ with the empty stack; the stack is empty again and the output is $L$ in increasing order. Push $n$. Sort $R$ on top of $n$ in the same way; this does not touch $n$ and outputs $R$ in increasing order. Finally pop $n$. The output is sorted because $L<R<n$.

4. *Counting.* Let $a_n$ be the number of $231$-avoiding permutations. By steps 2 and 3, $w=L\,n\,R$ with $L$ avoiding $231$, $R$ avoiding $231$, and the sets of values of $L$ and $R$ forced by their sizes ($L$ uses the smallest $|L|$ values). So $a_n=\sum_{i=0}^{n-1}a_ia_{n-1-i}$ with $a_0=1$, the Catalan recurrence. $\blacksquare$

:::

::: {#def-queue-sortable .definition name="Queue-sortable permutation"}

A *queue* is first-in first-out. Each entry of $w$, in order, is either sent directly to the output or enters the queue, and the front of the queue may be moved to the output at any moment. $w$ is *queue-sortable* if the output can be $1,2,\dots,n$.

:::

::: {#thm-queue-sortable .theorem name="Queue-sortable means 321-avoiding"}

A permutation is queue-sortable if and only if it avoids $321$.

:::

<!-- TODO: proof (Problem Set 1, Problem 4). The lecture states this as an exercise. -->

::: {#thm-pattern-avoidance-size-three .theorem name="Avoiding a pattern of size 3"}

For every $\pi\in S_3$ the number of $\pi$-avoiding permutations of $[n]$ is the Catalan number $C_n$.

:::

::: {.proof}

1. Reversing a permutation maps $\pi$-avoiders to avoiders of the reversed pattern; complementing ($w_i\mapsto n+1-w_i$) maps them to avoiders of the complemented pattern. Both maps are bijections of $S_n$.

2. The patterns $231,132,213,312$ are connected by these maps: reverse of $231$ is $132$, complement of $231$ is $213$, and the reverse of $213$ is $312$. By @thm-stack-sortable $231$-avoiders are counted by $C_n$, hence so are the others.

3. The remaining patterns $123$ and $321$ are related by reversal. The count for $123$ follows from the Schensted correspondence, see @cor-123-avoiding. $\blacksquare$

:::

::: {#exm-pattern-small .example name="Small cases"}

For $n=3$ each of the six patterns is avoided by $5$ of the $6$ permutations ($C_3=5$); for $n=4$ by $14$ of $24$.

:::
