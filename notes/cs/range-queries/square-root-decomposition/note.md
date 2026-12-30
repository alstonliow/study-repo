---
title: "Square-Root Decomposition and Mo's Order"
sources: []
requires: [cs/algorithm-patterns/prefix-sums]
status: draft
---

<!-- TODO: source -->

<!-- 2026-12-30: written in our own words; no single source. Pseudocode, bounds and runs checked by script against brute force. -->

What can be done when no tree fits the queries? Cut the work into two kinds, and make each kind happen at most about $\sqrt n$ times. There are three common cuts: blocks of the array, small and large values, and an order of the queries.

## Blocks of an array

Cut $a_0,\dots,a_{n-1}$ into blocks of length $B$: block $b$ holds the indices $bB,\dots,bB+B-1$. A range $[l,r]$ consists of at most two partly covered blocks and at most $n/B$ whole blocks. Walk through the partial blocks element by element. Answer each whole block from a stored summary.

Each block keeps a tag $z$, a number still to be added to all its elements, and a sorted copy of its stored elements.

::: {#prp-block-decomposition .proposition name="Range add and count by blocks"}

The operations "add $v$ to $a_l..a_r$" and "count the elements $\ge c$ in $a_l..a_r$" can be done in $O(n/B+B\log B)$ and $O(B+(n/B)\log B)$ time. With $B\approx\sqrt n$ both are $O(\sqrt n\log n)$.

:::

::: {.proof}

The tag changes all elements of a whole block equally, so its sorted copy stays sorted and the true value of $y$ is $y+z[b]$. A call of Add tags at most $n/B$ blocks and sorts at most two. A call of Count walks at most $2B$ elements and does at most $n/B$ binary searches in the sorted copies.

:::

```{=latex}
\begin{algorithm}
\caption{Range add and count by blocks}
\begin{algorithmic}
\INPUT Array $a$; tags $z[b]=0$; $\mathrm{copy}[b]$ is block $b$ sorted
\PROCEDURE{Add}{$l,r,v$}
    \FOR{every block $b$ that meets $[l,r]$}
        \IF{block $b$ lies inside $[l,r]$}
            \STATE $z[b]\gets z[b]+v$
        \ELSE
            \STATE add $v$ to $a_i$ for $i$ in $b\cap[l,r]$
            \STATE sort $\mathrm{copy}[b]$ again from $a$
        \ENDIF
    \ENDFOR
\ENDPROCEDURE
\FUNCTION{Count}{$l,r,c$}
    \STATE $\mathrm{res}\gets0$
    \FOR{every block $b$ that meets $[l,r]$}
        \IF{block $b$ lies inside $[l,r]$}
            \STATE $t\gets$ number of $y\ge c-z[b]$ in $\mathrm{copy}[b]$
        \ELSE
            \STATE $t\gets$ number of $i\in b\cap[l,r]$ with $a_i\ge c-z[b]$
        \ENDIF
        \STATE $\mathrm{res}\gets\mathrm{res}+t$
    \ENDFOR
    \RETURN $\mathrm{res}$
\ENDFUNCTION
\end{algorithmic}
\end{algorithm}
```

A run is @exm-square-root-decomposition-blocks.

## Small and large

A quantity can be large in only a few places. Treat the large and the small cases differently and choose the border $B$ to balance the two costs.

Example: in a fixed graph with $m$ edges, support "add $x$ to all neighbours of $u$" and "read the value of $u$". Call $u$ *heavy* if its degree is more than $B$.

::: {#prp-heavy-light-split .proposition name="Heavy and light vertices"}

With $B=\sqrt{2m}$, each operation takes $O(\sqrt m)$ time.

:::

::: {.proof}

1. Add at a heavy $u$: only increase $\mathrm{lazy}[u]$ by $x$, in $O(1)$.
2. Add at a light $u$: increase $\mathrm{own}[v]$ by $x$ for every neighbour $v$, at most $B$ steps.
3. Read $u$: return $\mathrm{own}[u]$ plus $\mathrm{lazy}[h]$ over the heavy neighbours $h$ of $u$, listed in advance.
4. The degrees add up to $2m$, so there are fewer than $2m/B$ heavy vertices. A read therefore takes $O(2m/B)$. Both costs are at most about $\sqrt{2m}$.

:::

A run is @exm-square-root-decomposition-heavy. The same cut works on a number in a query: if a large value makes the direct work short, only the few small values need precomputed tables.

## Mo's order

Suppose all queries $[l,r]$ are known in advance, and there are no updates. Suppose also that the answer for a range can be moved to $[l\pm1,r]$ or $[l,r\pm1]$ by adding or removing one element. Then answer the queries in an order that keeps these moves few: sort by the block $\lfloor l/B\rfloor$, and inside one block by $r$. In odd blocks, sort $r$ downwards.

```{=latex}
\begin{algorithm}
\caption{Mo's algorithm}
\begin{algorithmic}
\INPUT Array $a$; queries $[l,r]$ in Mo's order
\STATE $L\gets0$; $R\gets0$; $\mathrm{cur}\gets0$
\COMMENT{the window is $[L,R)$}
\FOR{each query $(l,r)$}
    \WHILE{$L>l$}
        \STATE $L\gets L-1$; \CALL{Add}{$a_L$}
    \ENDWHILE
    \WHILE{$R<r+1$}
        \STATE \CALL{Add}{$a_R$}; $R\gets R+1$
    \ENDWHILE
    \WHILE{$L<l$}
        \STATE \CALL{Remove}{$a_L$}; $L\gets L+1$
    \ENDWHILE
    \WHILE{$R>r+1$}
        \STATE $R\gets R-1$; \CALL{Remove}{$a_R$}
    \ENDWHILE
    \STATE the answer of this query is $\mathrm{cur}$
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

The window grows before it shrinks, so no count becomes negative. Store each answer under the query's original number.

Add and Remove keep the counts $\mathrm{cnt}[x]$ and the current answer cur. If cur is a sum over values of a term that depends on the count, subtract the old term of $x$, change $\mathrm{cnt}[x]$, and add the new term.

::: {#thm-mo-order .theorem name="Mo's order"}

For $q$ queries on $n$ elements, take $B=\max(1,\lfloor n/\sqrt q\rfloor)$. Then the two ends move $O((n+q)\sqrt q)$ steps in all.

:::

::: {.proof}

1. *Left end.* Between two queries of one block, $L$ moves less than $B$ steps. All moves from one block to the next add up to at most $n$ more, since the blocks come from left to right. Total at most $qB+n$.
2. *Right end.* Inside one block, $r$ is monotone, so $R$ moves at most $n$ steps there. Reaching the block's first $r$ takes at most $n$ more. There are at most $\lceil n/B\rceil$ blocks, so the total is at most $2n\lceil n/B\rceil$.
3. If $\sqrt q\le n$, then $B$ is between $n/(2\sqrt q)$ and $n/\sqrt q$. So $qB\le n\sqrt q$ and $n/B\le 2\sqrt q$. If $\sqrt q>n$, then $B=1$, $qB=q$ and $n\lceil n/B\rceil=n^2\le n\sqrt q$.

:::

For $q$ about $n$ this is $O(n\sqrt n)$ calls of Add and Remove, so they should cost $O(1)$. A run is @exm-square-root-decomposition-mo.

Mo's order needs every query before the first answer, and in this form allows no updates. For answers one at a time, use blocks or a tree instead.
