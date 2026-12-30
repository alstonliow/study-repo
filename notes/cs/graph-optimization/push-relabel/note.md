---
title: "Push-Relabel"
sources: [clrs3e-26.4]
requires: [cs/graph-optimization/maximum-flow]
status: draft
---

<!-- Added 2026-12-09 from CLRS 3e, Section 26.4 (Push-relabel algorithms), in our own words; a run on a four-vertex network in example.md (checked by computation). 2026-12-30: the queue argument in our own words, checked by script. -->

How can a maximum flow be computed with local steps only? Think of each vertex as a tank at some height and each residual edge as a pipe. The source starts high and fills all its pipes. Water that has not yet moved on stays at its vertex. It may flow along a pipe only one level down. A vertex that holds water and has no such pipe is raised. Water that cannot reach the sink ends up back at the source. This gives up the augmenting paths of @def-ford-fulkerson: flow conservation fails on the way. The generic version runs in $O(V^2E)$, against $O(VE^2)$ for Edmonds–Karp (@thm-edmonds-karp).

## Preflows and heights

::: {#def-preflow .definition name="Preflow, excess"}

Let $G=(V,E)$ be a flow network with source $s$ and sink $t$ (@def-flow-network). A *preflow* is a function $f:V\times V\to\mathbb R$ with $f(u,v)\le c(u,v)$ and $f(u,v)=-f(v,u)$ in which flow conservation is relaxed to an inequality. The *excess* of $u$ is
$$e(u)=\sum_{v\in V}f(v,u),$$
and the preflow condition is $e(u)\ge0$ for all $u\ne s$. A vertex $u\ne s,t$ with $e(u)>0$ is *overflowing*: the excess is the water standing at $u$. A preflow with no overflowing vertex is a flow.

:::

::: {#def-height-function .definition name="Height function"}

For a preflow $f$, a *height function* is $h:V\to\mathbb N$ with $h(s)=|V|$, $h(t)=0$ and
$$h(u)\le h(v)+1$$
for every residual edge $(u,v)\in E_f$.
So no residual edge drops by more than one level.

:::

::: {#def-push .definition name="Push"}

$\textsc{Push}(u,v)$ applies if $u$ is overflowing, $c_f(u,v)>0$ and $h(u)=h(v)+1$. It sends $d=\min\{e(u),c_f(u,v)\}$ units from $u$ to $v$: $f(u,v)$ grows by $d$ (and $f(v,u)$ falls by $d$), $e(u)$ falls by $d$ and $e(v)$ grows by $d$. The push is *saturating* if $c_f(u,v)=0$ afterwards, otherwise *nonsaturating*.

:::

::: {#def-relabel .definition name="Relabel"}

$\textsc{Relabel}(u)$ applies if $u$ is overflowing and $h(u)\le h(v)$ for every residual edge $(u,v)$. It sets
$$h(u)\leftarrow1+\min\{h(v):(u,v)\in E_f\}.$$

:::

A program stores only $c_f$, $e$ and $h$: a push of $d$ units does $c_f(u,v)\gets c_f(u,v)-d$ and $c_f(v,u)\gets c_f(v,u)+d$. A push keeps $f$ a preflow, and after a nonsaturating push $u$ is no longer overflowing, since $d=e(u)$. The minimum in the relabel is over a nonempty set: $e(u)>0$ forces some $f(v,u)>0$, hence $c_f(u,v)=c(u,v)-f(u,v)=c(u,v)+f(v,u)>0$.

::: {#def-generic-push-relabel .definition name="Generic push-relabel"}

1. Set $h(s)=|V|$ and $h(v)=0$ otherwise. Saturate every edge leaving $s$: $f(s,v)=c(s,v)$ and $f(v,s)=-c(s,v)$; all other flows are $0$.
2. While some push or relabel applies, perform one of them, in any order.
3. Return $f$.

:::

The initial $h$ is a height function: the only edges with $h(u)>h(v)+1$ leave $s$, and they are saturated, so they are not residual. Pushes that return flow to the source are worked in @exm-push-relabel-four-vertices.

## Correctness

::: {#lem-push-or-relabel .lemma name="An overflowing vertex can be pushed or relabelled"}

If $h$ is a height function and $u$ is overflowing, a push or a relabel applies to $u$.

:::

::: {.proof}

Every residual edge $(u,v)$ has $h(u)\le h(v)+1$. If no push applies, then none has $h(u)=h(v)+1$, so every residual edge has $h(u)\le h(v)$. This is exactly the condition for $\textsc{Relabel}(u)$.

:::

::: {#lem-height-stays-valid .lemma name="Heights stay a height function and never decrease"}

During the generic algorithm $h$ is always a height function, and each relabel raises $h(u)$ by at least $1$.

:::

::: {.proof}

1. Relabel: before it, $h(u)\le\min\{h(v):(u,v)\in E_f\}$, so the new value $1+\min\{\cdots\}$ exceeds the old one. For a residual edge $(u,v)$ leaving $u$ the new value satisfies $h(u)\le h(v)+1$ by definition. For a residual edge $(w,u)$ entering $u$ we had $h(w)\le h(u)+1$ before, so $h(w)<h(u)+1$ after the increase. Residual edges do not change.
2. Push from $u$ to $v$: it may delete $(u,v)$, which removes a constraint, and it may add $(v,u)$, for which $h(v)=h(u)-1<h(u)+1$ holds. Heights do not change. The start is a height function (above), so induction gives the claim.

:::

::: {#lem-no-residual-path .lemma name="No augmenting path"}

If $f$ is a preflow and $h$ a height function, $G_f$ has no path from $s$ to $t$.

:::

::: {.proof}

1. Suppose a simple path $s=v_0,v_1,\dots,v_k=t$ exists in $G_f$. It has $k<|V|$ edges.
2. Each edge gives $h(v_i)\le h(v_{i+1})+1$. Chaining the $k$ inequalities gives $h(s)\le h(t)+k=k$.
3. But $h(s)=|V|>k$, a contradiction.

:::

::: {#thm-push-relabel-correct .theorem name="Correctness of generic push-relabel"}

If the generic algorithm terminates, $f$ is a maximum flow.

:::

::: {.proof}

1. $f$ is a preflow throughout: initialisation makes it one, relabels do not touch $f$, and pushes preserve the preflow property.
2. At termination no operation applies, so by @lem-push-or-relabel (with @lem-height-stays-valid) no vertex is overflowing. Hence $e(u)=0$ for all $u\ne s,t$, and $f$ is a flow.
3. By @lem-no-residual-path there is no augmenting path, so $f$ is maximum by @thm-max-flow-min-cut.

:::

## Running time

::: {#lem-excess-path-to-source .lemma name="Excess can flow back to the source"}

For a preflow $f$ and an overflowing $x$, $G_f$ contains a simple path from $x$ to $s$.

:::

::: {.proof}

1. Let $U$ be the set of vertices reachable from $x$ in $G_f$, and suppose $s\notin U$. Put $\bar U=V\setminus U$.
2. Sum the excess over $U$. Pairs inside $U$ cancel by skew symmetry, leaving
$$\sum_{u\in U}e(u)=\sum_{u\in U}\sum_{v\in\bar U}f(v,u).$$
3. The left side is positive: $e(x)>0$ and all vertices other than $s$ have $e\ge0$. So some $v'\in\bar U$, $u'\in U$ have $f(v',u')>0$.
4. Then $c_f(u',v')=c(u',v')+f(v',u')>0$, so $(u',v')\in E_f$ and $v'$ is reachable from $x$. This contradicts $v'\notin U$.

:::

::: {#lem-height-bound .lemma name="Height bound"}

At all times $h(u)\le2|V|-1$ for every $u\in V$.

:::

::: {.proof}

1. $s$ and $t$ are never relabelled, so $h(s)=|V|$ and $h(t)=0$. Let $u\ne s,t$. Heights start at $0$ and change only at a relabel of $u$, when $u$ is overflowing. By @lem-excess-path-to-source there is a simple path $u=v_0,\dots,v_k=s$ in $G_f$ with $k\le|V|-1$.
2. Along its edges $h(v_i)\le h(v_{i+1})+1$, so $h(u)\le h(s)+k\le|V|+|V|-1=2|V|-1$.

:::

::: {#cor-relabel-count .corollary name="Relabel count"}

There are fewer than $2|V|^2$ relabels.

:::

::: {.proof}

Only the $|V|-2$ vertices other than $s,t$ are relabelled. Such a height starts at $0$, grows by at least $1$ per relabel (@lem-height-stays-valid) and stays at most $2|V|-1$ (@lem-height-bound).

:::

::: {#lem-saturating-pushes .lemma name="Saturating pushes"}

There are fewer than $2|V||E|$ saturating pushes.

:::

::: {.proof}

1. Fix $u,v$ with $(u,v)\in E$ or $(v,u)\in E$. Count together the saturating pushes between them in either direction.
2. After a saturating push from $u$ to $v$, $(u,v)$ is no longer residual and $h(u)=h(v)+1$. For $(u,v)$ to carry a push again, some push from $v$ to $u$ must come first, and that needs $h(v)=h(u)+1$.
3. Heights never decrease (@lem-height-stays-valid). So between a saturating push $u\to v$ and the next saturating push between the pair (in either direction), the difference $h(v)-h(u)$ climbs from $-1$ to $+1$ (or the reverse, with the roles swapped), and as neither height falls, the sum $h(u)+h(v)$ rises by at least $2$.
4. At the first saturating push the sum is at least $1$, and at all times it is at most $2(2|V|-1)$ (@lem-height-bound). If there are $k$ saturating pushes between $u$ and $v$, then $1+2(k-1)\le4|V|-2$, so $k\le2|V|-1<2|V|$. Multiplying by the at most $|E|$ unordered pairs gives fewer than $2|V||E|$.

:::

::: {#lem-nonsaturating-pushes .lemma name="Nonsaturating pushes"}

There are fewer than $4|V|^2(|V|+|E|)$ nonsaturating pushes.

:::

::: {.proof}

1. Let $\Phi=\sum_{u\text{ overflowing}}h(u)$. Initially $\Phi=0$ and always $\Phi\ge0$.
2. A relabel of $u$ raises $\Phi$ by less than $2|V|$ (one height changes, and it stays at most $2|V|-1$). A saturating push raises $\Phi$ by less than $2|V|$ (heights are fixed and at most one vertex, $v$, newly overflows).
3. A nonsaturating push from $u$ to $v$ makes $u$ stop overflowing, which lowers $\Phi$ by $h(u)$, and perhaps makes $v$ start overflowing, which raises it by at most $h(v)=h(u)-1$. The net change is at most $-1$.
4. The total rise in $\Phi$ is therefore less than $(2|V|)(2|V|^2)+(2|V|)(2|V||E|)=4|V|^2(|V|+|E|)$. Each nonsaturating push removes at least $1$ from a nonnegative quantity, so there are fewer than that many.

:::

::: {#thm-push-relabel-time .theorem name="Operation count"}

Let every vertex have an edge. Any order of operations makes $O(V^2E)$ pushes and relabels, so the generic algorithm terminates. With a queue of overflowing vertices it runs in $O(V^2E)$ time.

:::

::: {.proof}

The count is the sum of @cor-relabel-count, @lem-saturating-pushes and @lem-nonsaturating-pushes, as $|V|=O(E)$. To find the next operation at once, do the following.

1. Keep a queue of the overflowing vertices. At the start it holds every $v\ne s,t$ that received flow when the edges out of $s$ were saturated. Later a vertex enters it when a push raises its excess from $0$ ($s,t$ never enter). Each vertex keeps its own pointer from one visit to the next.
2. Take the first vertex $u$ and work on it until $e(u)=0$. A pointer runs through its *neighbour list*, the $v$ with $(u,v)\in E$ or $(v,u)\in E$. At each neighbour it pushes if the push applies, else advances. At the end of the list, relabel $u$ and go back to the start. This is $\textsc{Discharge}$ (@def-discharge).
3. A skipped edge stays unusable until $u$ is relabelled. It was full, or $h(u)\le h(v)$, and $h(v)$ never falls. A full edge gets room only by a push from $v$, which needs $h(v)=h(u)+1$. So at the end of the list the relabel applies.
4. The pointer makes $O(\deg u)$ steps per relabel of $u$, so $O(VE)$ in all. A relabel costs $O(\deg u)$, $O(VE)$ in all. A push and a queue step cost $O(1)$.

:::
