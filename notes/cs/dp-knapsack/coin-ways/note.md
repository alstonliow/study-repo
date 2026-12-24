---
title: "Counting Coin Combinations and Sequences"
sources: []
requires: [cs/dp-knapsack/coin-change]
aliases: [cs/algorithm-design/coin-ways]   # old ids (moved)
status: draft
---

<!-- Split from cs/algorithm-design/coin-change on 2026-12-22 (one problem per note, SPEC §8.6); written 2026-11-26 for the CSES dynamic-programming problems, in our own wording. TODO: add a source. -->

With the coins and the target of @sec-cs-dp-knapsack-coin-change, how many ways are there to pay $x$? Counting ordered sequences and counting unordered combinations are two dynamic programs that differ only in their loop order.

::: {#def-coin-ways .definition name="Ordered and unordered counts"}

For $0\le s\le x$ let
$$
o(s)=\#\{\text{ordered sequences of coins with sum } s\},
$$
with $o(0)=1$ (the empty sequence). For *combinations* let $u_j(s)$ be the number of multisets with sum $s$ that use only the coins $c_1,\dots,c_j$.

:::

::: {#thm-coin-ways .theorem name="Counting recurrences"}

For $s\ge1$,

$$
o(s)=\sum_{c_i\le s}o(s-c_i),
$$

and $u_0(0)=1$, $u_0(s)=0$ for $s>0$, $u_j(s)=u_{j-1}(s)+u_j(s-c_j)$ for $c_j\le s$ (and $u_j(s)=u_{j-1}(s)$ otherwise). Each table is filled in $O(kx)$ time.

:::

::: {.proof}

1. *Ordered sequences.* Classify the nonempty ordered sequences with sum $s$ by their last element $c_i$. Deleting it is a bijection with the sequences of sum $s-c_i$.

2. *Combinations.* A multiset over $c_1,\dots,c_j$ with sum $s$ either contains no coin $c_j$ (counted by $u_{j-1}(s)$), or contains at least one: removing one copy is a bijection with the multisets over $c_1,\dots,c_j$ with sum $s-c_j$.

3. *Time.* Each of the $x+1$ entries of $o$ takes $O(k)$ work, and each of the $k(x+1)$ entries of $u$ takes $O(1)$.

:::

::: {#exm-coin-ways-1 .example name="Coins 1, 3, 4 and target 6: the combination table"}

For the coins $1,3,4$ the rows $u_0,\dots,u_3$ for $s=0..6$ are $(1,0,0,0,0,0,0)$, $(1,1,1,1,1,1,1)$, $(1,1,1,2,2,2,3)$ and $(1,1,1,2,3,3,4)$, so $u_3(6)=4$. The ordered counts are $o=(1,1,1,2,4,6,9)$: the sum $4$ has $o(4)=4$ sequences ($1111$, $13$, $31$, $4$) but only $u_3(4)=3$ combinations, since $13$ and $31$ are one multiset.

:::

::: {#fig-coin-ways-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.9cm,y=0.9cm]
\foreach \r/\row in {0/{1,0,0,0,0,0,0},1/{1,1,1,1,1,1,1},2/{1,1,1,2,2,2,3},3/{1,1,1,2,3,3,4}} {
  \foreach \v [count=\s from 0] in \row {
    \draw[cell frame] (\s,-\r*0.8) rectangle +(0.9,0.6); \node[lab] at (\s+0.45,-\r*0.8+0.3) {$\v$};
  }
  \node[lab,anchor=east] at (-0.1,-\r*0.8+0.3) {$u_\r$};
}
\foreach \s in {0,...,6} {\node[lab,tick] at (\s+0.45,0.9) {$\s$};}
\draw[hl cell] (6,-2.4) rectangle +(0.9,0.6);
\end{tikzpicture}
\end{center}
```

@exm-coin-ways-1: the table $u_j(s)$ for the coins $1,3,4$, with $u_3(6)=4$ highlighted.

:::

```{=latex}
\begin{algorithm}
\caption{Ordered sequences}
\begin{algorithmic}
\INPUT Coins $c_1,\dots,c_k$ and a target $x$
\OUTPUT The number $o(x)$ of ordered sequences
\STATE $o(0)\gets1$
\FOR{$s=1$ to $x$}
    \STATE $o(s)\gets0$
    \FOR{$i=1$ to $k$}
        \IF{$c_i\le s$}
            \STATE $o(s)\gets o(s)+o(s-c_i)$
        \ENDIF
    \ENDFOR
\ENDFOR
\RETURN $o(x)$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-coin-ways-2 .animation}
The ordered counts $o(s)$ for the coins 1, 3 and 4 up to the sum 6: the sums outside, the coins inside, each cell the sum of the cells $s-c_i$.
:::

```{=latex}
\begin{algorithm}
\caption{Unordered combinations}
\begin{algorithmic}
\INPUT Coins $c_1,\dots,c_k$ and a target $x$
\OUTPUT The number $u_k(x)$ of multisets
\STATE $u_0(0)\gets1$; $u_0(s)\gets0$ for $s>0$
\FOR{$j=1$ to $k$}
    \FOR{$s=0$ to $x$}
        \STATE $u_j(s)\gets u_{j-1}(s)$
        \IF{$c_j\le s$}
            \STATE $u_j(s)\gets u_j(s)+u_j(s-c_j)$
        \ENDIF
    \ENDFOR
\ENDFOR
\RETURN $u_k(x)$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-coin-ways-3 .animation}
The table $u_j(s)$ of the unordered combinations for the coins 1, 3 and 4 up to the sum 6, row by row (the coins outside, the sums inside), with the ordered counts of the previous animation in the bottom row for comparison.
:::


The ordered count and the combination count differ only in the loop order. Looping over $s$ outside and coins inside counts sequences (every order of the same coins is counted); looping over coins outside and sums inside counts multisets, because each coin value is introduced once, in a fixed order. This is the same pattern as unbounded knapsack (@sec-cs-dp-knapsack-knapsack) with all values equal to $1$.

For the combinations one array $u$ is enough. Let $s$ run upwards. When $u(s)$ is updated it still holds $u_{j-1}(s)$, while $u(s-c_j)$ already holds $u_j(s-c_j)$, and the relation needs just these two. In C++ the step is `u[s] = (u[s] + u[s - c]) % M`, with the coins in the outer loop. The full table for $100$ coins and $x=10^6$ would take $400$ MB.
