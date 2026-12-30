---
title: "Heap Techniques"
sources: []
requires: [cs/heaps/binary-heaps]
aliases: [cs/algorithm-patterns/heap-techniques]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24: techniques that many problems use get their own notes). No registered source; TODO: add a source if one is integrated later. -->

A heap helps when a collection keeps changing and only its largest or smallest item is ever read or removed. Six situations come up again and again.

| situation | heap |
|---|---|
| the $k$ largest items of a long list | a min-heap of $k$ items |
| the best candidate among those available so far | a heap of candidates, filled while sweeping |
| take everything, and undo the worst choice when a limit is broken | a heap of the choices made |
| combine the two smallest items until one is left | a min-heap |
| spend a budget step by step where it helps most | a max-heap of the next gains |
| the middle item | two heaps |

## `std::priority_queue`

`std::priority_queue<T>` is a priority queue (@def-priority-queue) on a binary max-heap.

| operation | meaning | time |
|---|---|---|
| `push(x)` | insert `x` | $O(\log n)$ |
| `top()` | read a largest item | $O(1)$ |
| `pop()` | remove a largest item; returns nothing | $O(\log n)$ |
| `size()`, `empty()` | | $O(1)$ |

No other item can be searched for, changed or removed. Building the queue from a range takes $O(n)$ time (@sec-cs-heaps-build-heap). Calling `top()` or `pop()` on an empty queue is undefined behaviour.

**Trap 1: the maximum comes first.** The third template argument is the comparator, and `top()` is an item that `std::sort` with the same comparator would put last. So the default `std::less<T>` gives the maximum, and `std::priority_queue<T, std::vector<T>, std::greater<T>>` the minimum. A comparator of your own must be a strict weak order (@def-strict-weak-order). For pairs of a key and an item with the smallest key on top:

```cpp
using Entry = std::pair<long long, int>;  // key, item
std::priority_queue<Entry, std::vector<Entry>,
                    std::greater<Entry>> q;
q.push({5, 2});
auto [key, item] = q.top();  // read first,
q.pop();                     // then remove
```

Without the last two template arguments the same lines compile and return the *largest* key.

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

## The largest, the best and the worst

*The $k$ largest.* Push each item onto a min-heap, and pop once whenever the heap holds more than $k$ items. The popped item is smaller than or equal to $k$ others, so it may be dropped. At the end the heap holds the $k$ largest items, with the $k$-th largest on top, after $O(n\log k)$ time and with $O(k)$ memory.

*The best candidate so far.* Often an item becomes available at a certain moment, and at certain moments the best available item is needed. Sort the moments and go through them in order. Push every item that has become available, then pop the best. For example, guests arrive in order of time and each needs a free room: a min-heap of the end times of the occupied rooms tells which room is free first.

*Undo the worst.* Sometimes a choice made early turns out to be bad only later. Then take every item at first, and give back the worst one when necessary.

::: {#prp-heap-undo-worst .proposition name="Take everything, undo the worst"}

Integers $a_1,\dots,a_n$ arrive in order, and each may be taken or skipped. The sum of the taken numbers must never be negative. Take each $a_i$; if the sum becomes negative, give back the smallest number taken so far. This takes as many numbers as possible, in $O(n\log n)$ time.

:::

::: {.proof}

1. *The rule is allowed.* When the sum becomes negative, it was at least $0$ before $a_i$ came. Giving back the smallest number, which is at most $a_i$ and negative, makes the sum at least as large as before $a_i$. Removing a negative number raises every sum after its position and leaves the earlier ones as they were, so none becomes negative.

2. *Claim:* let $T_i$ be the set taken after $a_i$, and let $U$ be any allowed choice of $m$ numbers among $a_1,\dots,a_i$. Then $m\le|T_i|$, and the sum of $U$ is at most the sum of the $m$ largest numbers of $T_i$. For $i=0$ this is clear. Let it hold for $i-1$, and let $T$ be $T_{i-1}$ together with $a_i$.

3. The sum of $U$ is at most the sum of the $m$ largest numbers of $T$, and $m\le|T|$. If $U$ does not contain $a_i$, this is the claim for $i-1$. If it does, apply the claim to the other $m-1$ numbers and add $a_i$.

4. If the rule gives nothing back, $T_i=T$ and we are done. Otherwise the sum of $T$ is negative, so $m=|T|$ is impossible for an allowed $U$. Hence $m\le|T|-1=|T_i|$, and the $m$ largest numbers of $T$ are still in $T_i$, since only the smallest was given back.

:::

For $4,-3,-2,1,-2$ the sums are $4,1$, then $-1$: give back $-3$, sum $2$. Then $3$ and $1$. Four numbers are taken: $4,-2,1,-2$.

*Combine the two smallest.* If joining two parts costs their total size, join the two smallest parts each time and push the result back. The total cost is then as small as possible; this is Huffman's algorithm (@def-huffman-code, with the proof in @thm-huffman-optimal). For the sizes $2,3,4,6$ the joins cost $5,9,15$, in total $29$ (the parts are $2+3$, then $4+5$, then $6+9$).

## The largest next gain

A budget of $k$ steps can be spread over several places, and every further step at the same place helps less, or at least not more. Then always take the step that gains most now.

::: {#prp-heap-next-gain .proposition name="The largest next gain"}

Place $i$ offers gains $g_{i,1}\ge g_{i,2}\ge\dots$, which can only be taken in this order. Keep the next gain of every place in a max-heap; $k$ times, take the largest and push the next gain of the same place. This gives the largest total that $k$ steps can give. With $m$ places it takes $O((m+k)\log m)$ time.

:::

::: {.proof}

1. All gains of a place that are not yet taken are at most its next one. So the top of the heap is the largest of *all* gains not yet taken.

2. Hence the $k$ steps take the $k$ largest of all gains. No choice of $k$ gains has a larger sum.

3. The heap holds at most one gain per place, so each push and pop takes $O(\log m)$ time.

:::

For the gains $5,2,1$ and $4,4,0$ and $k=3$ the steps are $5,4,4$, in total $13$. The order of the gains matters: with $0,10$ and $1,1$ and $k=2$ the rule takes $1,1$, but $0+10$ is better. So before using the rule, check that no step gains more than the step before it at the same place. When a gain depends on the state of the place, compute it anew at every push.

The same heap lists the $k$ largest numbers of $m$ lists, each sorted from large to small, in order: the lists are the places, and their entries are the gains.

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
