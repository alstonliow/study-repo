---
title: "Skip Lists"
sources: [mit6046-7]
requires: [cs/data-structures/linked-lists, math/probability/limit-theorems/chernoff-bounds, math/probability/distributions/geometric-distribution]
aliases: [cs/data-structures/skip-lists]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lecture 7, in our own wording; proofs written out in steps. 2026-12-25: deletion and the sentinel links completed; the high-probability bound now has a stated constant through Hoeffding's inequality, and the expected bound a proof, both our own. -->

A sorted linked list is easy to update but takes $\Theta(n)$ time to search. A *skip list* adds "express lanes" chosen at random, which gives $O(\log n)$ search with high probability and keeps updates simple.

::: {#def-skip-list .definition name="Skip list"}

A *skip list* consists of sorted linked lists $L_0\supseteq L_1\supseteq L_2\supseteq\cdots$. The bottom list $L_0$ holds all $n$ keys; each list starts with a sentinel $-\infty$, and every node also points to the copy of its key in the list below. When a key is inserted into $L_0$, a fair coin is tossed repeatedly: for each head the key is also inserted into the next list up, and the first tail stops the promotion.

:::

::: {#def-skip-list-search .definition name="Search"}

To search for $x$, start at the sentinel of the top list. Move right while the next key is at most $x$; when the next key exceeds $x$ (or the list ends), move down one list. At the bottom list, the current key is $x$ or the predecessor of $x$.

:::

```{=latex}
\begin{algorithm}
\caption{Search in a skip list}
\begin{algorithmic}
\INPUT Skip list, key $x$
\OUTPUT The node of $L_0$ holding $x$ or its predecessor
\STATE $p\gets$ the sentinel of the top list
\WHILE{true}
    \WHILE{$p.\mathrm{next}$ is not none and $p.\mathrm{next}.\mathrm{key}\le x$}
        \STATE $p\gets p.\mathrm{next}$
    \ENDWHILE
    \IF{$p$ is in $L_0$}
        \RETURN $p$
    \ENDIF
    \STATE $p\gets p.\mathrm{down}$
\ENDWHILE
\end{algorithmic}
\end{algorithm}
```

::: {#fig-skip-lists-2 .animation}
Searching for $8$ in the skip list of @fig-skip-lists-1: right while the next key is at most $8$, otherwise down.
:::


::: {#fig-skip-lists-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.95cm,y=0.75cm]
\foreach \lev/\keys in {0/{1,3,4,6,8,9,12}, 1/{3,6,9,12}, 2/{6,12}, 3/{6}} {
  \node[lab,tick] at (-1.3,\lev) {$L_{\lev}$};
  \node[box] (s\lev) at (0,\lev) {$-\infty$};
}
\foreach \k/\x in {1/1,3/2,4/3,6/4,8/5,9/6,12/7} \node[box] (a\k) at (\x*1.5,0) {$\k$};
\foreach \k/\x in {3/2,6/4,9/6,12/7} \node[box] (b\k) at (\x*1.5,1) {$\k$};
\foreach \k/\x in {6/4,12/7} \node[box] (c\k) at (\x*1.5,2) {$\k$};
\node[box] (d6) at (4*1.5,3) {$6$};
\draw[->] (s0)--(a1); \draw[->] (a1)--(a3); \draw[->] (a3)--(a4); \draw[->] (a4)--(a6); \draw[->] (a6)--(a8); \draw[->] (a8)--(a9); \draw[->] (a9)--(a12);
\draw[->] (s1)--(b3); \draw[->] (b3)--(b6); \draw[->] (b6)--(b9); \draw[->] (b9)--(b12);
\draw[->] (s2)--(c6); \draw[->] (c6)--(c12);
\draw[->] (s3)--(d6);
\draw[hl,->] (s3) -- (d6); \draw[hl,->] (d6) -- (c6); \draw[hl,->] (c6) -- (b6); \draw[hl,->] (b6) -- (a6); \draw[hl,->] (a6) -- (a8);
\end{tikzpicture}
\end{center}
```

A skip list on $1,3,4,6,8,9,12$. Searching for $8$ (highlighted) moves right on the top list to $6$, then down, because the next keys ($12$, $9$) are too large, and finally right to $8$ at the bottom.

:::

Inserting $x$ is a search followed by splicing $x$ into $L_0$ and, after each head of the coin, into the next list up, in $O(1)$ per list. A new list begins with a sentinel that points down to the old top sentinel, and searches now start there. Deleting removes $x$ from every list that holds it and then drops the top lists that hold only their sentinel. So an operation costs a search plus $O(1)$ per list that the key is in.

```{=latex}
\begin{algorithm}
\caption{Insert in a skip list}
\begin{algorithmic}
\INPUT Skip list, new key $x$
\STATE search for $x$, remembering in each list $L_i$ the last node $p_i$ visited
\STATE splice $x$ into $L_0$ after $p_0$; $i\gets0$
\WHILE{a fair coin comes up heads}
    \STATE $i\gets i+1$
    \IF{$L_i$ does not exist}
        \STATE create $L_i$: a sentinel above the one of $L_{i-1}$
        \STATE $p_i\gets$ that sentinel, now the top one
    \ENDIF
    \STATE splice $x$ into $L_i$ after $p_i$, pointing down to its copy in $L_{i-1}$
\ENDWHILE
\end{algorithmic}
\end{algorithm}
```

For deletion, search for the last key *smaller* than $x$ in each list:

```{=latex}
\begin{algorithm}
\caption{Delete from a skip list}
\begin{algorithmic}
\INPUT Skip list, key $x$
\STATE $p\gets$ the sentinel of the top list
\WHILE{$p$ is not none}
    \WHILE{$p.\mathrm{next}$ is not none and $p.\mathrm{next}.\mathrm{key}<x$}
        \STATE $p\gets p.\mathrm{next}$
    \ENDWHILE
    \IF{$p.\mathrm{next}$ is not none and $p.\mathrm{next}.\mathrm{key}=x$}
        \STATE $p.\mathrm{next}\gets p.\mathrm{next}.\mathrm{next}$
    \ENDIF
    \STATE $p\gets p.\mathrm{down}$ \COMMENT{none below $L_0$}
\ENDWHILE
\WHILE{the top list is not $L_0$ and has no key}
    \STATE remove the top list
\ENDWHILE
\end{algorithmic}
\end{algorithm}
```

::: {#fig-skip-lists-3 .animation}
Inserting $7$ with the coins heads, heads, tails: the node enters $L_0$, $L_1$ and $L_2$, each after the node $p_i$ the search remembered.
:::


::: {#lem-skip-list-levels .lemma name="Few levels"}

For every constant $c\ge1$, a skip list with $n$ keys has at most $(c+1)\log_2n$ non-empty lists above $L_0$ with probability at least $1-1/n^c$.

:::

::: {.proof}

1. A given key reaches $L_k$ only if its first $k$ coin tosses are heads, with probability $2^{-k}$.

2. There are more than $(c+1)\log_2n$ lists above $L_0$ only if $L_k$ holds a key for the first integer $k>(c+1)\log_2n$. By the union bound (@thm-union-bound) over the $n$ keys, this has probability at most $n2^{-k}\le n\cdot n^{-(c+1)}=n^{-c}$.

:::

::: {#thm-skip-list-search .theorem name="Search in $O(\log n)$ with high probability"}

For every constant $c\ge1$, a search in a skip list with $n\ge2$ keys makes at most $10(c+1)\log_2n$ moves, right or down, with probability at least $1-2/n^c$.

:::

::: {.proof}

The idea: read the search path backwards, where each step is decided by one coin.

1. Start at the node of $L_0$ where the search ended and walk back to the top sentinel. At a node that holds a key the walk goes *up* if the key was promoted, and *left* otherwise. The walk only now looks at that coin, so each such step is up with probability $\frac12$, independently of the steps before.

2. At a sentinel the walk goes up without a coin. By @lem-skip-list-levels, with probability at least $1-1/n^c$ there are at most $h=(c+1)\log_2n$ lists above $L_0$, and then the walk goes up at most $h$ times in all.

3. Let $m=\lceil8(c+1)\log_2n\rceil$. If the walk uses more than $m$ coins while going up at most $h\le m/8$ times, then $m$ fair coins showed at most $m/8$ heads, that is, at least $m/2+3m/8$ tails.

4. By @thm-hoeffding-inequality with $b_i-a_i=1$, that has probability at most
   $$e^{-2(3m/8)^2/m}=e^{-9m/32}\le e^{-\frac94(c+1)\log_2n}\le n^{-c}.$$

5. Outside both bad events the walk has at most $m$ coin steps and $h$ steps at sentinels, fewer than $8(c+1)\log_2n+1+(c+1)\log_2n\le10(c+1)\log_2n$ moves.

:::

*Every search at once.* The path depends only on which node of $L_0$ it ends at, so there are only $n+1$ different searches. Apply the theorem with $c+1$ in place of $c$ and take the union bound over these $n+1$ paths: with probability at least $1-4/n^c$, every search makes at most $10(c+2)\log_2n$ moves.

*Expected time.* A search makes $O(\log n)$ moves in expectation. Let $\ell=\lceil\log_2n\rceil$ and count the moves of the backward walk:

1. Up: one per list above $L_0$. The number of such lists exceeds $k$ only if $L_{k+1}$ holds a key, so its expectation is at most $\sum_{k\ge0}\min(1,n2^{-(k+1)})\le\ell+1$.

2. Left in $L_0,\dots,L_\ell$: in one list the walk goes left until a promoted key or the sentinel, so it makes $k$ or more left moves with probability at most $2^{-k}$, expected at most $1$. That is at most $\ell+1$ in all.

3. Left above $L_\ell$: at most the number of keys there, with expectation at most $\sum_{i>\ell}n2^{-i}=n2^{-\ell}\le1$.

Unlike a balanced tree, a skip list needs no rebalancing: its shape depends only on coin tosses, not on the order of insertions.
