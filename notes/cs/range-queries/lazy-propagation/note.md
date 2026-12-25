---
title: "Lazy Propagation"
sources: []
requires: [cs/range-queries/segment-trees]
aliases: [cs/data-structures/lazy-propagation]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 for the CSES range-update problems, in our own wording. TODO: add a source. -->

With a segment tree (@sec-cs-range-queries-segment-trees) a *point* update is cheap. To change a whole range $[i,j]$ at once (add $x$ to every entry, or assign $x$ to every entry), touching every leaf costs $O(n)$. *Lazy propagation* postpones the work: a node fully inside the range records the pending change in a tag and its children are updated only when a later operation needs them.

::: {#def-lazy-tag .definition name="Lazy tag"}

Every node $v$ stores its value $s(v)$ for its whole interval, already including all changes applied to $v$ or to an ancestor that were stopped at $v$, and a tag $t(v)$ describing a change that has been applied to $v$ but not yet to its children. For range addition, $t(v)=\delta$ means "add $\delta$ to every entry below $v$", and applying it to a node covering $\ell$ positions changes a sum by $\delta\ell$ (a minimum or maximum by $\delta$). *Pushing down* $v$ applies $t(v)$ to both children (changing their values and combining it into their tags) and resets $t(v)$.

:::

::: {#thm-lazy-propagation .theorem name="Lazy propagation"}

Assume that tags can be composed (applying $f$ then $g$ is again a tag) and that applying a tag to the stored value of a node takes $O(1)$ time given its length. If every operation pushes down the tags of the nodes it visits before descending to their children, then range update and range query both take $O(\log n)$ time and return correct answers.

:::

::: {.proof}

1. *Invariant.* For every node $v$, the true value of $\star$ over its interval equals $s(v)$ after applying all tags stored at the strict ancestors of $v$, the nearest ancestor first (its tag is the oldest). Initially all tags are empty.

2. *Update.* A node whose interval lies inside the range is changed in $O(1)$: its value and tag are updated, and its children are left alone, which keeps the invariant for the subtree. A node that is only partly covered is first pushed down, so its children satisfy the invariant without the node's tag, then the two children are updated recursively, and $s(v)$ is recomputed from them.

3. *Query.* A visited node is pushed down before descending, so the values of its children are true; a node inside the range returns $s(v)$.

4. *Time.* The visited nodes are the same as for a segment-tree query (at most four per depth, Theorem @thm-segment-tree) and each does $O(1)$ extra work for the push-down.

:::

::: {#exm-lazy-propagation-1 .example name="Range addition, range sum"}

For $a=(1,2,3,4)$ the root stores $10$. After "add $5$ to positions $0..3$" the root stores $10+5\cdot4=30$ with tag $5$, and no other node changes. The query for the sum of positions $0..1$ pushes the tag down first: the left child (value $3$) becomes $3+5\cdot 2=13$ with tag $5$, the right child becomes $7+10=17$ with tag $5$, and the answer is $13$.

:::

::: {#fig-lazy-propagation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (r) at (3,2) {$30$ \ \tiny tag $5$};
\node[box] (a) at (1,0.7) {$3$};
\node[box] (b) at (5,0.7) {$7$};
\draw[->] (r) -- (a); \draw[->] (r) -- (b);
\node[box] (r2) at (9,2) {$30$};
\node[hl box] (a2) at (7.5,0.7) {$13$ \ \tiny tag $5$};
\node[hl box] (b2) at (10.5,0.7) {$17$ \ \tiny tag $5$};
\draw[->] (r2) -- (a2); \draw[->] (r2) -- (b2);
\node[lab, anchor=north] at (3,-0.1) {before the query: children stale};
\node[lab, anchor=north] at (9,-0.1) {after the push-down};
\end{tikzpicture}
\end{center}
```

@exm-lazy-propagation-1: the tag of the root moves to its children when the query needs them. The stored values of the children now include the addition.

:::

For range addition with sums, a node $v$ covers $[l,r]$ with children $2v$ and $2v+1$, and $\operatorname{len}(v)=r-l+1$. The procedures below keep $s(v)$ and $t(v)$ as in @def-lazy-tag.

```{=latex}
\begin{algorithm}
\caption{Lazy range add and range sum}
\begin{algorithmic}
\INPUT Segment tree with sums $s(v)$ and tags $t(v)$, all tags $0$ at the start
\PROCEDURE{Apply}{$v,\delta$}
    \STATE $s(v)\gets s(v)+\delta\cdot\operatorname{len}(v)$; $t(v)\gets t(v)+\delta$
\ENDPROCEDURE
\PROCEDURE{Push}{$v$}
    \STATE Apply$(2v,t(v))$; Apply$(2v+1,t(v))$; $t(v)\gets 0$
\ENDPROCEDURE
\PROCEDURE{Update}{$v,l,r,i,j,\delta$}
    \IF{$j<l$ or $r<i$}
        \RETURN
    \ENDIF
    \IF{$i\le l$ and $r\le j$}
        \STATE Apply$(v,\delta)$
        \RETURN
    \ENDIF
    \STATE Push$(v)$
    \STATE Update$(2v,l,m,i,j,\delta)$; Update$(2v+1,m+1,r,i,j,\delta)$
    \STATE $s(v)\gets s(2v)+s(2v+1)$
\ENDPROCEDURE
\PROCEDURE{Query}{$v,l,r,i,j$}
    \IF{$j<l$ or $r<i$}
        \RETURN $0$
    \ENDIF
    \IF{$i\le l$ and $r\le j$}
        \RETURN $s(v)$
    \ENDIF
    \STATE Push$(v)$
    \RETURN Query$(2v,l,m,i,j)+$ Query$(2v+1,m+1,r,i,j)$
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

::: {#fig-lazy-propagation-2 .animation}
@exm-lazy-propagation-1 step by step: the update $\operatorname{update}(0,3,5)$ stops at the root with a tag, and $\operatorname{query}(0,1)$ pushes it down.
:::

Other updates use the same procedures. Only the tag changes: what "no change" is, what applying a tag does to a node with sum $s$ on $\ell$ positions, and how a new tag is composed on top of an old one.

| update | no change | effect on $s$ | new tag on old |
|---|---|---|---|
| add $d$ | $0$ | $s+d\ell$ | $d+d_{\text{old}}$ |
| assign, add: $(a,d)$ | $(\bot,0)$ | see below | see below |
| flip bits: $f\in\{0,1\}$ | $0$ | $\ell-s$ if $f=1$ | $f\oplus f_{\text{old}}$ |
| progression $(c,d)$ | $(0,0)$ | see below | add the pairs |

*Assign and add.* The tag $(a,d)$ means "first assign $a$, then add $d$"; $a=\bot$ means no assignment. It needs a value of its own, because $0$ is a legal thing to assign. Applying it sets $s\gets a\ell$ if $a\ne\bot$, and then $s\gets s+d\ell$. A new tag with an assignment replaces the old tag; one without (only $d'$) turns $(a,d)$ into $(a,d+d')$. So "assign $x$" is the tag $(x,0)$ and "add $x$" is $(\bot,x)$. @exm-lazy-propagation-assign-add runs both.

*Flip.* For bits, $s$ counts the ones, and flipping a segment turns them into $\ell-s$. Two flips cancel.

*Arithmetic progression.* The tag $(c,d)$ adds $c+kd$ to the $k$-th entry of the node's segment, $k=0,\dots,\ell-1$. Summing over $k$ gives

$$
s\gets s+c\,\ell+d\,\frac{\ell(\ell-1)}{2}.
$$

Here Push is different: the left child, of length $\ell_L$, receives $(c,d)$, but the right child starts $\ell_L$ places further on and receives $(c+d\,\ell_L,\;d)$. To add $1,2,3,\dots$ to the entries $i..j$, give a covered node with segment $[l,r]$ the tag $(l-i+1,\;1)$.
