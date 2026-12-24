---
title: "Greedy Exchange Arguments"
sources: []
requires: [cs/greedy/greedy-algorithms]
aliases: [cs/algorithm-patterns/greedy-exchange]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

In which order should items be taken? Compare two neighbours. If swapping them never hurts whenever they disagree with some rule, then sorting by the rule is optimal.

## Finding the order

::: {#prp-exchange-argument .proposition name="Exchange argument"}

Every arrangement of $n$ items has a cost, and $\prec$ is a strict weak order on the items (@def-strict-weak-order). Suppose that in every arrangement, swapping two neighbours $x,y$ ($x$ directly before $y$) does not raise the cost unless $x\prec y$. Then every arrangement sorted by $\prec$ has the least cost.

:::

::: {.proof}

1. Let $\sigma$ be sorted and let $\pi$ be an arrangement of least cost. If $\pi\ne\sigma$, some neighbours $x,y$ of $\pi$ stand in the other order in $\sigma$.

2. Since $\sigma$ is sorted and has $y$ before $x$, $x\prec y$ is false. So swapping $x$ and $y$ in $\pi$ does not raise the cost.

3. The swap reduces the number of pairs that $\pi$ and $\sigma$ order differently by one. After finitely many swaps $\pi$ has become $\sigma$, still with the least cost.

:::

The proposition also shows how to *find* the rule: write down the cost of two neighbours in both orders and see what decides between them.

::: {#exm-greedy-exchange-order .example name="Jobs with weights"}

One machine runs $n$ jobs one after another. Job $x$ takes time $t_x>0$ and has weight $w_x>0$, and if it ends at time $C_x$ it costs $w_xC_x$. Find the order with the least total cost.

1. Let $x$ and $y$ be neighbours that start at time $S$. All other jobs end at the same times in both orders. The two jobs cost
$$\begin{aligned}
x\text{ first:}\quad&w_x(S+t_x)+w_y(S+t_x+t_y),\\
y\text{ first:}\quad&w_y(S+t_y)+w_x(S+t_y+t_x).
\end{aligned}$$
2. The second minus the first is $w_xt_y-w_yt_x$. So swapping $x,y$ does not raise the cost unless $w_xt_y>w_yt_x$, that is, unless $t_x/w_x<t_y/w_y$.
3. The rule: sort by $t/w$, smallest first. In a program compare $t_xw_y<t_yw_x$ in `long long` instead of dividing.
4. For the jobs $(t,w)=(3,1),(1,2),(2,2)$ the ratios are $3,\frac12,1$. The order $2,3,1$ ends the jobs at times $1,3,6$ and costs $2\cdot1+2\cdot3+1\cdot6=14$. The order $1,2,3$ costs $3+8+12=23$.

:::

Here every item has a key of its own, the ratio, so the comparison is a strict weak order. If the comparison of two neighbours cannot be written with one key per item, prove that it is a strict weak order before giving it to `std::sort`.

## Choosing and pairing

The idea also helps when items are chosen or paired rather than put in order: show that a change towards the greedy choice never hurts. Or find a bound that no solution can beat, and then a solution that reaches it.

::: {#prp-median-sum-distances .proposition name="The median minimises the sum of distances"}

Let $x_1\le x_2\le\dots\le x_n$ be real numbers. The sum
$$f(t)=\sum_{i=1}^n\lvert t-x_i\rvert$$
is smallest at the median $t=x_{\lceil n/2\rceil}$.

:::

::: {.proof}

1. Pair $x_i$ with $x_{n+1-i}$ for $i\le n/2$. By the triangle inequality
$$\begin{aligned}
&\lvert t-x_i\rvert+\lvert t-x_{n+1-i}\rvert\\
&\qquad\ge x_{n+1-i}-x_i,
\end{aligned}$$
with equality when $x_i\le t\le x_{n+1-i}$.

2. For odd $n$ one point $x_{(n+1)/2}$ is left over; it adds $\lvert t-x_{(n+1)/2}\rvert\ge0$, with equality at $t=x_{(n+1)/2}$.

3. The median lies in every interval $[x_i,x_{n+1-i}]$ of step 1, and for odd $n$ it is the point left over. So all these bounds are attained at once at the median.

:::

::: {#exm-exchange-coins .example name="Moving surplus along a line"}

Given a line of $n$ cells with $a_i$ coins and target $b_i$ with equal totals, the number of single-step coin moves is $\sum_i|P_i|$ where $P_i=\sum_{j\le i}(a_j-b_j)$. Any solution must move at least $|P_i|$ coins across the border between cells $i$ and $i+1$, and moving the surplus in one direction without back-and-forth meets this bound. The same prefix-sum form solves food-division style problems. On a cycle, cells $n$ and $1$ are neighbours too: if $-t$ coins cross from $n$ to $1$ (a negative number counts coins going the other way), then $P_i-t$ coins cross from $i$ to $i+1$, so the fewest moves is $\min_t\sum_i|P_i-t|$, reached at a median of the $P_i$ (@prp-median-sum-distances).

:::

::: {#exm-exchange-pairs .example name="Assigning two kinds of workers"}

Send $n$ people to two groups $A$ and $B$ of fixed sizes, where person $i$ costs $a_i$ in $A$ and $b_i$ in $B$. Sort by $a_i-b_i$: the people with the smallest differences go to $A$, the others to $B$. If an optimal solution sent $x$ to group A and $y$ to group B with $a_x-b_x>a_y-b_y$, swapping them changes the cost by $(a_y-b_y)-(a_x-b_x)<0$, a contradiction; the claim follows.

If there are more people than places, sort by $a_i-b_i$ again. By the same swap, some best solution has everyone sent to $A$ before everyone sent to $B$ in this order. So try every place to cut the list: take the cheapest people for $A$ from the left part and the cheapest for $B$ from the right part. The sum of the $k$ smallest costs of every beginning of the list is kept with a heap (@sec-cs-heaps-heap-techniques).

:::

::: {#prp-pairing-different-groups .proposition name="Pairing items of different groups"}

Groups have $c_1,\dots,c_m\ge0$ items. All items can be split into pairs, each with two items from different groups, if and only if the sum $S=c_1+\dots+c_m$ is even and no $c_i$ is larger than $S/2$.

:::

::: {.proof}

1. *Necessary.* Every pair uses two items. Every item of group $i$ needs a partner outside the group, so $c_i\le S-c_i$.

2. *Sufficient.* If $S>0$, pair an item of a largest group with an item of a second largest one, and show that the condition still holds for $S-2$. The two groups had at most $S/2$ items and now have at most $S/2-1$.

3. A third group has $c\le S/3$ items, since two groups are at least as large. For $S\ge6$ this is at most $S/2-1$. For $S=2$ and $S=4$ it gives $c\le0$ and $c\le1$, which is $S/2-1$ again. Repeat until $S=0$.

:::

::: {#prp-interval-scheduling-servers .proposition name="Intervals on several servers"}

Each of $k$ servers can run one job at a time, and job $i$ needs a server during $[a_i,b_i)$ with $a_i<b_i$. To accept as many jobs as possible, go through the jobs in order of their *end*. Accept a job if some server is free from $a_i$ on, and give it to the one of these that became free *last*.

:::

::: {.proof}

1. Consider the first job $i$ that the greedy algorithm and a best schedule $O$ treat differently. We change $O$ so that they agree on $i$ too and $O$ keeps its number of jobs. Repeating this gives the claim. Every job after $i$ ends at $b_i$ or later.

2. If no server is free from $a_i$ on, $O$ cannot accept $i$ either. So the greedy algorithm accepts $i$ and gives it to a server $s$.

3. *$O$ rejects $i$.* If $O$ gives $s$ a later job, replace the first of these by $i$. It ended at $b_i$ or later, so the jobs that follow it on $s$ still fit. If $s$ gets no later job, add $i$.

4. *$O$ gives $i$ to another server $t$.* Server $t$ became free no later than $s$. Exchange everything that $s$ and $t$ do from here on. Now $i$ is on $s$, and the later jobs of $s$ fit on $t$, which was free even earlier.

:::

Keep the times at which the servers become free in a `std::multiset`. For the job $[a,b)$, `upper_bound(a)` is the first time that is too late. The entry before it, if there is one, is the server to take: remove it and insert $b$. For $k=1$ this is the algorithm of @thm-earliest-finish.

Check a greedy rule against brute force on small inputs before relying on it: a wrong rule usually fails there.
