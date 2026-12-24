---
title: "Bellman–Ford in Place"
sources: [clrs3e-24.1, mit6006r-12]
requires: [cs/shortest-paths/bellman-ford]
aliases: [cs/graph-algorithms/bellman-ford-in-place]   # old ids (moved)
status: draft
---

<!-- Split from cs/graph-algorithms/bellman-ford on 2026-12-24 (stage 4 of the algorithms path, approved by the owner). The pseudocode and the animation moved from there unchanged (MIT 6.006 Recitation 12 and CLRS 3e section 24.1, in our own words); the theorem, the proposition and their proofs were written that day in our own words. -->

Bellman–Ford is usually written with one estimate $d(v)$ per vertex, changed in place, instead of the $|V|+1$ levels of @def-bellman-ford. Why are the estimates still correct after $|V|-1$ passes over the edges, and how does a negative-weight cycle come out of them?

## The algorithm

A *round* relaxes every edge of $G$ once (@def-relaxation), in any order. The algorithm starts with $d(s)=0$ and $d(v)=\infty$ for $v\ne s$, makes $|V|-1$ rounds, and then looks at every edge once more: can some estimate still be lowered? Besides the graph it needs $O(|V|)$ space.

Passes of relaxations with negative edges are worked in @exm-bellman-ford-passes.

```{=latex}
\begin{algorithm}
\caption{Bellman–Ford, the usual implementation}
\begin{algorithmic}
\INPUT Weighted digraph $G=(V,E,w)$, source $s$
\OUTPUT $d(v)=\delta(s,v)$, or a report of a negative-weight cycle
\STATE $d(s)\gets0$; $d(v)\gets\infty$ for every $v\ne s$
\FOR{$i=1$ to $|V|-1$}
    \FOR{$(u,v)\in E$}
        \STATE relax $(u,v)$
    \ENDFOR
\ENDFOR
\FOR{$(u,v)\in E$}
    \IF{$d(v)>d(u)+w(u,v)$}
        \RETURN "negative-weight cycle reachable from $s$"
    \ENDIF
\ENDFOR
\RETURN $d$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-bellman-ford-2 .animation}
Bellman–Ford on the digraph of @exm-bellman-ford-passes, one pass over all edges at a time.
:::

An estimate lowered early in a round is already used later in the same round, so after $k$ rounds $d(v)$ can be smaller than the $k$-edge distance $\delta_k(s,v)$ (@def-k-edge-distance). It is never larger, and that is what the proof uses.

::: {#thm-bellman-ford-in-place .theorem name="Bellman–Ford with one estimate per vertex"}

Run rounds as above, with any order of the edges in each round.

1. After $k$ rounds, $d(v)\le\delta_k(s,v)$ for every vertex $v$.
2. If no negative-weight cycle is reachable from $s$, then after $|V|-1$ rounds
$$d(v)=\delta(s,v)\qquad(v\in V).$$
3. Round $|V|$ lowers some estimate if and only if a negative-weight cycle is reachable from $s$.
4. $\delta(s,v)=-\infty$ exactly for the vertices $v$ that can be reached from a vertex whose estimate round $|V|$ lowers.

With the edges in a list, the $|V|$ rounds take $O(|V|\cdot|E|+|V|)$ time.

:::

::: {.proof}

1. *Part 1*, by induction on $k$. Estimates only go down, so a bound $d(v)\le c$, once true, stays true. For $k=0$ there is nothing to show except $d(s)\le\delta_0(s,s)=0$.

2. Let the claim hold after $k-1$ rounds, and let $\pi$ be a walk from $s$ to $v$ with at most $k$ edges and weight $\delta_k(s,v)$. If $\pi$ has at most $k-1$ edges, the bound held already. Otherwise let $(u,v)$ be its last edge. Before round $k$, $d(u)\le\delta_{k-1}(s,u)\le w(\pi)-w(u,v)$, so right after round $k$ relaxes $(u,v)$
$$\begin{aligned}
d(v)&\le d(u)+w(u,v)\\
&\le w(\pi)=\delta_k(s,v).
\end{aligned}$$

3. *Part 2.* With no reachable negative-weight cycle, cutting a closed walk out of a walk from $s$ never makes it heavier. So $\delta(s,v)$ is $\infty$ or the weight of a path, which has at most $|V|-1$ edges: $\delta_{|V|-1}(s,v)=\delta(s,v)$. By part 1, $d(v)\le\delta(s,v)$ after $|V|-1$ rounds, and $d(v)\ge\delta(s,v)$ by @lem-relaxation-safe.

4. *Part 3, "only if".* With no reachable negative-weight cycle, $d(v)=\delta(s,v)$ after $|V|-1$ rounds by part 2, and no estimate drops below $\delta(s,v)$ (@lem-relaxation-safe). So round $|V|$ lowers nothing.

5. *Part 3, "if".* Suppose round $|V|$ lowers nothing. The estimates then stay the same all through the round, so $d(y)\le d(x)+w(x,y)$ for every edge $(x,y)$. Let $C=(x_0,x_1,\dots,x_m=x_0)$ be a closed walk reachable from $s$. Its estimates are finite by part 1. Adding the inequalities along $C$,
$$\sum_{i=1}^md(x_i)\le\sum_{i=1}^md(x_{i-1})+w(C).$$
Both sums run over the same vertices, so $w(C)\ge0$: no reachable cycle has negative weight.

6. *Part 4, lowered vertices.* Let $\delta(s,x)>-\infty$. Then no walk from $s$ to $x$ contains a closed walk of negative weight, so as in step 3 $\delta_{|V|-1}(s,x)=\delta(s,x)$, and after $|V|-1$ rounds $d(x)=\delta(s,x)$. Round $|V|$ cannot lower it. So a lowered vertex has $\delta(s,x)=-\infty$, and so has every vertex reachable from it.

7. *Part 4, the converse.* Let $\delta(s,v)=-\infty$. Some walk from $s$ to $v$ meets a negative-weight cycle $C$. If round $|V|$ lowered no vertex of $C$, step 5 applied to $C$ would give $w(C)\ge0$. So some vertex of $C$ is lowered, and $v$ can be reached from it.

:::

In a program $\infty$ is a large number, so skip the edge $(u,v)$ while `d[u] == INF`: otherwise a negative edge would make $v$ look reachable. To find all vertices with $\delta(s,v)=-\infty$, run round $|V|$ to its end, collect the vertices it lowers, and search the graph from them (@sec-cs-graph-algorithms-breadth-first-search).

A round that lowers nothing also ends the work early: every edge then satisfies $d(y)\le d(x)+w(x,y)$, so no later round changes anything.

## Getting a negative-weight cycle out

Keep *parent pointers*: whenever relaxing $(u,v)$ lowers $d(v)$, set $P(v)=u$. A negative-weight cycle that $s$ cannot reach is missed by the start above. Starting with $d(v)=0$ for every vertex finds a cycle anywhere in $G$.

::: {#prp-negative-cycle-parents .proposition name="A negative cycle from the parent pointers"}

Start either (a) with $d(s)=0$ and $d(v)=\infty$ for $v\ne s$, or (b) with $d(v)=0$ for every $v$. Make rounds and keep $P$.

1. If round $|V|$ lowers $d(v)$, then following $P$ from $v$ for $|V|$ steps ends at a vertex $x$ on a cycle of pointers, and that cycle, read backwards, is a negative-weight cycle of $G$.
2. In case (b), round $|V|$ lowers some estimate if and only if $G$ has a negative-weight cycle.

:::

::: {.proof}

1. Whenever $P(v)=u$,
$$d(v)\ge d(u)+w(u,v).$$
It is an equality when the pointer is set. Afterwards $d(u)$ only goes down, and $d(v)$ changes only together with $P(v)$.

2. *Every cycle of pointers is negative.* Such a cycle appears when relaxing $(u,v)$ sets $P(v)=u$ while the pointers already lead from $u$ back to $v$: say $u=x_m$, $v=x_0$ and $P(x_i)=x_{i-1}$. The relaxation happens because $d(v)>d(u)+w(u,v)$, and step 1 added from $x_1$ to $x_m$ bounds $d(u)$ from below:
$$\begin{aligned}
d(v)&>d(u)+w(u,v)\\
&\ge d(v)+\sum_{i=1}^mw(x_{i-1},x_i)\\
&\qquad+w(u,v).
\end{aligned}$$
The terms after $d(v)$ are the weight of the cycle, which is therefore negative.

3. Let $\delta_k(v)$ be the least weight of a walk with at most $k$ edges that ends at $v$ and starts at $s$ in case (a), at any vertex in case (b). The induction of @thm-bellman-ford-in-place, part 1, holds for both starts, so $d(v)\le\delta_{|V|-1}(v)$ after $|V|-1$ rounds. An estimate that round $|V|$ lowers therefore ends below $\delta_{|V|-1}(v)$.

4. Follow the pointers from such a $v$, and suppose they stop at a vertex $r$ without one. Then $d(r)$ was never lowered, and it is finite because another pointer was set from it: so $d(r)=0$, and in case (a) $r=s$. The path from $r$ to $v$ has at most $|V|-1$ edges, and adding step 1 along it gives
$$d(v)\ge w(\text{path})\ge\delta_{|V|-1}(v),$$
against step 3.

5. So the pointers from $v$ never stop. Among the first $|V|+1$ vertices one repeats, so after $|V|$ steps the walk is on a cycle of pointers, negative by step 2. Its edges are the $(P(y),y)$, so in $G$ it runs against the pointers. This is part 1.

6. *Part 2.* If round $|V|$ lowers something, part 1 gives a negative-weight cycle. If it lowers nothing, all estimates are finite and $d(y)\le d(x)+w(x,y)$ for every edge, so adding around any closed walk gives $w(C)\ge0$.

:::

To print the cycle, walk $|V|$ pointers from $v$ to $x$, follow the pointers from $x$ until $x$ comes back, and reverse the list.
