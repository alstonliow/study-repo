---
title: "Coin Change"
sources: []
requires: [cs/algorithm-design/subproblem-design]
status: draft
---

<!-- Added 2026-11-26 for the CSES dynamic-programming problems, in our own wording. TODO: add a source. -->

Given coin values $c_1,\dots,c_k$ (positive integers, unlimited supply of each) and a target $x$, what is the fewest coins that sum to $x$? The questions of counting the ways to pay $x$ have almost the same dynamic program and are in @sec-cs-algorithm-design-coin-ways.

::: {#def-coin-change .definition name="Coin-change subproblems"}

For $0\le s\le x$ let
$$
m(s)=\min\{\text{number of coins with sum } s\},
$$
with $m(0)=0$, and $m(s)=\infty$ if no multiset of coins has sum $s$.

:::

::: {#thm-coin-change .theorem name="Coin-change recurrences"}

For $s\ge1$,

$$
m(s)=1+\min_{c_i\le s} m(s-c_i),
$$

and the table is filled in $O(kx)$ time.

:::

::: {.proof}

1. *Minimum.* In an optimal sequence for sum $s$ look at the last coin $c_i$. Removing it leaves a sequence for $s-c_i$ that must itself be optimal, otherwise replacing it would improve the whole. Conversely adding any coin $c_i\le s$ to an optimal solution for $s-c_i$ gives a solution for $s$.

2. *Time.* Each of the $x+1$ entries takes $O(k)$ work.

:::

::: {#exm-coin-change-1 .example name="Coins 1, 3, 4 and target 6"}

The minimum is $m(6)=2$ (as $3+3$). The ordered counts are $o=(1,1,1,2,4,6,9)$ for $s=0..6$: for instance $o(4)=o(3)+o(1)+o(0)=2+1+1=4$. Unordered, the sum $6$ can be formed as $1^6$, $1^3 3$, $3^2$, $1^2 4$, so $u_3(6)=4$.

:::

::: {#fig-coin-change-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.9cm,y=0.9cm]
\foreach \s/\m/\o in {0/0/1,1/1/1,2/2/1,3/1/2,4/1/4,5/2/6,6/2/9} {
  \draw[cell frame] (\s,0) rectangle +(0.9,0.6); \node[lab] at (\s+0.45,0.3) {$\m$};
  \draw[cell frame] (\s,-0.8) rectangle +(0.9,0.6); \node[lab] at (\s+0.45,-0.5) {$\o$};
  \node[lab,tick] at (\s+0.45,0.9) {$\s$};
}
\node[lab,anchor=east] at (-0.1,0.3) {$m(s)$};
\node[lab,anchor=east] at (-0.1,-0.5) {$o(s)$};
\draw[hl cell] (6,0) rectangle +(0.9,0.6);
\end{tikzpicture}
\end{center}
```

@exm-coin-change-1: the tables for coins $1,3,4$ up to $s=6$.

:::

```{=latex}
\begin{algorithm}
\caption{Fewest coins}
\begin{algorithmic}
\INPUT Coins $c_1,\dots,c_k$ and a target $x$
\OUTPUT $m(x)$ and one multiset of coins $S$
\STATE $m(0)\gets0$
\FOR{$s=1$ to $x$}
    \STATE $m(s)\gets1+\min\{m(s-c_i):c_i\le s\}$
\ENDFOR
\STATE $S\gets$ empty; $s\gets x$
\WHILE{$s>0$}
    \STATE choose $c_i\le s$ with $m(s)=1+m(s-c_i)$
    \STATE add $c_i$ to $S$; $s\gets s-c_i$
\ENDWHILE
\RETURN $m(x)$ and $S$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-coin-change-2 .animation}
The table of the fewest coins for the coins 1, 3 and 4, filled from the sum 0 up to 6, and the walk back from 6 that reads one best set of coins off.
:::

Unlimited supply makes this the unbounded variant of knapsack (@sec-cs-algorithm-design-knapsack) with all values equal to $1$.
