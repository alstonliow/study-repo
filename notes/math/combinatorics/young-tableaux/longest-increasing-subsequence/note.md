---
title: "Increasing Subsequences and Schensted's Theorem"
sources: [mit18212-4, mit18212-5]
requires: [math/combinatorics/young-tableaux/schensted-correspondence, math/combinatorics/permutations-and-statistics/pattern-avoidance]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 4-5, in our own wording; proofs written out in steps. The column statement is an exercise in the lecture; Greene's theorem is stated in a later note. -->

::: {#def-basic-subsequence .definition name="Basic subsequences"}

Let $w\in S_n$. While the insertion tableau $P$ of $w$ is built, each entry $w_k$ is first inserted into row $1$ and lands in some column $j$ (possibly bumping an entry). The *$j$-th basic subsequence* $B_j$ is the subsequence of $w$ formed by all entries that landed in column $j$ of row $1$, in the order of insertion.

:::

::: {#exm-basic-subsequence .example name="Basic subsequences"}

For $w=(3,5,2,4,7,1,6)$ (@exm-schensted): $B_1=(3,2,1)$, $B_2=(5,4)$, $B_3=(7,6)$. The final first row $1\,4\,6$ consists of the last entries of $B_1,B_2,B_3$.

:::

::: {#lem-basic-decreasing .lemma name="Basic subsequences are decreasing"}

Each $B_j$ is a decreasing sequence.

:::

::: {.proof}

An entry $x$ landing in column $j$ of row $1$ either is appended there (so $B_j$ starts with $x$) or bumps the current entry $y>x$ of that box. In the second case $x<y$, and $y$ is the previous member of $B_j$. $\blacksquare$

:::

::: {#lem-basic-chain .lemma name="Each entry has a smaller one to its left in the previous basic subsequence"}

For $j\ge2$ and $x\in B_j$ there is $y\in B_{j-1}$ with $y<x$ appearing before $x$ in $w$.

:::

::: {.proof}

When $x$ is inserted into row $1$ and lands in column $j\ge2$, the entry in column $j-1$ is smaller than $x$ (rows increase). That entry landed there earlier, so it belongs to $B_{j-1}$ and precedes $x$ in $w$. $\blacksquare$

:::

::: {#thm-schensted-lis .theorem name="Schensted's theorem"}

The length of the longest increasing subsequence of $w$ is $\lambda_1$, the length of the first row of the Schensted shape of $w$.

:::

::: {.proof}

1. The number of columns ever used in row $1$ is the final length $\lambda_1$ of that row (row $1$ never shrinks), so there are exactly $\lambda_1$ basic subsequences, and every entry of $w$ lies in exactly one of them.

2. *Upper bound.* An increasing subsequence takes at most one entry from each decreasing sequence $B_j$ (@lem-basic-decreasing), so its length is at most $\lambda_1$.

3. *Attained.* Take any $x_{\lambda_1}\in B_{\lambda_1}$. By @lem-basic-chain there are $x_{\lambda_1-1}\in B_{\lambda_1-1}$ before it and smaller, then $x_{\lambda_1-2}$, and so on down to $B_1$. Then $x_1<x_2<\dots<x_{\lambda_1}$ is increasing, with positions increasing, of length $\lambda_1$. $\blacksquare$

:::

::: {#exm-schensted-lis .example name="Longest increasing subsequence"}

For $w=(3,5,2,4,7,1,6)$ the shape is $(3,3,1)$ and $\lambda_1=3$: the longest increasing subsequences have length $3$, for instance $3,5,7$ or $2,4,7$.

:::

::: {#fig-longest-increasing-subsequence-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[gridline] (0.45,0.23) -- (0.45,3.38);
\draw[gridline] (0.23,0.45) -- (3.38,0.45);
\draw[gridline] (0.90,0.23) -- (0.90,3.38);
\draw[gridline] (0.23,0.90) -- (3.38,0.90);
\draw[gridline] (1.35,0.23) -- (1.35,3.38);
\draw[gridline] (0.23,1.35) -- (3.38,1.35);
\draw[gridline] (1.80,0.23) -- (1.80,3.38);
\draw[gridline] (0.23,1.80) -- (3.38,1.80);
\draw[gridline] (2.25,0.23) -- (2.25,3.38);
\draw[gridline] (0.23,2.25) -- (3.38,2.25);
\draw[gridline] (2.70,0.23) -- (2.70,3.38);
\draw[gridline] (0.23,2.70) -- (3.38,2.70);
\draw[gridline] (3.15,0.23) -- (3.15,3.38);
\draw[gridline] (0.23,3.15) -- (3.38,3.15);
\draw[hl] (0.45,1.35) -- (0.90,2.25);
\draw[hl] (0.90,2.25) -- (2.25,3.15);
\node[hl dot] at (0.45,1.35) {};
\node[hl dot] at (0.90,2.25) {};
\node[dot] at (1.35,0.90) {};
\node[dot] at (1.80,1.80) {};
\node[hl dot] at (2.25,3.15) {};
\node[dot] at (2.70,0.45) {};
\node[dot] at (3.15,2.70) {};
\end{tikzpicture}
\end{center}
```

The permutation $(3,5,2,4,7,1,6)$ with the increasing subsequence $3,5,7$ highlighted. It has length $3=\lambda_1$ for the Schensted shape $\lambda=(3,3,1)$.

:::

::: {#rmk-schensted-columns .remark name="The first column"}

Dually, the length $\lambda'_1$ of the first column is the length of the longest decreasing subsequence of $w$ (an exercise in the lecture; not proved here). For $w$ above, $\lambda'_1=3$, e.g. $5,4,1$.

:::

::: {#cor-123-avoiding .corollary name="123-avoiding permutations"}

The number of permutations of $[n]$ avoiding $123$ is $C_n$.

:::

::: {.proof}

1. $w$ avoids $123$ iff its longest increasing subsequence has length $\le2$, iff the Schensted shape $\lambda$ has $\lambda_1\le2$ (@thm-schensted-lis), i.e. at most two columns.

2. By @thm-schensted such $w$ correspond to pairs $(P,Q)$ of SYT of the same shape $\lambda$ with at most two columns. Rotate $Q$ by $180^\circ$ and replace each entry $k$ by $2n+1-k$; place the result next to $P$ so as to fill the complement of $\lambda$ inside the $n\times2$ rectangle. (If $\lambda$ has columns of length $c_1\ge c_2$, then $c_1+c_2=n$ and the complement has the shape of $\lambda$ rotated.)

3. The glued filling uses $1,\dots,2n$ once each. Rows and columns increase: inside $P$ and inside the rotated $Q$ by construction, and between them because entries of $P$ are at most $n$ and entries of the rotated $Q$ are greater than $n$.

4. Conversely, in an SYT of the $n\times2$ rectangle the entries $1,\dots,n$ occupy a diagram $\lambda$ with at most two columns and the entries $n+1,\dots,2n$ fill the complement; undoing the rotation gives a pair $(P,Q)$.

5. Hence the number of $123$-avoiders equals $f^{(2^n)}=f^{(n,n)}=C_n$, by @prp-syt-recurrence and @thm-syt-two-rows. $\blacksquare$

:::
