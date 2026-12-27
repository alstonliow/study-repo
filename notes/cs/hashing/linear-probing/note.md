---
title: "Linear Probing"
sources: [mit6851-10, clrs3e-11]
requires: [cs/hashing/independent-hash-families, math/probability/limit-theorems/chernoff-bounds]
aliases: [cs/data-structures/linear-probing]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-27 from MIT 6.851 (Spring 2012), Lecture 10, in our own wording; proofs written out in steps. The proof is the lecture's "dangerous interval" argument for totally random hashing; the constants were not rechecked beyond the inequalities written below. -->

In *linear probing* a key $x$ is stored in the first free slot among $h(x),h(x)+1,h(x)+2,\dots$ (modulo $m$). It looks bad because runs of full slots grow ("the rich get richer"), yet it is fast in practice because successive probes hit the same cache line.

```{=latex}
\begin{algorithm}
\caption{Linear probing with deleted marks}
\begin{algorithmic}
\INPUT Array $T$ of $m$ slots, each empty, marked deleted, or holding an item; hash function $h$
\STATE \textbf{find}$(k)$:
\FOR{$i=0$ to $m-1$}
    \STATE $j\gets(h(k)+i)\bmod m$
    \IF{$T[j]$ is empty}
        \RETURN none
    \ENDIF
    \IF{$T[j]$ holds key $k$}
        \RETURN $T[j]$
    \ENDIF
\ENDFOR
\RETURN none
\STATE \textbf{insert}$(x)$:
\STATE $f\gets$ none \COMMENT{the first free or deleted slot passed}
\FOR{$i=0$ to $m-1$}
    \STATE $j\gets(h(x.\mathrm{key})+i)\bmod m$
    \IF{$T[j]$ holds key $x.\mathrm{key}$}
        \STATE $T[j]\gets x$; \RETURN
    \ENDIF
    \IF{$f$ is none and $T[j]$ holds no item}
        \STATE $f\gets j$
    \ENDIF
    \IF{$T[j]$ is empty}
        \STATE leave the loop
    \ENDIF
\ENDFOR
\IF{$f$ is none}
    \STATE report that the table is full
\ELSE
    \STATE $T[f]\gets x$
\ENDIF
\STATE \textbf{delete}$(k)$:
\STATE find the slot $j$ holding key $k$ as in find; mark $T[j]$ deleted
\end{algorithmic}
\end{algorithm}
```

::: {#fig-linear-probing-1 .animation}
The six keys of @exm-linear-vs-double-hashing in a table of 13 slots, then a find, a delete that leaves a deleted mark, and an insert that reuses it.
:::

::: {#thm-linear-probing .theorem name="Linear probing with a random hash function"}

Let $h$ be a totally random hash function and let $n$ keys be stored in a table of $m=3n$ slots without deleted marks. Then a search or an insert takes $O(1)$ expected time.

:::

::: {.proof}

1. *Reduction to runs.* The time of an operation on $x$ is at most the length of the maximal run of full slots containing (or ending next to) the slot $h(x)$. It suffices to bound the expected length of that run by a constant.

2. *Dangerous nodes.* Imagine a perfect binary tree whose leaves are the slots; a node of height $j$ stands for an interval of $2^j$ slots. Call a node *dangerous* if more than $\tfrac23\cdot2^j$ keys *hash* to it (this depends only on $h$, not on where the keys end up).

3. *Probability.* The expected number of keys hashing into a node of height $j$ is $\mu=2^j\cdot n/m=2^j/3$, and "dangerous" means exceeding $2\mu$. By the Chernoff bound (@thm-chernoff-bound),
$$
\Pr[\text{dangerous}]\le\Bigl(\frac{e}{4}\Bigr)^{\mu}=\Bigl(\frac e4\Bigr)^{2^j/3},
$$
which is doubly exponentially small in $j$.

4. *A long run contains a dangerous node.* Let a run have length in $[2^\ell,2^{\ell+1})$ and consider the nodes of height $j=\ell-3$ that it overlaps. The first four of them cover more than $3\cdot2^{j}$ slots of the run (only the first can be partly outside), and every key in those slots hashed to one of those four nodes (a key landing in a run started inside it cannot have hashed to the left of the run). If none of the four were dangerous, at most $4\cdot\tfrac23\cdot2^j=\tfrac83\cdot2^j<3\cdot2^j$ keys could occupy them, a contradiction.

5. *Expected run length.* A run of length about $2^\ell$ through the position of $x$ lies within $2^{\ell+1}$ of it, which touches $O(1)$ nodes of height $\ell-3$; by a union bound the probability that it exists is $O(1)\cdot(e/4)^{2^{\ell-3}/3}$. So the expected length is $\sum_\ell2^{\ell+1}\cdot O\bigl((e/4)^{2^{\ell-3}/3}\bigr)=O(1)$, since the terms decrease doubly exponentially.

:::

Deleted marks lengthen the runs like items do. If they are never removed, they can fill the table, and then an unsuccessful search scans all $m$ slots even when few items are left. So rebuild the table as soon as items and marks together fill more than a third of the slots, into a new one with six slots per item. Until the next rebuild at least a sixth of the slots must be filled by insertions, so the rebuilds cost $O(1)$ expected amortised time per operation.

::: {#rmk-linear-probing-1 .remark name="Load factor and independence"}

For a table of $(1+\varepsilon)n$ slots the expected time is $O(1/\varepsilon^2)$ (Knuth's old result). It is $O(1)$ already for $5$-independent families (Pagh, Pagh and Ružić); $O(\log n)$-independence was known earlier; $2$-independent families and some $4$-independent ones need $\Omega(\log n)$; and simple tabulation hashing (@def-simple-tabulation) matches the random-function bound.

The same six keys under linear probing and under double hashing are compared in @exm-linear-vs-double-hashing.

:::
