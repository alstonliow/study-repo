---
title: "Stacks, Queues and Monotonic Stacks"
sources: []
requires: [cs/data-structures/linked-lists, cs/data-structures/dynamic-arrays]
status: draft
---

<!-- Added 2026-11-26 in our own words (owner decision 2026-11-26: new notes for the LeetCode Hot 100 problems without a fitting note). No single source; TODO: add a source if one is integrated later. The examples and figures are our own. -->

A stack, a queue and a deque are restricted sequences (@def-sequence-interface): they allow changes only at the ends. The restriction is what makes them fast and what makes them useful as invariants.

::: {#def-stack-queue-deque .definition name="Stack, queue, deque"}

A *stack* supports `push` (insert at the top), `pop` (remove the top) and `top`: last in, first out. A *queue* supports `enqueue` (insert at the back), `dequeue` (remove the front) and `front`: first in, first out. A *deque* (double-ended queue) supports insertion and deletion at both ends.

:::

All three can be stored in a dynamic array used as a circular buffer, with the slot $\mathit{head}$ of the first item and the number $n$ of items, indices taken modulo the capacity, or in a doubly linked list. Either way each operation takes $O(1)$ time (amortized for the array, because of resizing).

```{=latex}
\begin{algorithm}
\caption{Stack push and pop}
\begin{algorithmic}
\INPUT Array $S$ of length $m$ holding $n$ items, the top item being $S[n-1]$ (when $n=m$, a push first grows $S$ as in a dynamic array)
\STATE \textbf{push}$(x)$:
\STATE $S[n]\gets x$; $n\gets n+1$
\STATE \textbf{pop}$()$:
\IF{$n=0$}
    \RETURN none \COMMENT{the stack is empty}
\ENDIF
\STATE $n\gets n-1$
\RETURN $S[n]$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-stacks-and-queues-3 .animation}
Push 17 and 3 on the stack [15, 6, 2, 9], then pop: the last item in is the first out.
:::

```{=latex}
\begin{algorithm}
\caption{Queue enqueue and dequeue on a circular buffer}
\begin{algorithmic}
\INPUT Array $Q$ of length $m$ used as a circular buffer: $\mathit{head}$ is the slot of the first item and $n$ the number of items, so the next free slot is $(\mathit{head}+n)\bmod m$
\STATE \textbf{enqueue}$(x)$:
\IF{$n=m$}
    \RETURN error \COMMENT{the buffer is full}
\ENDIF
\STATE $Q[(\mathit{head}+n)\bmod m]\gets x$; $n\gets n+1$
\STATE \textbf{dequeue}$()$:
\IF{$n=0$}
    \RETURN none \COMMENT{the queue is empty}
\ENDIF
\STATE $x\gets Q[\mathit{head}]$; $\mathit{head}\gets(\mathit{head}+1)\bmod m$; $n\gets n-1$
\RETURN $x$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-stacks-and-queues-4 .animation}
A queue in a buffer of 12 slots: the free slot moves on after each enqueue, and the head wraps from the last slot to slot 0.
:::

```{=latex}
\begin{algorithm}
\caption{Deque on a circular buffer}
\begin{algorithmic}
\INPUT Array $D$ of length $m$ used as a circular buffer: $\mathit{head}$ is the slot of the first item and $n$ the number of items, so the last item is in slot $(\mathit{head}+n-1)\bmod m$
\STATE \textbf{push\_front}$(x)$:
\IF{$n=m$}
    \RETURN error \COMMENT{the buffer is full}
\ENDIF
\STATE $\mathit{head}\gets(\mathit{head}-1)\bmod m$; $D[\mathit{head}]\gets x$; $n\gets n+1$
\STATE \textbf{push\_back}$(x)$:
\IF{$n=m$}
    \RETURN error
\ENDIF
\STATE $D[(\mathit{head}+n)\bmod m]\gets x$; $n\gets n+1$
\STATE \textbf{pop\_front}$()$:
\IF{$n=0$}
    \RETURN none
\ENDIF
\STATE $x\gets D[\mathit{head}]$; $\mathit{head}\gets(\mathit{head}+1)\bmod m$; $n\gets n-1$
\RETURN $x$
\STATE \textbf{pop\_back}$()$:
\IF{$n=0$}
    \RETURN none
\ENDIF
\STATE $n\gets n-1$
\RETURN $D[(\mathit{head}+n)\bmod m]$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-stacks-and-queues-5 .animation}
A deque in a buffer of 6 slots: push_front moves the head back past slot 0 to slot 5, and each end takes items in and out.
:::

```{=latex}
\begin{algorithm}
\caption{Queue on a singly linked list}
\begin{algorithmic}
\INPUT Singly linked list with pointers $\mathrm{head}$ and $\mathrm{tail}$ (both none when empty)
\STATE \textbf{enqueue}$(x)$:
\STATE $N\gets$ new node; $N.\mathrm{item}\gets x$; $N.\mathrm{next}\gets$ none
\IF{$\mathrm{tail}$ is none}
    \STATE $\mathrm{head}\gets N$
\ELSE
    \STATE $\mathrm{tail}.\mathrm{next}\gets N$
\ENDIF
\STATE $\mathrm{tail}\gets N$
\STATE \textbf{dequeue}$()$:
\IF{$\mathrm{head}$ is none}
    \RETURN none \COMMENT{the queue is empty}
\ENDIF
\STATE $x\gets\mathrm{head}.\mathrm{item}$; $\mathrm{head}\gets\mathrm{head}.\mathrm{next}$
\IF{$\mathrm{head}$ is none}
    \STATE $\mathrm{tail}\gets$ none
\ENDIF
\RETURN $x$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-stacks-and-queues-6 .animation}
A linked queue: enqueue links a node after the tail, dequeue unlinks the head, and the last dequeue returns the tail to none.
:::

A stack is the natural memory for nested structure. To check that a string of brackets is balanced, push each opening bracket and, at each closing bracket, pop and check that the two match; the string is balanced exactly when no check fails and the stack ends empty. The same idea decodes nested repetitions such as $3[a2[c]]$: on `[` push the current string and count, on `]` pop them and append the repeated inner string.

## Monotonic stacks

::: {#def-monotonic-stack .definition name="Monotonic stack"}

A *monotonic stack* over an array $A[1..n]$ is a stack of indices, processed left to right, whose values are kept strictly decreasing from bottom to top (or increasing, symmetrically). Before pushing $i$, pop every index $j$ on top with $A[j]\le A[i]$.

:::

When $j$ is popped by $i$, the index $i$ is the *next greater-or-equal element* of $j$: the first $i>j$ with $A[i]\ge A[j]$. Indices still on the stack at the end have none.

```{=latex}
\begin{algorithm}
\caption{Next greater-or-equal element with a monotonic stack}
\begin{algorithmic}
\INPUT Array $A[1..n]$
\OUTPUT $\mathit{next}[j]$, the first $i>j$ with $A[i]\ge A[j]$, or none
\STATE $S\gets$ empty stack
\FOR{$i=1$ to $n$}
    \WHILE{$S$ is not empty and $A[\mathrm{top}(S)]\le A[i]$}
        \STATE $j\gets$ pop from $S$; $\mathit{next}[j]\gets i$
    \ENDWHILE
    \STATE push $i$ onto $S$
\ENDFOR
\STATE $\mathit{next}[j]\gets$ none for every index $j$ still in $S$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-stacks-and-queues-7 .animation}
The monotonic stack on 73 74 75 71 69 72 76 73: each pop j by i fixes next[j] = i.
:::

::: {#thm-monotonic-stack .theorem name="Next greater elements in linear time"}

The monotonic stack computes the next greater-or-equal element of every index of $A[1..n]$ in $O(n)$ time.

:::

::: {.proof}

1. *Invariant.* Popping every top value $\le A[i]$ before pushing $i$ keeps the stack values strictly decreasing from bottom to top.

2. *Correctness.* Let $j$ be popped at step $i$; then $A[i]\ge A[j]$. For each $k$ with $j<k<i$, the index $j$ was still on the stack after step $k$ and $k$ lay above it, so $A[k]<A[j]$ by the invariant. Hence $i$ is the first index after $j$ with value $\ge A[j]$.

3. *An index never popped has no answer.* If $j$ remains at the end, then after each step $i>j$ both $j$ and $i$ are on the stack with $j$ below, so $A[i]<A[j]$.

4. *Time.* Each index is pushed once and popped at most once, so there are at most $2n$ stack operations in total.

:::

::: {#fig-stacks-and-queues-2}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.75cm,y=0.12cm]
\foreach \v [count=\i] in {73,74,75,71,69,72,76,73} {
  \draw[bar] (\i-0.8,0) rectangle (\i-0.2,\v-60);
  \node[lab,tick] at (\i-0.5,\v-57) {$\v$};
  \node[lab,tick] at (\i-0.5,-2.5) {\i};
}
\draw[->,hl] (4.5,10) to[bend left=40] (5.35,12.5);
\draw[->,hl] (3.5,12) to[bend left=30] (5.25,12.8);
\node[lab,note,anchor=west] at (8.2,14) {at $i=6$: pop $5$ and $4$};
\node[lab,note,anchor=west] at (8.2,8) {stack after: $3,6$};
\end{tikzpicture}
\end{center}
```

A monotonic stack on daily temperatures. When index $6$ (value $72$) arrives, the stack holds $3,4,5$ with values $75,71,69$. It pops $5$ and $4$, whose next warmer day is therefore day $6$, and stops at $3$, since $75>72$.

:::

::: {#exm-stacks-and-queues-histogram .example name="Largest rectangle in a histogram"}

For bars of heights $h[1..n]$, the largest rectangle that uses bar $j$ at full height spans from just after the previous lower bar to just before the next lower bar. One pass of an increasing monotonic stack finds both: when $j$ is popped by $i$ (so $h[i]<h[j]$), the right limit is $i-1$ and the left limit is one more than the index below $j$ on the stack. With equal heights only the last of them gets its full width, which is enough for the maximum. So the largest rectangle is found in $O(n)$ time. A decreasing stack counts trapped rain water the same way: each pop of $j$ fills the layer above $h[j]$ between its two neighbours on the stack.

:::

## Monotonic queues

::: {#def-monotonic-queue .definition name="Monotonic queue"}

A *monotonic queue* for windows of width $k$ over $A[1..n]$ is a deque of indices whose values decrease from front to back. To add $i$: pop indices from the back while their value is $\le A[i]$, push $i$ at the back, and pop the front if it is $\le i-k$. The front is then the index of the maximum of $A[i-k+1..i]$.

:::

```{=latex}
\begin{algorithm}
\caption{Sliding window maximum with a monotonic queue}
\begin{algorithmic}
\INPUT Array $A[1..n]$, window width $k$
\OUTPUT The maximum of $A[i-k+1..i]$ for each $i\ge k$
\STATE $Q\gets$ empty deque of indices
\FOR{$i=1$ to $n$}
    \WHILE{$Q$ is not empty and $A[\mathrm{back}(Q)]\le A[i]$}
        \STATE pop from the back of $Q$
    \ENDWHILE
    \STATE push $i$ at the back of $Q$
    \IF{$\mathrm{front}(Q)\le i-k$}
        \STATE pop from the front of $Q$
    \ENDIF
    \IF{$i\ge k$}
        \STATE output $A[\mathrm{front}(Q)]$
    \ENDIF
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

::: {#fig-stacks-and-queues-8 .animation}
A window of width 3 slides over the array; the deque keeps the indices of possible maxima, and its front is the answer.
:::

::: {#prp-monotonic-queue .proposition name="Sliding window maximum"}

The maxima of all $n-k+1$ windows of width $k$ are found in $O(n)$ time.

:::

::: {.proof}

1. *Invariant.* The deque holds, in order, exactly the indices $j$ of the current window that have no later index $j'\le i$ with $A[j']\ge A[j]$. An index removed from the back has such a $j'$ (namely $i$), so it can never be a window maximum again.

2. So the values decrease along the deque, and its front is the largest value in the window.

3. *Time.* Each index enters and leaves the deque at most once.

:::

Another stack trick: to support `getMin` in $O(1)$, store with each stack entry the minimum of the entries below and including it.
