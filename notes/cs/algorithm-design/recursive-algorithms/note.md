---
title: "Recursive Algorithms and Dynamic Programming"
sources: [mit6006-15, mit6006r-15, clrs3e-15]
requires: [cs/graph-algorithms/dag-shortest-paths, math/discrete/sequences/fibonacci]
aliases: [cs/dynamic-programming/recursive-algorithms]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.006 (Spring 2020), Lecture 15 and Recitation 15, in our own wording; examples our own (checked by computation); proofs written out in steps. On 2026-11-25 bowling moved to its own note (one problem per note, SPEC §8.6). -->

## Recursive algorithms and their shapes

When no known algorithm applies, we design one. A finite program solves inputs of every size only by looping or recursing, so we design *recursively*: solve a problem from solutions of smaller *subproblems*. Draw each subproblem as a vertex, with an edge from $A$ to $B$ when computing $B$ uses $A$. For the recursion to end, this *subproblem graph* must be acyclic. Its shape classifies the design.

| design | subproblem graph |
|---|---|
| brute force | a star: one problem, all candidates checked directly |
| decrease and conquer | a chain: one smaller subproblem (insertion sort) |
| divide and conquer | a tree: disjoint smaller subproblems (merge sort) |
| dynamic programming | a DAG: subproblems shared by several others |
| greedy | one path through the DAG, chosen without trying the others |

## The SRT BOT framework

::: {#def-srtbot .definition name="SRT BOT"}

A recursive algorithm is specified by six parts:

1. **S**ubproblems: a set $X$ of subproblems, each described in words in terms of parameters (often prefixes, suffixes or substrings of the input, or integers up to a bound).
2. **R**elation: a recurrence giving the solution of each subproblem from solutions of others.
3. **T**opological order: an order of the subproblems in which each one comes after those it uses; this shows the relation is acyclic.
4. **B**ase cases: the solutions of the subproblems where the relation does not apply.
5. **O**riginal problem: how to get the answer from the solutions of the subproblems.
6. **T**ime analysis.

:::

For example, merge sort (@def-merge-sort) has subproblems $S(i,j)$, the sorted version of $A[i..j-1]$; relation $S(i,j)=\mathrm{merge}(S(i,m),S(m,j))$ with $m=\lfloor(i+j)/2\rfloor$; order by increasing $j-i$; base cases $S(i,i+1)=[A[i]]$; original problem $S(0,n)$; time $T(n)=2T(n/2)+O(n)=O(n\log n)$. Its subproblem graph is a tree.

## Reusing subproblems

A plain recursion can solve the same subproblem again and again.

::: {#exm-fibonacci-memo .example name="Fibonacci numbers"}

To compute $F_n$ (@def-fibonacci-sequence) use subproblems $F(i)$ for $0\le i\le n$, the relation $F(i)=F(i-1)+F(i-2)$, increasing $i$ as the order, and base cases $F(0)=0$, $F(1)=1$.

1. Calling the relation recursively without remembering results takes $T(n)=T(n-1)+T(n-2)+O(1)>2T(n-2)$ steps, so $T(n)=\Omega(2^{n/2})$: the call tree recomputes $F(n-k)$ about $F_{k+1}$ times.

2. Remembering each $F(i)$ once computed, there are $n+1$ subproblems, each needing one addition, so $O(n)$ additions.

3. The numbers have $\Theta(n)$ bits, since $\varphi^{n-2}\le F_n\le2^n$ (@prp-fibonacci-1, @prp-fibonacci-2), so each addition costs $O(\lceil n/w\rceil)$ on a word-RAM, and the total is $O(n+n^2/w)$.

:::

```{=latex}
\begin{algorithm}
\caption{Fibonacci with a memo: $F(i)$}
\begin{algorithmic}
\INPUT An integer $i\ge0$; a memo $M$, empty at the start
\OUTPUT $F_i$
\IF{$i$ is a key of $M$}
    \RETURN $M[i]$
\ENDIF
\IF{$i\le1$}
    \STATE $M[i]\gets i$
\ELSE
    \STATE $M[i]\gets F(i-1)+F(i-2)$
\ENDIF
\RETURN $M[i]$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-recursive-algorithms-3 .animation}
Computing $F_5$ with a memo: the calls go down to the base cases, and each value is stored in the memo as the calls return, so $F_3$ and $F_2$ are solved once.
:::

::: {#fig-recursive-algorithms-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[lab,tick] (f4) at (0.00,-2.48) {$F_1$};
\node[lab,tick] (f5) at (0.48,-2.48) {$F_0$};
\node[lab,tick] (f3) at (0.24,-1.86) {$F_2$};
\draw[faint] (f3) -- (f4);
\draw[faint] (f3) -- (f5);
\node[lab,tick] (f6) at (0.96,-1.86) {$F_1$};
\node[lab,tick] (f2) at (0.60,-1.24) {$F_3$};
\draw[faint] (f2) -- (f3);
\draw[faint] (f2) -- (f6);
\node[lab,tick] (f8) at (1.44,-1.86) {$F_1$};
\node[lab,tick] (f9) at (1.92,-1.86) {$F_0$};
\node[lab,tick] (f7) at (1.68,-1.24) {$F_2$};
\draw[faint] (f7) -- (f8);
\draw[faint] (f7) -- (f9);
\node[lab,tick] (f1) at (1.14,-0.62) {$F_4$};
\draw[faint] (f1) -- (f2);
\draw[faint] (f1) -- (f7);
\node[lab,tick] (f12) at (2.40,-1.86) {$F_1$};
\node[lab,tick] (f13) at (2.88,-1.86) {$F_0$};
\node[lab,tick] (f11) at (2.64,-1.24) {$F_2$};
\draw[faint] (f11) -- (f12);
\draw[faint] (f11) -- (f13);
\node[lab,tick] (f14) at (3.36,-1.24) {$F_1$};
\node[lab,tick] (f10) at (3.00,-0.62) {$F_3$};
\draw[faint] (f10) -- (f11);
\draw[faint] (f10) -- (f14);
\node[lab,tick] (f0) at (2.07,0.00) {$F_5$};
\draw[faint] (f0) -- (f1);
\draw[faint] (f0) -- (f10);
\node[small vertex] (g0) at (5.04,-1.2) {$F_0$};
\node[small vertex] (g1) at (5.94,-1.2) {$F_1$};
\node[small vertex] (g2) at (6.84,-1.2) {$F_2$};
\node[small vertex] (g3) at (7.74,-1.2) {$F_3$};
\node[small vertex] (g4) at (8.64,-1.2) {$F_4$};
\node[small vertex] (g5) at (9.54,-1.2) {$F_5$};
\draw[->] (g1) -- (g2);
\draw[->] (g0) to[bend right=40] (g2);
\draw[->] (g2) -- (g3);
\draw[->] (g1) to[bend right=40] (g3);
\draw[->] (g3) -- (g4);
\draw[->] (g2) to[bend right=40] (g4);
\draw[->] (g4) -- (g5);
\draw[->] (g3) to[bend right=40] (g5);
\node[lab] at (7.29,0.1) {subproblem DAG: $6$ vertices};
\node[lab] at (1.68,0.55) {call tree: $15$ calls};
\end{tikzpicture}
\end{center}
```

Computing $F_5$. Left: plain recursion makes $15$ calls, solving $F_3$ twice and $F_2$ three times. Right: the subproblem DAG, with an edge from $F_j$ to $F_i$ when $F_i$ uses $F_j$; with memoization each vertex is solved once, in a topological order.

:::

::: {#def-dynamic-programming .definition name="Dynamic programming, memoization"}

*Dynamic programming* is recursion in which subproblems are shared (in the subproblem graph some vertices have edges to more than one other vertex), and each subproblem is solved only once. It is implemented

1. *top down*: recurse as usual, but store each solution in a *memo* (a dictionary keyed by the subproblem) and look it up before recomputing (*memoization*); or
2. *bottom up*: solve all subproblems in a topological order, usually with loops, storing the solutions in a table.

:::

::: {#thm-dp-time .theorem name="Running time of a dynamic program"}

With memoization, a dynamic program runs in time $O\bigl(\sum_{x\in X}\mathrm{work}(x)\bigr)$, where $\mathrm{work}(x)$ is the time to evaluate the relation for $x$ counting each recursive call as $O(1)$ (plus the time for the memo lookups). If $\mathrm{work}(x)=O(W)$ for all $x$, this is $O(|X|\cdot W)$.

:::

::: {.proof}

Each subproblem is solved at most once: the first call stores its solution, and every later call is a lookup. Solving $x$ costs $\mathrm{work}(x)$ plus one call per subproblem it uses, and each such call is either the first one (charged to that subproblem's own solution) or a lookup costing $O(1)$, which is already counted in $\mathrm{work}(x)$.

:::

Richard Bellman chose the name in the 1950s, "programming" meaning planning or scheduling. Two slogans describe the method: *recurse but reuse* (top down) and *careful brute force* (bottom up: try everything, but organised so that each piece is tried once). It suits counting and optimisation problems. That an optimal solution is built from optimal solutions of subproblems is called *optimal substructure*; @prp-dp-relation says how to check it. For the cheapest order of multiplying matrices, the calls that a plain recursion repeats are counted in @exm-recursion-tree-overlap.

## A first dynamic program

::: {#exm-dag-shortest-paths-dp .example name="Shortest paths in a DAG"}

Subproblems $\delta(s,v)$ for $v\in V$; relation $\delta(s,v)=\min\bigl(\{\delta(s,u)+w(u,v):u\in\operatorname{Adj}^-(v)\}\cup\{\infty\}\bigr)$ (guess the last edge); a topological order of $G$; base case $\delta(s,s)=0$; all subproblems are wanted. The time is $\sum_vO(1+\deg^-(v))=O(|V|+|E|)$. DAG relaxation (@thm-dag-relaxation) computes exactly these minima, edge by edge from the side of $u$ instead of $v$.

:::

```{=latex}
\begin{algorithm}
\caption{Shortest paths in a DAG, bottom up}
\begin{algorithmic}
\INPUT Weighted DAG $G=(V,E,w)$, source $s$
\OUTPUT $\delta(s,v)$ for every $v\in V$
\FOR{$v\in V$ in topological order}
    \IF{$v=s$}
        \STATE $\delta(s,v)\gets0$
    \ELSE
        \STATE $\delta(s,v)\gets\min\bigl(\{\delta(s,u)+w(u,v):u\in\operatorname{Adj}^-(v)\}\cup\{\infty\}\bigr)$
    \ENDIF
\ENDFOR
\RETURN $\delta(s,\cdot)$
\end{algorithmic}
\end{algorithm}
```

## Finding a relation and proving it

To find a relation, ask a question about the solution whose answer would reduce the subproblem to smaller ones. For shortest paths the question was "what is the last edge?". Then *locally brute-force* the question: try every answer and take the best. The algorithm is efficient when each question has only polynomially many answers, and usually the work per subproblem is the number of answers.

Whether the relation is right depends on two conditions.

::: {#prp-dp-relation .proposition name="When a relation is right"}

Let $\mathcal S(x)$ be the finite set of solutions of the subproblem $x$, each with a value, and let $m(x)$ be the largest value in $\mathcal S(x)$ ($-\infty$ if the set is empty). For every $x$ that is not a base case let there be finitely many *choices* $a$, where choice $a$ has a gain $g(x,a)$ and leaves a subproblem $x_a$. Suppose:

1. *Every choice works.* Choice $a$ together with any solution of $x_a$ is a solution of $x$, and its value is $g(x,a)$ plus the value of that solution of $x_a$.
2. *Nothing is missing.* Every solution of $x$ arises in this way from some choice $a$ and some solution of $x_a$.

Then
$$m(x)=\max_a\bigl\{g(x,a)+m(x_a)\bigr\}.$$
The same holds for smallest values, with $\min$ and $\infty$. If moreover every solution of $x$ arises in exactly one way, then $|\mathcal S(x)|=\sum_a|\mathcal S(x_a)|$.

:::

::: {.proof}

1. *At least.* Let $\mathcal S(x_a)\ne\emptyset$. By the first condition, choice $a$ with a best solution of $x_a$ is a solution of $x$ of value $g(x,a)+m(x_a)$. So $m(x)\ge g(x,a)+m(x_a)$ for every $a$.

2. *At most.* By the second condition, a best solution of $x$ arises from some choice $a$ and some solution $t$ of $x_a$. The value of $t$ is at most $m(x_a)$, so $m(x)\le g(x,a)+m(x_a)$. (Hence $t$ is itself a best solution of $x_a$: a better one could be pasted in.)

3. *Counting.* By both conditions and uniqueness, the solutions of $x$ correspond one to one to the pairs of a choice $a$ and a solution of $x_a$.

:::

By induction along the topological order, a program that starts from right base cases then computes $m(x)$ for every $x$.

In @exm-dag-shortest-paths-dp the solutions for $v\ne s$ are the paths from $s$ to $v$, and the choice is the last edge $(u,v)$. A path to $u$ followed by $(u,v)$ is a path to $v$, because a DAG has no cycle, and every path to $v\ne s$ has a last edge. Both conditions hold, so the relation is right.

Bowling (@sec-cs-algorithm-design-bowling) is a first dynamic program designed from scratch in this way.
