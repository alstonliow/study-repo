---
title: "Greedy Algorithms: Interval Scheduling"
sources: [mit6046-1, mit6046r-6, clrs3e-16]
requires: [cs/algorithm-design/recursive-algorithms]
aliases: [cs/algorithm-design/greedy-algorithms, cs/algorithm-patterns/greedy-algorithms]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lecture 1 and Recitation 6, in our own wording; proofs written out in steps. On 2026-11-25 the weighted version moved to its own note (one problem per note, SPEC §8.6). -->

A *greedy* algorithm builds a solution one choice at a time, each time taking the choice that looks best now and never undoing it. It is fast and simple, but correct only for problems with the right structure, and the proof is the hard part. The usual proof shows that some optimal solution agrees with each greedy choice (an *exchange argument*), or that greedy *stays ahead* of every other solution.

## Interval scheduling

::: {#def-interval-scheduling .definition name="Interval scheduling"}

Requests $1,\dots,n$ each ask for a resource during $[s(i),f(i))$, with $s(i)<f(i)$. Two requests are *compatible* if their intervals do not overlap. Find a largest set of pairwise compatible requests.

:::

Several natural greedy rules fail:

| rule | requests | the rule finds | largest |
|---|---|---|---|
| shortest first | $[0,5),[4,7),[6,11)$ | $[4,7)$: $1$ | $2$ |
| earliest start first | $[0,10),[1,2),[3,4)$ | $[0,10)$: $1$ | $2$ |
| fewest conflicts first | $[0,2),[2,4),[4,6),[6,8),[3,5)$ and three copies each of $[1,3)$ and $[5,7)$ | $[3,5)$ first: $3$ | $4$ |

The right rule is to finish as early as possible, because this leaves the most time for the others.

::: {#def-earliest-finish .definition name="Earliest-finish-time-first"}

Repeat: choose the request with the earliest finishing time, add it to the schedule, and delete every request incompatible with it; stop when no request is left. After sorting by finishing time this takes $O(n\log n)$ time.

:::

```{=latex}
\begin{algorithm}
\caption{Earliest-finish-time-first}
\begin{algorithmic}
\INPUT Requests $[s(i),f(i))$, $i=1,\dots,n$
\OUTPUT A largest set $R$ of compatible requests
\STATE sort the requests so that $f(1)\le\dots\le f(n)$
\STATE $R\gets\emptyset$; $t\gets-\infty$ \COMMENT{finishing time of the last chosen request}
\FOR{$i=1$ to $n$}
    \IF{$s(i)\ge t$}
        \STATE $R\gets R\cup\{i\}$; $t\gets f(i)$
    \ENDIF
\ENDFOR
\RETURN $R$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-greedy-algorithms-2 .animation}
The eight requests of @fig-greedy-algorithms-1, sorted by finishing time; each request in turn is taken if it starts at or after the last finishing time, and skipped otherwise.
:::

The rule is run on an eleven-request instance in @exm-earliest-finish-eleven.

::: {#thm-earliest-finish .theorem name="Earliest finish is optimal"}

Earliest-finish-time-first returns a largest set of compatible requests.

:::

::: {.proof}

1. Let the greedy choices be $i_1,i_2,\dots,i_k$ in order and let $j_1,j_2,\dots,j_m$ be any compatible set, sorted by finishing time. We show by induction on $r$ that $f(i_r)\le f(j_r)$ for all $r\le\min(k,m)$ ("greedy stays ahead").

2. For $r=1$, greedy picks the request that finishes first of all, so $f(i_1)\le f(j_1)$.

3. Suppose $f(i_{r-1})\le f(j_{r-1})$. Then $s(j_r)\ge f(j_{r-1})\ge f(i_{r-1})$, so $j_r$ is compatible with $i_1,\dots,i_{r-1}$ and was still available when greedy chose $i_r$. Greedy chose the earliest-finishing available request, so $f(i_r)\le f(j_r)$.

4. If $m>k$, then $j_{k+1}$ starts after $f(j_k)\ge f(i_k)$, so it was still available after greedy's last choice, and greedy would not have stopped. Hence $m\le k$.

:::

::: {#fig-greedy-algorithms-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.55cm,y=0.42cm]
\foreach \s/\f/\y/\c in {0/6/0/box, 1/4/1/hl box, 3/5/2/box, 3/8/3/box, 4/7/4/hl box, 5/9/5/box, 6/10/6/box, 8/11/7/hl box} {
  \draw[\c] (\s,-\y) rectangle (\f,-\y-0.7);
}
\draw[faint] (0,-8.3) -- (12,-8.3);
\foreach \t in {0,2,...,12} \node[lab,tick] at (\t,-8.8) {\t};
\end{tikzpicture}
\end{center}
```

Eight requests drawn as intervals in time. Earliest finish first picks $[1,4)$, then the earliest-finishing request starting at or after $4$, namely $[4,7)$, then $[8,11)$ (highlighted): three requests, which is the maximum.

:::

## Covering from the left

::: {#prp-greedy-covering .proposition name="Covering points by intervals of one length"}

Points $x_1\le\dots\le x_n$ on a line are to be covered by as few closed intervals of length $L$ as possible. Repeatedly placing an interval with its left end at the leftmost uncovered point is optimal.

:::

::: {.proof}

1. Let greedy place intervals starting at $g_1<g_2<\dots<g_k$. Each $g_r$ is one of the points, and $g_{r+1}>g_r+L$, since $g_{r+1}$ was not covered.

2. So no interval of length $L$ contains two of the points $g_1,\dots,g_k$, and every cover needs at least $k$ intervals.

:::

The same idea works when the reach changes from place to place. In the *jump game* one stands at position $0$ of an array $a_0,\dots,a_{n-1}$ of numbers $\ge0$. From position $i$ one may jump to any of $i+1,\dots,i+a_i$. What is the fewest jumps to the last position?

Let $R_j$ be the farthest position reachable with at most $j$ jumps, so $R_0=0$. All positions before $R_j$ are reachable with at most $j$ jumps too, because a jump may always be shortened. One more jump may start at any of them, so
$$R_{j+1}=\max_{0\le i\le R_j}(i+a_i),$$
and one pass over the array computes all $R_j$. The answer is the first $j$ with $R_j\ge n-1$. If $R_{j+1}\le R_j<n-1$, the last position cannot be reached.

For $a=2,3,1,1,4$ we get $R_1=0+2=2$ and $R_2=\max(0+2,1+3,2+1)=4=n-1$: two jumps, by way of position $1$.

::: {#prp-greedy-reachable-sums .proposition name="Smallest sum that cannot be made"}

Take positive integers $c_1\le\dots\le c_n$ in this order, with $R=0$ at the start. While the next number satisfies $c_i\le R+1$, add it to $R$. At the end, $R+1$ is the smallest positive integer that is not a sum of some of the numbers, each used at most once.

:::

::: {.proof}

1. *Invariant:* the sums of the numbers used so far are exactly $0,1,\dots,R$. This holds at the start.

2. If $c_i\le R+1$, the sums that use $c_i$ are $c_i,\dots,R+c_i$. Together with $0,\dots,R$ they leave no gap, so they are $0,\dots,R+c_i$.

3. If $c_i>R+1$, or if no number is left, then $R+1$ cannot be made: the numbers used so far reach only $R$, and every other number is larger than $R+1$.

:::

For $1,2,2,7,9$ the values of $R$ are $1,3,5$. Since $7>6$, the answer is $6$.

## Weighted interval scheduling

If each request has a weight and we want the compatible set of largest total weight, no greedy rule works, but dynamic programming does, in $O(n\log n)$ time (@sec-cs-greedy-weighted-interval-scheduling).

## Scheduling to minimise total completion time

::: {#prp-shortest-processing-time .proposition name="Shortest processing time first"}

One machine must run $n$ jobs with processing times $t_1,\dots,t_n$, one after the other. If job $i$ completes at time $C_i$, the sum $\sum_iC_i$ (equivalently the average waiting time) is minimised by running the jobs in increasing order of $t_i$.

:::

::: {.proof}

1. If jobs run in the order $\pi(1),\dots,\pi(n)$, then $\sum_iC_i=\sum_{r=1}^n(n-r+1)\,t_{\pi(r)}$: the job in position $r$ delays itself and the $n-r$ jobs after it.

2. Suppose some order has a longer job immediately before a shorter one, $t_{\pi(r)}>t_{\pi(r+1)}$. Swapping them changes the sum by $(n-r+1)(t_{\pi(r+1)}-t_{\pi(r)})+(n-r)(t_{\pi(r)}-t_{\pi(r+1)})=t_{\pi(r+1)}-t_{\pi(r)}<0$ (an exchange argument).

3. So an optimal order has no such adjacent pair, that is, it is sorted by processing time.

:::

```{=latex}
\begin{algorithm}
\caption{Shortest processing time first}
\begin{algorithmic}
\INPUT Processing times $t_1,\dots,t_n$
\OUTPUT An order of the jobs minimising $\sum_iC_i$, and that sum
\STATE sort the jobs so that $t_{\pi(1)}\le\dots\le t_{\pi(n)}$
\STATE $T\gets0$; $\Sigma\gets0$
\FOR{$j=1$ to $n$}
    \STATE $T\gets T+t_{\pi(j)}$ \COMMENT{completion time of job $\pi(j)$}
    \STATE $\Sigma\gets\Sigma+T$
\ENDFOR
\RETURN $\pi$, $\Sigma$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-greedy-algorithms-3 .animation}
Five jobs on one machine, run in increasing order of processing time; the completion times add up to a smaller sum than in the order given.
:::

Small changes make interval problems hard: if each request may be served by only some of several non-identical machines, deciding whether all requests can be scheduled is NP-complete (@sec-cs-time-complexity-np-complete-reductions). Then one looks for approximation algorithms (@sec-cs-approximation-algorithms-approximation-algorithms) or algorithms fast for small parameters (@sec-cs-approximation-algorithms-fixed-parameter-algorithms).
