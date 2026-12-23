---
title: "Heap Techniques"
sources: []
requires: [cs/data-structures/binary-heaps]
status: draft
---

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24: techniques that many problems use get their own notes). No registered source; TODO: add a source if one is integrated later. -->

How is a heap used from C++ when a program keeps asking for the largest or the smallest item of a changing collection, and how is the middle item of such a collection kept? A heap applies when only an extreme item is ever read or removed.

## `std::priority_queue`

`std::priority_queue<T>` is a priority queue (@def-priority-queue) on a binary max-heap.

| operation | meaning | time |
|---|---|---|
| `push(x)` | insert `x` | $O(\log n)$ |
| `top()` | read a largest item | $O(1)$ |
| `pop()` | remove a largest item; returns nothing | $O(\log n)$ |
| `size()`, `empty()` | | $O(1)$ |

No other item can be searched for, changed or removed. Building the queue from a range takes $O(n)$ time (@sec-cs-data-structures-build-heap). Calling `top()` or `pop()` on an empty queue is undefined behaviour.

**Trap 1: the maximum comes first.** The third template argument is the comparator, and `top()` is an item that `std::sort` with the same comparator would put last. So the default `std::less<T>` gives the maximum, and `std::priority_queue<T, std::vector<T>, std::greater<T>>` the minimum. A comparator of your own must be a strict weak order (@def-strict-weak-order).

**Trap 2: there is no decrease-key.** A changed key cannot be moved inside the queue. Push the new pair and leave the old one where it is, to be thrown away when it reaches the top.

::: {#prp-lazy-deletion .proposition name="Changing keys by leaving old pairs"}

Let items $v$ have keys $key(v)$ that change. Keep each current key in an array, and whenever an item is inserted or its key changes, push the pair $(key(v),v)$ onto a max-heap. To remove an item of largest key, pop pairs until one, $(k,v)$, has $v$ still present and $k=key(v)$. Then $v$ is a present item of largest key, and with $m$ pushes in total all operations together take $O(m\log m)$ time.

:::

::: {.proof}

1. Every present item $u$ has its pair $(key(u),u)$ in the heap: it was pushed when the key was set, a discarded pair is never of this form, and the returned pair takes its item out of the collection.

2. So when $(k,v)$ is returned, the heap held $(key(u),u)$ for every other present $u$, and $(k,v)$ was on top. Pairs are compared by key first, so $k\ge key(u)$.

3. Each push adds one pair and each pair is popped at most once, so there are at most $m$ pushes and $m$ pops on a heap of at most $m$ pairs.

:::

For a minimum, use a min-heap. Without the test $k=key(v)$, an old pair with a better key is taken for the current one.

## Two heaps for the middle item

For items $x_1\le x_2\le\dots\le x_k$, call $x_{\lceil k/2\rceil}$ the *median*.

::: {#prp-two-heap-median .proposition name="Two heaps keep the median"}

Keep a max-heap $L$ and a min-heap $R$ such that

1. every item of $L$ is at most every item of $R$;
2. $\lvert L\rvert=\lvert R\rvert$ or $\lvert L\rvert=\lvert R\rvert+1$.

Then with $k=\lvert L\rvert+\lvert R\rvert\ge1$ the maximum of $L$ is the median $x_{\lceil k/2\rceil}$, and for even $k$ the minimum of $R$ is $x_{k/2+1}$. Inserting an item as below keeps 1 and 2 and takes $O(\log k)$ time.

:::

::: {.proof}

1. *The median.* By 1, the items of $L$ in order followed by those of $R$ in order are all items in order. By 2, $\lvert L\rvert=\lceil k/2\rceil$, so $x_{\lceil k/2\rceil}$ is the maximum of $L$, and the next item, for even $k$, is the minimum of $R$.

2. *Placing $x$.* If $L$ is empty then by 2 so is $R$, and $x$ goes to $L$. If $x\le\max L$, then $x$ is at most every item of $R$ by 1, and it goes to $L$. Otherwise $x$ is larger than every item of $L$ and goes to $R$. Either way 1 holds.

3. *Rebalancing.* Now $\lvert L\rvert-\lvert R\rvert\in\{-1,0,1,2\}$. If it is $2$, the maximum of $L$ moves to $R$: it is at least every item left in $L$ and at most every item of $R$, so 1 holds. If it is $-1$, the minimum of $R$ moves to $L$, symmetrically. One move changes the difference by $2$, so 2 holds.

4. *Time.* At most two pushes and one pop, $O(\log k)$.

:::

```{=latex}
\begin{algorithm}
\caption{Insert with two heaps}
\begin{algorithmic}
\INPUT Max-heap $L$ and min-heap $R$ satisfying 1 and 2; an item $x$
\IF{$L$ is empty or $x\le\max L$}
    \STATE push $x$ onto $L$
\ELSE
    \STATE push $x$ onto $R$
\ENDIF
\IF{$\lvert L\rvert>\lvert R\rvert+1$}
    \STATE move the maximum of $L$ to $R$
\ELSIF{$\lvert R\rvert>\lvert L\rvert$}
    \STATE move the minimum of $R$ to $L$
\ENDIF
\end{algorithmic}
\end{algorithm}
```

::: {#fig-heap-techniques-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.6cm,y=0.6cm]
\foreach \i/\x in {0/5,1/2,2/8,3/1,4/9} { \node[lab,anchor=east] at (-3.2,-\i*1.2) {insert $\x$}; }
\foreach \c/\i/\v in {-2/2/2, -2/3/1, 1.5/3/8, -2/4/2, -3/4/1, 1.5/4/9} {
  \draw[cell frame] (\c,-\i*1.2-0.45) rectangle ++(0.9,0.9);
  \node[lab] at (\c+0.45,-\i*1.2) {$\v$};
}
\foreach \c/\i/\v in {-1/0/5, -1/1/2, 0.5/1/5, -1/2/5, 0.5/2/8, -1/3/2, 0.5/3/5, -1/4/5, 0.5/4/8} {
  \draw[hl cell] (\c,-\i*1.2-0.45) rectangle ++(0.9,0.9);
  \node[lab] at (\c+0.45,-\i*1.2) {$\v$};
}
\node[lab] at (-1,1) {$L$};
\node[lab] at (1.4,1) {$R$};
\end{tikzpicture}
\end{center}
```

Inserting $5,2,8,1,9$. Each row shows $L$ (left) and $R$ (right) after the insertion, drawn in sorted order; the highlighted cells are the two tops, and the left one is the median.

:::

When the median is the average of the two middle items, compute it in floating point or a wide integer type, since their sum can overflow. Removing an arbitrary item needs @prp-lazy-deletion with the two sizes counted by hand.
