---
title: "Coin Change"
sources: []
requires: [cs/algorithm-design/subproblem-design]
aliases: [cs/algorithm-design/coin-change]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 for the CSES dynamic-programming problems, in our own wording. TODO: add a source. -->

Given coin values $c_1,\dots,c_k$ (positive integers, unlimited supply of each) and a target $x$, what is the fewest coins that sum to $x$? The questions of counting the ways to pay $x$ have almost the same dynamic program and are in @sec-cs-dp-knapsack-coin-ways.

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
m(s)=\min\bigl(\{1+m(s-c_i):c_i\le s\}\cup\{\infty\}\bigr),
$$

and the table is filled in $O(kx)$ time.

:::

::: {.proof}

1. *Minimum.* Pay the coins one after another, and let the choice be the last coin $c_i$, which counts $1$. Any payment of $s-c_i$ followed by $c_i$ is a payment of $s$, and every payment of $s\ge1$ has a last coin $c_i\le s$. So the relation is right by @prp-dp-relation. If no coin leads to a sum that can be paid, $m(s)=\infty$.

2. *Time.* Each of the $x+1$ entries takes $O(k)$ work.

:::

::: {#exm-coin-change-1 .example name="Coins 1, 3, 4 and target 6"}

For $s=0,\dots,6$ the table is $m=(0,1,2,1,1,2,2)$. For instance $m(6)=1+\min\{m(5),m(3),m(2)\}=1+\min\{2,1,2\}=2$, from $3+3$. Taking the largest coin first gives $4+1+1$, three coins, so this greedy rule fails.

:::

::: {#fig-coin-change-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.9cm,y=0.9cm]
\foreach \s/\m in {0/0,1/1,2/2,3/1,4/1,5/2,6/2} {
  \draw[cell frame] (\s,0) rectangle +(0.9,0.6); \node[lab] at (\s+0.45,0.3) {$\m$};
  \node[lab,tick] at (\s+0.45,0.9) {$\s$};
}
\node[lab,anchor=east] at (-0.1,0.3) {$m(s)$};
\draw[hl cell] (6,0) rectangle +(0.9,0.6);
\end{tikzpicture}
\end{center}
```

@exm-coin-change-1: the table $m(s)$ for the coins $1,3,4$ up to $s=6$.

:::

```{=latex}
\begin{algorithm}
\caption{Fewest coins}
\begin{algorithmic}
\INPUT Coins $c_1,\dots,c_k$ and a target $x$
\OUTPUT $m(x)$ and one multiset of coins $S$, or "impossible"
\STATE $m(0)\gets0$
\FOR{$s=1$ to $x$}
    \STATE $m(s)\gets\min(\{1+m(s-c_i):c_i\le s\}\cup\{\infty\})$
\ENDFOR
\IF{$m(x)=\infty$}
    \RETURN "impossible"
\ENDIF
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

In a program $\infty$ is a large number that may still grow by $1$, such as `1e9` in an `int`. For the *most* coins with sum $s$, take the maximum instead, and let $-\infty$ mark the sums that cannot be paid: with $0$ in its place an impossible sum would look like a payment without coins.

Unlimited supply makes this the unbounded variant of knapsack (@sec-cs-dp-knapsack-knapsack) with all values equal to $1$.
