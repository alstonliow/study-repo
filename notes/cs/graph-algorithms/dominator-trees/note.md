---
title: "Dominator Trees"
sources: []
requires: [cs/graph-algorithms/depth-first-search]
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

In a directed graph with a root $r$, vertex $u$ *dominates* $v$ if every path from $r$ to $v$ passes through $u$. Dominators answer "which single vertex failure cuts $v$ off from the root".

::: {#def-dominator-tree .definition name="Dominator tree"}

Let every vertex be reachable from $r$. The *immediate dominator* $\operatorname{idom}(v)$ of $v\ne r$ is the dominator of $v$ other than $v$ that is dominated by all other dominators of $v$. The edges $\operatorname{idom}(v)\to v$ form a tree rooted at $r$, the *dominator tree*; $u$ dominates $v$ exactly when $u$ is an ancestor of $v$ in it.

:::

::: {#prp-dominator-semi .proposition name="Computing the tree"}

Number the vertices in DFS preorder from $r$. The *semidominator* $\operatorname{sdom}(v)$ is the smallest-numbered $u$ having a path $u\to\dots\to v$ whose inner vertices are all numbered above $v$. Then $\operatorname{idom}(v)$ is $\operatorname{sdom}(v)$ or $\operatorname{idom}(w)$ for a suitable $w$ on the tree path below it, and all values are computed in $O((n+m)\log n)$ time by processing vertices in decreasing preorder with a union-find that stores path minima (Lengauer–Tarjan).

:::

::: {#prp-dominator-iterative .proposition name="Dominators by iteration"}

Let $\operatorname{rpo}(v)$ be the position of $v$ in reverse postorder of a depth-first search from the root $r$, so that $\operatorname{rpo}(r)=0$. Set $\operatorname{idom}(r)=r$ and leave the other values undefined. Then repeat passes over the vertices in reverse postorder, each other vertex $v$ taking

$$
\operatorname{idom}(v)\gets\bigcap_{p\in\operatorname{pred}(v),\ \operatorname{idom}(p)\text{ defined}}p,
$$

where the intersection of two vertices $a,b$ is the first common vertex of their $\operatorname{idom}$ chains, found by moving the one with the larger $\operatorname{rpo}$ up to its $\operatorname{idom}$ until both coincide. The passes stop when one changes nothing, and then the values are the immediate dominators.

:::

::: {.proof}

1. *Dominators of $v$ form a chain.* Two dominators $u,w$ of $v$ lie on every path from the root to $v$; on a simple path one of them comes first, and it dominates the other. So the dominators of $v$ are linearly ordered by domination, and $\operatorname{idom}(v)$ is the last one before $v$.

2. *The recurrence.* A vertex $u\ne v$ dominates $v$ if and only if $u$ dominates every predecessor of $v$ (every path to $v$ ends with an edge from a predecessor), and $u=v$ always does. Hence the dominators of $v$ are $v$ together with the common dominators of its predecessors, that is, the common part of the chains from the predecessors up to the root.

3. *Intersecting chains.* If $\operatorname{idom}$ is correct on the predecessors, the common part of their chains starts at the first common vertex, which the two-finger walk finds because $\operatorname{rpo}$ decreases strictly along an $\operatorname{idom}$ chain, so the finger with the larger $\operatorname{rpo}$ cannot be the common vertex yet.

4. *Largest solution.* Call a choice of sets $D(v)$ a *solution* if $D(r)=\{r\}$ and $D(v)=\{v\}\cup\bigcap_{p}D(p)$ over all predecessors. By step 2 the true dominator sets $\operatorname{Dom}(v)$ are a solution. Any solution has $D(v)\subseteq\operatorname{Dom}(v)$: along a path from the root to $v$, $D(v)\subseteq\{v\}\cup D(p)$ for the last predecessor $p$ on the path, and by induction $D(v)$ contains only vertices of the path; as this holds for every path, $D(v)\subseteq\operatorname{Dom}(v)$. So $\operatorname{Dom}$ is the largest solution.

5. *The passes reach it.* A predecessor with no value yet leaves the intersection, which is the same as letting it have every vertex as a dominator. So the iteration starts from sets that contain $\operatorname{Dom}$ and applies the recurrence, which can only keep or remove vertices when its inputs shrink. A set that contains $\operatorname{Dom}$ is mapped to a set that contains $\operatorname{Dom}$, because $\operatorname{Dom}$ is a fixed point of the same map. The sets only shrink, so the passes stop, and at the stop they are a solution that contains $\operatorname{Dom}$, hence equal to it by step 4. Early values can be too generous: in @exm-dominator-iterative the first pass makes $b$ the immediate dominator of $c$, because the path through $e$ is not yet seen. $\square$

:::

```{=latex}
\begin{algorithm}
\caption{Dominators by iteration}
\begin{algorithmic}
\INPUT Digraph, root $r$, numbers $\mathrm{rpo}(v)$
\STATE $\mathrm{idom}(r)\gets r$
\REPEAT
    \STATE $\mathit{changed}\gets$ false
    \FORALL{$v\ne r$ in reverse postorder}
        \STATE $q\gets$ the first predecessor of $v$ with $\mathrm{idom}$ defined
        \STATE $q\gets\mathrm{Intersect}(p,q)$ for every other such predecessor $p$
        \STATE if $\mathrm{idom}(v)\ne q$, set $\mathrm{idom}(v)\gets q$ and $\mathit{changed}\gets$ true
    \ENDFOR
\UNTIL{not $\mathit{changed}$}
\PROCEDURE{Intersect}{$a,b$}
    \WHILE{$a\ne b$}
        \STATE replace the one of $a,b$ with the larger $\mathrm{rpo}$ by its $\mathrm{idom}$
    \ENDWHILE
    \RETURN $a$
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

::: {#fig-dominator-trees-1 .animation}
The iteration on the graph of @exm-dominator-iterative: the first pass is wrong about $c$ because its predecessor $e$ has no value yet; the second pass corrects it, the third changes nothing, and the dominator tree is drawn below.
:::

::: {#exm-dominator-critical .example name="Critical vertices on every route"}

To list every vertex that lies on all paths from $s$ to $t$, build the dominator tree rooted at $s$ and output the ancestors of $t$ (including $s$ and $t$). Vertex $u$ is on every route exactly when it dominates $t$.

:::

For a DAG a shorter method exists: process vertices in topological order and set $\operatorname{idom}(v)$ to the lowest common ancestor, in the tree built so far, of all predecessors of $v$.

The iteration of @prp-dominator-iterative is the one animated above; it is simple and fast in practice, while the semidominator method of @prp-dominator-semi has the better worst-case bound.
