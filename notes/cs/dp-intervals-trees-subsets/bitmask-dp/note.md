---
title: "Dynamic Programming over Subsets"
sources: [cs97si-4]
requires: [cs/algorithm-design/subproblem-design]
aliases: [cs/algorithm-design/bitmask-dp]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 from Stanford CS 97SI (Winter 2011-12), Lecture 4 (subset DP), in our own wording; proofs written out in steps. The example and figure are our own; values checked by computation. -->

<!-- 2026-12-28: pair values, the order of the loop, reconstruction, the lowest unused item, tiling by profile and the submask loop added, and the proof for the tour shortened; our own words and examples, all values checked by computation. -->

When the state must remember *which* items have been used, the subproblems are indexed by subsets. A subset of $\{0,\dots,n-1\}$ is stored as an $n$-bit integer $S$ (a *bitmask*) with bit $i$ set when $i\in S$: then $i\in S$ is `S >> i & 1`, $S\cup\{i\}$ is `S | 1 << i`, and looping $S$ from $0$ to $2^n-1$ visits every subset after all of its proper subsets. This is practical up to $n\approx20$.

::: {#exm-bitmask-dp-tsp .example name="Travelling salesman by subset DP (Held–Karp)"}

Given $n$ cities and distances $d(u,v)\ge0$, find the length of a shortest tour that starts at city $0$, visits every city exactly once and returns to $0$ (@def-travelling-salesman-problem).

1. *Subproblems:* $x(S,v)$ for $0\in S\subseteq\{0,\dots,n-1\}$ and $v\in S$: the length of a shortest path that starts at $0$, visits exactly the cities of $S$, and ends at $v$.
2. *Relation:* the path's last step enters $v$ from some $u\in S\setminus\{v\}$:
   $$x(S,v)=\min_{u\in S\setminus\{v\}}\bigl(x(S\setminus\{v\},u)+d(u,v)\bigr)\qquad(v\ne0).$$
3. *Order:* increasing $S$ as an integer (removing $v$ makes the mask smaller).
4. *Base:* $x(\{0\},0)=0$; $x(S,0)=\infty$ for $S\ne\{0\}$.
5. *Original:* $\min_{v\ne0}\bigl(x(\{0,\dots,n-1\},v)+d(v,0)\bigr)$.
6. *Time:* $2^n\cdot n$ subproblems with $O(n)$ work each: $O(n^22^n)$, against $(n-1)!$ tours for brute force. Space $O(n2^n)$.

:::

```{=latex}
\begin{algorithm}
\caption{Held--Karp, forward (push) form}
\begin{algorithmic}
\INPUT Distances $d(u,v)$ for $0\le u,v<n$
\OUTPUT The length of a shortest tour
\STATE $x(S,v)\gets\infty$ for all $S,v$; $x(1,0)\gets0$ \COMMENT{mask $1$ is $\{0\}$}
\FOR{$S=1$ \TO $2^n-1$}
    \FOR{$v$ with bit $v$ of $S$ set and $x(S,v)<\infty$}
        \FOR{$u$ with bit $u$ of $S$ clear}
            \STATE $x(S\cup\{u\},u)\gets\min\{x(S\cup\{u\},u),\ x(S,v)+d(v,u)\}$
        \ENDFOR
    \ENDFOR
\ENDFOR
\RETURN $\min_{v\ne0}\bigl(x(2^n-1,v)+d(v,0)\bigr)$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-bitmask-dp-2 .animation}
Held–Karp on four cities: each reached (set, last city) pushes its value to the sets that add one more city, and the best tour is read back.
:::

::: {#lem-bitmask-dp-tsp .lemma name="Why the relation is right"}

$x(S,v)$ is the length of a shortest path from $0$ through exactly the cities of $S$ ending at $v$, and the original expression is the shortest tour length.

:::

::: {.proof}

1. Induct on $|S|$; for $S=\{0\}$ the only such path is the empty one. For $v\ne0$ a path for $(S,v)$ is a path for some $(S\setminus\{v\},u)$ followed by the edge $uv$. So it is at least as long as $x(S\setminus\{v\},u)+d(u,v)$, and a shortest path for $(S\setminus\{v\},u)$ extended by $uv$ has exactly this length.

2. A tour is a path through all cities ending at some $v\ne0$, followed by the edge back to $0$.

:::

::: {#exm-bitmask-dp-tsp-small .example name="Four cities"}

With cities $0,1,2,3$ and (asymmetric) distances, row $u$ giving $d(u,\cdot)$,

$$
d=\begin{pmatrix}0&2&9&10\\1&0&6&4\\15&7&0&8\\6&3&12&0\end{pmatrix},
$$

the table gives $x(\{0,1,2\},2)=8$ (via $0\to1\to2$), $x(\{0,1,2,3\},v)=20,18,16$ for $v=1,2,3$, and the answer $\min(20+1,18+15,16+6)=21$: the tour $0\to2\to3\to1\to0$ of length $9+8+3+1$.

:::

::: {#fig-bitmask-dp-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=2.1cm,y=1.2cm]
\node[box] (a) at (0,0) {$\{0\}$\\[-1pt]end $0$: $0$};
\node[box] (b1) at (1,1) {$\{0,1\}$\\[-1pt]end $1$: $2$};
\node[box] (b2) at (1,0) {$\{0,2\}$\\[-1pt]end $2$: $9$};
\node[box] (b3) at (1,-1) {$\{0,3\}$\\[-1pt]end $3$: $10$};
\node[box] (c) at (2,0) {$\{0,2,3\}$\\[-1pt]end $3$: $17$};
\node[box] (d) at (3,0) {$\{0,1,2,3\}$\\[-1pt]end $1$: $20$};
\node[hl box] (e) at (4,0) {tour\\[-1pt]$21$};
\draw[map,faint] (a) -- (b1); \draw[map,faint] (a) -- (b3);
\draw[map,hl] (a) -- (b2); \draw[map,hl] (b2) -- node[edge label] {$+8$} (c);
\draw[map,hl] (c) -- node[edge label] {$+3$} (d); \draw[map,hl] (d) -- node[edge label] {$+1$} (e);
\end{tikzpicture}
\end{center}
```

The optimal tour of @exm-bitmask-dp-tsp-small as a path through the subset table: each box is a subset with its end city and value $x(S,v)$.

:::

## A pair as the value

A state may need more than one number. Items with weights $w_i\le X$ are to be put into as few groups of total weight at most $X$ as possible. Write the groups one after another and fill the last one. The number of groups alone does not say whether the next item still fits, so the value of $S$ is the pair (groups, weight in the last group), and pairs are compared by the first number, then the second.

::: {#prp-bitmask-dp-groups .proposition name="Fewest groups"}

Let $\operatorname{put}((r,l),w)$ be $(r,l+w)$ if $l+w\le X$ and $(r+1,w)$ otherwise. With $\mathrm{best}(\emptyset)=(1,0)$ and
$$\mathrm{best}(S)=\min_{i\in S}\operatorname{put}\bigl(\mathrm{best}(S\setminus\{i\}),w_i\bigr),$$
the first number of $\mathrm{best}$ of the full set is the fewest groups. The time is $O(n2^n)$.

:::

::: {.proof}

1. Every grouping is obtained by putting the items one at a time, group after group, and putting in this way never uses more groups than the grouping.

2. A smaller pair stays at least as good after $\operatorname{put}$. With fewer groups, the result has at most one group more, and if the group counts then agree, its last weight is $w$, the least possible. With equal counts, the lighter last group accepts $w$ whenever the heavier one does.

3. So among the orders of $S$ ending in $i$, the best one starts with a best order of $S\setminus\{i\}$.

:::

@exm-bitmask-dp-groups lists all sixteen values for four items.

## Order, reconstruction, unordered groups

If values flow from a set to its *subsets*, as when items disappear one by one, loop $S$ from $2^n-1$ down to $0$.

To get a solution back, not only its value, store for each $S$ the choice that gave $\mathrm{best}(S)$, and walk from the full set, removing what was chosen.

If the groups have no order, as when items are split into teams, the same partition would be built once for every order of its groups. Build it only in the order of the smallest items: from $S$, add only a group containing the lowest item not in $S$. No partition is lost.

## Tilings by profile

To count the ways to cover an $n\times m$ board with dominoes, $n$ small, fill the cells column by column, each column from top to bottom. Before a cell, only this cell and the next $n-1$ in this order can already be covered, so $n$ bits suffice: bit $k$ says that the $k$-th cell from here is covered.

```{=latex}
\begin{algorithm}
\caption{Domino tilings by profile}
\begin{algorithmic}
\INPUT Board with $n$ rows and $m$ columns
\OUTPUT The number of domino tilings
\STATE $D[0..2^n-1]\gets0$; $D[0]\gets1$
\FOR{$c=1$ \TO $m$}
    \FOR{$r=1$ \TO $n$}
        \STATE $E[0..2^n-1]\gets0$
        \FOR{$S$ with $D[S]\ne0$}
            \STATE $T\gets\lfloor S/2\rfloor$ \COMMENT{one cell on}
            \IF{bit $0$ of $S$ is set}
                \STATE add $D[S]$ to $E[T]$
            \ELSE
                \IF{$c<m$}
                    \STATE add $D[S]$ to $E[T+2^{n-1}]$ \COMMENT{right}
                \ENDIF
                \IF{$r<n$ and bit $1$ of $S$ is clear}
                    \STATE add $D[S]$ to $E[T+1]$ \COMMENT{down}
                \ENDIF
            \ENDIF
        \ENDFOR
        \STATE $D\gets E$
    \ENDFOR
\ENDFOR
\RETURN $D[0]$
\end{algorithmic}
\end{algorithm}
```

It is right because the first uncovered cell in this order can only be covered by a domino going right or down: the cells above it and to its left are done. So every tiling is built exactly once, in $O(nm2^n)$ time. A $4\times7$ board has $781$ tilings; @exm-bitmask-dp-tiling follows a $2\times3$ board cell by cell.

## Submasks

Assignment problems ("give each of $n$ workers one of $n$ jobs") let $x(S)$ be the best value when the first $|S|$ workers have taken exactly the jobs in $S$. The next worker tries every job outside $S$, so the time is $O(n2^n)$. If a group may be any subset, try all submasks $T$ of $S$, the empty one included:

```
for (T = S; ; T = (T - 1) & S) {
    // use T
    if (T == 0) break;
}
```

Over all $S$ this takes $3^n$ steps, since each item is outside $S$, in $S\setminus T$, or in $T$.
