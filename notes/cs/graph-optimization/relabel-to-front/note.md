---
title: "Relabel-to-Front"
sources: [clrs3e-26.5]
requires: [cs/graph-optimization/push-relabel]
status: draft
---

<!-- Added 2026-12-09 from CLRS 3e, Section 26.5 (The relabel-to-front algorithm), in our own words; a run in example.md (checked by computation). 2026-12-30: pseudocode of Discharge and of the main loop, in our own arrangement, run against brute force. -->

In which order should a program apply the pushes and relabels of @def-generic-push-relabel, so that it finds the next one at once? This method keeps a list of vertices. It goes down the list and *discharges* each vertex, that is, works on it until it holds no excess. A vertex that was relabelled moves to the front of the list. The time is $O(V^3)$, which beats $O(V^2E)$ on dense networks.

## Admissible edges

::: {#def-admissible-edge .definition name="Admissible edge, admissible network"}

For a preflow $f$ and a height function $h$ (@def-preflow, @def-height-function), a residual edge $(u,v)\in E_f$ is *admissible* if $h(u)=h(v)+1$, that is, if flow can be pushed along it. The *admissible network* $G_{f,h}$ has these edges.

:::

::: {#lem-admissible-acyclic .lemma name="The admissible network is acyclic"}

$G_{f,h}$ contains no cycle.

:::

::: {.proof}

1. Suppose $v_0,v_1,\dots,v_k=v_0$ is a cycle with $k>0$. Every edge is admissible, so $h(v_{i-1})=h(v_i)+1$ for $i=1,\dots,k$.

2. Summing: $\sum_{i=1}^kh(v_{i-1})=\sum_{i=1}^kh(v_i)+k$. Both sums run over the same vertices, so $0=k$, a contradiction.

:::

::: {#lem-admissible-changes .lemma name="Effect of push and relabel on admissibility"}

Let $u$ be overflowing.

1. If $(u,v)$ is admissible, $\textsc{Push}(u,v)$ applies. It creates no admissible edge and may make $(u,v)$ inadmissible.
2. If no edge leaves $u$ in $G_{f,h}$, $\textsc{Relabel}(u)$ applies. Afterwards at least one admissible edge leaves $u$ and none enters $u$.

:::

::: {.proof}

1. A push can only add the residual edge $(v,u)$, and $h(v)=h(u)-1$, so $(v,u)$ is not admissible. If the push saturates $(u,v)$ it leaves the residual network.

2. By @lem-push-or-relabel a push or relabel applies; with no admissible edge no push does, so a relabel does. The new height $1+\min\{h(v):(u,v)\in E_f\}$ makes an edge to a minimising $v$ admissible.

3. If $(w,u)$ were admissible after the relabel, then $h(w)=h(u)+1$ with the new $h(u)$, so $h(w)>h(u)+1$ before it. But $(w,u)$ was then not residual by the height condition, and a relabel does not change the residual network. So it is not admissible.

:::

## Discharging

The edges are organised in *neighbour lists*. The list $u.N$ contains every $v$ with $(u,v)\in E$ or $(v,u)\in E$, in an order that is fixed once. Each vertex $u$ has a pointer $u.\mathrm{cur}$ into its list, starting at the head.

::: {#def-discharge .definition name="Discharge"}

$\textsc{Discharge}(u)$ repeats the following while $e(u)>0$, with $v=u.\mathrm{cur}$:

1. if $v$ is past the end of $u.N$: relabel $u$ and reset $u.\mathrm{cur}$ to the head;
2. else if $(u,v)$ is admissible: push from $u$ to $v$ (the pointer stays);
3. else: advance $u.\mathrm{cur}$ to the next neighbour.

:::

As pseudocode, with $\textsc{Push}$ and $\textsc{Relabel}$ as in @def-push and @def-relabel:

```{=latex}
\begin{algorithm}
\caption{Discharge$(u)$}
\begin{algorithmic}
\WHILE{$e(u)>0$}
    \IF{$u.\mathrm{cur}$ is past the end of $u.N$}
        \STATE \CALL{Relabel}{$u$}
        \STATE $u.\mathrm{cur}\gets$ head of $u.N$
    \ELSE
        \STATE $v\gets u.\mathrm{cur}$
        \IF{$c_f(u,v)>0$ and $h(u)=h(v)+1$}
            \STATE \CALL{Push}{$u,v$}
        \ELSE
            \STATE advance $u.\mathrm{cur}$
        \ENDIF
    \ENDIF
\ENDWHILE
\end{algorithmic}
\end{algorithm}
```

A call that starts with $e(u)>0$ ends with a push, since only a push lowers $e(u)$. A nonsaturating push ends the call at once, as it empties $u$. The pointer $u.\mathrm{cur}$ keeps its place from one call to the next.

::: {#lem-discharge-applicable .lemma name="Discharge only does applicable operations"}

When $\textsc{Discharge}(u)$ calls a push, the push applies; when it relabels, the relabel applies.

:::

::: {.proof}

1. Pushes are made only after the test of step 2, so they apply.

2. A relabel happens when the pointer has passed the whole list. By @lem-admissible-changes it suffices to show that every edge leaving $u$ is then inadmissible. Consider the complete pass of the pointer from the head to the end, during which $u$ is not relabelled.

3. Each edge $(u,v)$ was found inadmissible at some moment of the pass. It stays so until the end: pushes create no admissible edge, and a relabel of any other vertex $w$ during the pass (inside the discharge of $w$) leaves no admissible edge entering $w$ (@lem-admissible-changes), in particular none from $u$.

4. A pass may be spread over several calls of $\textsc{Discharge}(u)$, and the argument covers that too, since the pointer only moves forward between relabels of $u$.

:::

## The algorithm

::: {#def-relabel-to-front .definition name="Relabel-to-front"}

Initialise the preflow and heights as in @def-generic-push-relabel. Let $L$ be a list of the vertices other than $s,t$ in any order. Starting at the head of $L$, for each vertex $u$ in turn: discharge $u$; if its height rose, move $u$ to the front of $L$; continue with the vertex after $u$ in its (possibly new) position. Stop when the end of $L$ is passed.

:::

```{=latex}
\begin{algorithm}
\caption{Relabel-to-front}
\begin{algorithmic}
\STATE initialise the preflow and the heights
\STATE set every $u.\mathrm{cur}$ to the head of $u.N$
\STATE $L\gets$ list of $V-\{s,t\}$; $i\gets1$
\WHILE{$i\le|L|$}
    \STATE $u\gets L[i]$; $\mathrm{old}\gets h(u)$
    \STATE \CALL{Discharge}{$u$}
    \IF{$h(u)>\mathrm{old}$}
        \STATE move $u$ to the front of $L$; $i\gets1$
    \ENDIF
    \STATE $i\gets i+1$
\ENDWHILE
\end{algorithmic}
\end{algorithm}
```

An array is enough for $L$: a move to the front costs $O(V)$, and by @cor-relabel-count there are $O(V^2)$ relabels. A run in which both vertices are relabelled several times is worked in @exm-relabel-to-front-four-vertices.

::: {#thm-relabel-to-front-correct .theorem name="Correctness"}

Relabel-to-front returns a maximum flow.

:::

::: {.proof}

1. By @lem-discharge-applicable it performs only applicable pushes and relabels, so it is an instance of the generic algorithm. It suffices to show that no operation applies when it stops; then @thm-push-relabel-correct gives the claim.

2. *Invariant:* whenever the vertex $u$ is about to be discharged, $L$ is a topological order of $G_{f,h}$ and no vertex before $u$ in $L$ is overflowing.

3. *Initially* the edges leaving $s$ are saturated, and all other heights are equal ($0$), so no edge is admissible; any order is topological, and nothing precedes the head.

4. *Maintenance, order.* Only relabels create admissible edges (@lem-admissible-changes). After relabelling $u$, none enters $u$, and moving $u$ to the front puts $u$ before all its new out-neighbours, so the order stays topological.

5. *Maintenance, excess.* After the discharge $u$ has no excess. If $u$ was relabelled, it is moved to the front and the next vertex has nothing before it but $u$. Otherwise $L$ was topological throughout, so every push sent flow only to vertices further down the list (or to $s$ or $t$), and no vertex before $u$ gained excess.

6. *At the end* $u$ is past the last vertex, so by the invariant no vertex is overflowing and no operation applies.

:::

## Running time

::: {#thm-relabel-to-front-time .theorem name="Running time of relabel-to-front"}

Relabel-to-front runs in $O(V^3)$ time.

:::

::: {.proof}

1. Call the stretch between two consecutive relabels a *phase*. By @cor-relabel-count there are $O(V^2)$ relabels, hence $O(V^2)$ phases.

2. Within a phase each call of $\textsc{Discharge}$ that does not relabel moves the scan one step down $L$, which has fewer than $|V|$ vertices; a call that does relabel ends the phase. So a phase has at most $|V|$ calls, and there are $O(V^3)$ calls in all. The loop work outside $\textsc{Discharge}$ is $O(V^3)$.

3. Inside $\textsc{Discharge}$: the relabels cost $O(VE)$ in total (a relabel of $u$ scans $u.N$ in $O(\deg u)$ time, and $u$ is relabelled $O(V)$ times, so $O(V\deg u)$ per vertex and $O(VE)$ over all vertices). Pointer advances happen $O(\deg u)$ times per relabel of $u$, so $O(V\deg u)$ times per vertex and $O(VE)$ in all by $\sum_u\deg u=2|E|$.

4. Saturating pushes are $O(VE)$ (@lem-saturating-pushes). A nonsaturating push ends its call, so there is at most one per call, $O(V^3)$ overall.

5. The total is $O(V^3+VE)=O(V^3)$.

:::
