---
title: "0-1 Knapsack"
sources: [mit6006-18, mit6006r-18]
requires: [cs/dp-knapsack/subset-sum]
aliases: [cs/algorithm-design/knapsack]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 18 and Recitation 18, in our own wording; examples our own (checked by computation); proofs written out in steps. Split from cs/algorithm-design/pseudopolynomial-time on 2026-11-25 (one problem per note, SPEC §8.6). -->

Which items are worth the most if only a limited total size fits? The subproblems are those of subset sum (@exm-subset-sum), with a maximum in place of yes or no.

::: {#exm-knapsack .example name="0-1 knapsack"}

Items $i=0,\dots,n-1$ have integer sizes $s_i$ and values $v_i$, and a knapsack has capacity $S$. Choose items of total size at most $S$ and largest total value. With subproblems $x(i,c)$, the best value from items $i,\dots,n-1$ with capacity $c$:
$$x(i,c)=\max\bigl\{x(i+1,c),\ v_i+x(i+1,c-s_i)\ \text{(if }s_i\le c)\bigr\},$$
with $x(n,c)=0$. The answer is $x(0,S)$, in $O(nS)$ time. Rod cutting is the *unbounded* version, where each piece length may be used any number of times (relation $x(c)=\max(\{0\}\cup\{v_i+x(c-s_i):s_i\le c\})$, where $0$ stands for using nothing), and subset sum is the case $v_i=s_i$ with the question whether the value $S$ is reached.

:::

The relation is right by @prp-dp-relation. A choice from the items $i,\dots,n-1$ of total size at most $c$ leaves item $i$ out, or it contains item $i$, and then its other items have total size at most $c-s_i$. Conversely, each of these smaller choices gives a choice for $(i,c)$.

```{=latex}
\begin{algorithm}
\caption{0-1 knapsack}
\begin{algorithmic}
\INPUT Sizes $s_i$ and values $v_i$, $i=0,\dots,n-1$; capacity $S$
\OUTPUT The largest total value $x(0,S)$
\STATE $x(n,c)\gets0$ for $0\le c\le S$
\FOR{$i=n-1$ down to $0$}
    \FOR{$c=0$ to $S$}
        \STATE $x(i,c)\gets x(i+1,c)$
        \IF{$s_i\le c$}
            \STATE $x(i,c)\gets\max\{x(i,c),\ v_i+x(i+1,c-s_i)\}$
        \ENDIF
    \ENDFOR
\ENDFOR
\RETURN $x(0,S)$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-knapsack-1 .animation}
The knapsack table for four items and capacity 7: each cell chooses between skipping the item and taking it, and the walk back shows which items are taken.
:::

::: {#fig-pseudopolynomial-time-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.000,0.000) rectangle (0.550,0.550);
\node[lab] at (0.275,0.275) {$0$};
\draw[cell frame] (0.550,0.000) rectangle (1.100,0.550);
\node[lab] at (0.825,0.275) {$1$};
\draw[cell frame] (1.100,0.000) rectangle (1.650,0.550);
\node[lab] at (1.375,0.275) {$1$};
\draw[cell frame] (1.650,0.000) rectangle (2.200,0.550);
\node[lab] at (1.925,0.275) {$4$};
\draw[cell frame] (2.200,0.000) rectangle (2.750,0.550);
\node[lab] at (2.475,0.275) {$5$};
\draw[cell frame] (2.750,0.000) rectangle (3.300,0.550);
\node[lab] at (3.025,0.275) {$7$};
\draw[cell frame] (3.300,0.000) rectangle (3.850,0.550);
\node[lab] at (3.575,0.275) {$8$};
\draw[hl cell] (3.850,0.000) rectangle (4.400,0.550);
\node[lab] at (4.125,0.275) {$9$};
\node[lab,tick,anchor=east] at (-0.050,0.275) {$(1,1)$};
\draw[cell frame] (0.000,-0.550) rectangle (0.550,0.000);
\node[lab] at (0.275,-0.275) {$0$};
\draw[cell frame] (0.550,-0.550) rectangle (1.100,0.000);
\node[lab] at (0.825,-0.275) {$0$};
\draw[cell frame] (1.100,-0.550) rectangle (1.650,0.000);
\node[lab] at (1.375,-0.275) {$0$};
\draw[cell frame] (1.650,-0.550) rectangle (2.200,0.000);
\node[lab] at (1.925,-0.275) {$4$};
\draw[cell frame] (2.200,-0.550) rectangle (2.750,0.000);
\node[lab] at (2.475,-0.275) {$5$};
\draw[cell frame] (2.750,-0.550) rectangle (3.300,0.000);
\node[lab] at (3.025,-0.275) {$7$};
\draw[cell frame] (3.300,-0.550) rectangle (3.850,0.000);
\node[lab] at (3.575,-0.275) {$7$};
\draw[hl cell] (3.850,-0.550) rectangle (4.400,0.000);
\node[lab] at (4.125,-0.275) {$9$};
\node[lab,tick,anchor=east] at (-0.050,-0.275) {$(3,4)$};
\draw[cell frame] (0.000,-1.100) rectangle (0.550,-0.550);
\node[lab] at (0.275,-0.825) {$0$};
\draw[cell frame] (0.550,-1.100) rectangle (1.100,-0.550);
\node[lab] at (0.825,-0.825) {$0$};
\draw[cell frame] (1.100,-1.100) rectangle (1.650,-0.550);
\node[lab] at (1.375,-0.825) {$0$};
\draw[cell frame] (1.650,-1.100) rectangle (2.200,-0.550);
\node[lab] at (1.925,-0.825) {$0$};
\draw[hl cell] (2.200,-1.100) rectangle (2.750,-0.550);
\node[lab] at (2.475,-0.825) {$5$};
\draw[cell frame] (2.750,-1.100) rectangle (3.300,-0.550);
\node[lab] at (3.025,-0.825) {$7$};
\draw[cell frame] (3.300,-1.100) rectangle (3.850,-0.550);
\node[lab] at (3.575,-0.825) {$7$};
\draw[cell frame] (3.850,-1.100) rectangle (4.400,-0.550);
\node[lab] at (4.125,-0.825) {$7$};
\node[lab,tick,anchor=east] at (-0.050,-0.825) {$(4,5)$};
\draw[hl cell] (0.000,-1.650) rectangle (0.550,-1.100);
\node[lab] at (0.275,-1.375) {$0$};
\draw[cell frame] (0.550,-1.650) rectangle (1.100,-1.100);
\node[lab] at (0.825,-1.375) {$0$};
\draw[cell frame] (1.100,-1.650) rectangle (1.650,-1.100);
\node[lab] at (1.375,-1.375) {$0$};
\draw[cell frame] (1.650,-1.650) rectangle (2.200,-1.100);
\node[lab] at (1.925,-1.375) {$0$};
\draw[cell frame] (2.200,-1.650) rectangle (2.750,-1.100);
\node[lab] at (2.475,-1.375) {$0$};
\draw[cell frame] (2.750,-1.650) rectangle (3.300,-1.100);
\node[lab] at (3.025,-1.375) {$7$};
\draw[cell frame] (3.300,-1.650) rectangle (3.850,-1.100);
\node[lab] at (3.575,-1.375) {$7$};
\draw[cell frame] (3.850,-1.650) rectangle (4.400,-1.100);
\node[lab] at (4.125,-1.375) {$7$};
\node[lab,tick,anchor=east] at (-0.050,-1.375) {$(5,7)$};
\draw[hl cell] (0.000,-2.200) rectangle (0.550,-1.650);
\node[lab] at (0.275,-1.925) {$0$};
\draw[cell frame] (0.550,-2.200) rectangle (1.100,-1.650);
\node[lab] at (0.825,-1.925) {$0$};
\draw[cell frame] (1.100,-2.200) rectangle (1.650,-1.650);
\node[lab] at (1.375,-1.925) {$0$};
\draw[cell frame] (1.650,-2.200) rectangle (2.200,-1.650);
\node[lab] at (1.925,-1.925) {$0$};
\draw[cell frame] (2.200,-2.200) rectangle (2.750,-1.650);
\node[lab] at (2.475,-1.925) {$0$};
\draw[cell frame] (2.750,-2.200) rectangle (3.300,-1.650);
\node[lab] at (3.025,-1.925) {$0$};
\draw[cell frame] (3.300,-2.200) rectangle (3.850,-1.650);
\node[lab] at (3.575,-1.925) {$0$};
\draw[cell frame] (3.850,-2.200) rectangle (4.400,-1.650);
\node[lab] at (4.125,-1.925) {$0$};
\node[lab,tick,anchor=east] at (-0.050,-1.925) {$i=n$};
\node[lab,tick] at (0.275,0.730) {$0$};
\node[lab,tick] at (0.825,0.730) {$1$};
\node[lab,tick] at (1.375,0.730) {$2$};
\node[lab,tick] at (1.925,0.730) {$3$};
\node[lab,tick] at (2.475,0.730) {$4$};
\node[lab,tick] at (3.025,0.730) {$5$};
\node[lab,tick] at (3.575,0.730) {$6$};
\node[lab,tick] at (4.125,0.730) {$7$};
\end{tikzpicture}
\end{center}
```

The table $x(i,c)$ for items (size, value) $(1,1),(3,4),(4,5),(5,7)$ and capacity $S=7$ (row $i$, column $c$), filled from the bottom row $x(n,c)=0$. The answer is $x(0,7)=9$. The highlighted cells follow the choices: the first item is skipped, the items of sizes $3$ and $4$ are taken, and the last does not fit.

:::

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24); not in the 6.006 notes. TODO: add a source if one is integrated later. -->

Row $i$ of the table uses row $i+1$ only, and only at the same or smaller capacities.

::: {#prp-knapsack-one-row .proposition name="One row is enough"}

Let the sizes be positive. Keep one array $y(0),\dots,y(S)$, all $0$, and for $i=n-1$ down to $0$ set
$$y(c)\gets\max\{y(c),\ v_i+y(c-s_i)\}\qquad\text{for }c=S,S-1,\dots,s_i.$$
At the end $y(c)=x(0,c)$ for every $c$, in $O(nS)$ time and $O(S)$ space. If instead $c$ runs upwards, $c=s_i,\dots,S$, then $y(c)$ is the best value when each item may be used any number of times.

:::

::: {.proof}

1. *Downwards.* Suppose $y(c)=x(i+1,c)$ for all $c$ before item $i$. When $y(c)$ is updated, only cells above $c$ have changed, and $c-s_i<c$. So both cells read are still those of item $i+1$, and $y(c)$ becomes $x(i,c)$. A cell $c<s_i$ is not touched, and $x(i,c)=x(i+1,c)$ there. Induction on the number of items processed gives $y(c)=x(0,c)$.

2. *Upwards.* Let $y_0$ be the array before item $i$. We show by induction on $c$ that the new value is
$$y(c)=\max_{0\le k\le\lfloor c/s_i\rfloor}\bigl(y_0(c-ks_i)+kv_i\bigr).$$
For $c<s_i$ the cell is unchanged. For $c\ge s_i$, $y(c-s_i)$ already holds its new value when $y(c)$ is updated, so
$$\begin{aligned}y(c)&=\max\Bigl\{y_0(c),\ v_i+\max_{k\ge0}\bigl(y_0(c-s_i-ks_i)+kv_i\bigr)\Bigr\}\\&=\max_{k\ge0}\bigl(y_0(c-ks_i)+kv_i\bigr).\end{aligned}$$

3. So each item adds any number of copies of itself to the best choice from the items before it.

:::

One row gives the value only. To list the chosen items keep the table, or one bit per pair $(i,c)$ telling whether item $i$ was taken.

With two limits, such as size and weight, the array has two indices $y(c,d)$, and both run downwards. A capacity above the total size of all items can be lowered to that total before the loops start.

## Limited copies

If item $i$ may be used up to $k_i$ times, writing it down $k_i$ times takes $O(S\sum_ik_i)$ time. Bundles of $1,2,4,\dots$ copies do the same with far fewer items.

::: {#prp-knapsack-bounded .proposition name="Copies in bundles"}

An item of size $s$ and value $v$ may be used at most $k\ge1$ times. Let $r$ be the largest integer with $2^r-1\le k$. Replace the item by bundles of $1,2,4,\dots,2^{r-1}$ copies and one bundle of $q=k-(2^r-1)$ copies (none if $q=0$). A bundle of $b$ copies is one item of size $bs$ and value $bv$, used at most once. The best value for every capacity stays the same, and there are at most $1+\log_2(k+1)$ bundles.

:::

::: {.proof}

1. *Not more than allowed.* All bundles together contain $2^r-1+q=k$ copies.

2. *Every number is possible.* The first $r$ bundles give every number of copies from $0$ to $2^r-1$, by binary representation. Together with the last bundle they give every number from $q$ to $k$. By the choice of $r$, $k<2^{r+1}-1$, so $q<2^r$. Hence the two ranges leave no gap between $0$ and $k$.

3. *Number of bundles.* It is at most $r+1$, and $2^r\le k+1$.

:::

For $k=13$ the bundles have $1,2,4$ and $6$ copies. With one row per bundle the time is $O(S\sum_i\log(k_i+1))$.
