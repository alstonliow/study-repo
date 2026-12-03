---
title: "Kidney Exchange"
sources: [cs364a-10]
requires: [cs/agt/beyond-quasi-linearity/house-allocation, cs/graph-optimization/bipartite-matching]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 10, in our own wording. The priority matching theorem is stated without proof, as in the lecture. -->

A healthy person can donate one of two kidneys, so a patient may have a living donor, but patient and donor can be *incompatible* (blood or tissue types). If patient $P_1$ is incompatible with donor $D_1$, and $P_2$ with $D_2$, but $D_2$ suits $P_1$ and $D_1$ suits $P_2$, the pairs can swap donors. Paying for organs is illegal in almost every country, so kidney exchange is a mechanism design problem without money. Its goal is to *thicken the market*: to match as many patients as possible.

## Idea 1: top trading cycles

Identify a patient–donor pair with an agent and its house: each patient ranks donors (by the estimated probability of success), and the TTCA (@def-ttca) finds cycles of exchanges. It stays DSIC and can be extended to patients without donors and to deceased donors (using chains as well as cycles). It has two problems.

::: {#rmk-kidney-ttca-problems}

1. *Long cycles.* A cycle of length $c$ needs $2c$ simultaneous surgeries, simultaneity being needed so that nobody receives a kidney and then withdraws their own donor. Cycles of length two or three are feasible; the TTCA can produce a Hamiltonian cycle on all pairs. (Chains started by an altruistic donor can be sequential and have reached length 30.)

2. *Overkill preferences.* Patients mostly care only whether a kidney is compatible, not about a ranking: preferences are *binary*.

:::

## Idea 2: matchings

::: {#def-kidney-graph .definition name="Compatibility graph and priority matching mechanism"}

Vertices are the $n$ patient–donor pairs. Two pairs are joined by an edge $\{i,j\}$ if $D_i$ is compatible with $P_j$ and $D_j$ with $P_i$. Pair $i$ has the true set $E_i$ of incident edges and reports $F_i\subseteq E_i$ (it may refuse transplants). Fix a priority order $1,2,\dots,n$ of the vertices. The mechanism:

1. Collect reports $F_i$.
2. Keep the edge $\{i,j\}$ iff $\{i,j\}\in F_i\cap F_j$.
3. Return a maximum-cardinality matching, chosen as follows. Let $M_0$ be the set of all maximum matchings. For $i=1,\dots,n$: if some matching in $M_{i-1}$ matches $i$, let $M_i$ be those matchings; otherwise $M_i=M_{i-1}$. Output any matching of $M_n$.

:::

Maximum matchings can differ in which vertices they match (a star has one spoke matched out of many), so we commit to prioritized vertices. All matchings in $M_n$ match the same set of vertices, so the final choice is irrelevant.

::: {#thm-priority-matching-dsic .theorem name="The priority matching mechanism is DSIC"}

For every collection $\{E_i\}$ and every priority order, no agent can go from unmatched to matched by reporting a strict subset $F_i\subsetneq E_i$ instead of $E_i$.

:::

::: {#fig-kidney-exchange-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.2cm,y=1cm]
\node[small vertex] (a) at (0,0) {$P_1D_1$};
\node[small vertex] (b) at (2.4,0) {$P_2D_2$};
\draw[hl] (a)--(b);
\node[tick] at (1.2,0.5) {compatible both ways};
\end{tikzpicture}
\end{center}
```

A two-way exchange as an edge of the compatibility graph: blood types $A,B$ and $B,A$ of Lecture 10's example.

:::

::: {#rmk-kidney-hospitals}

Current research looks at the *hospitals* that report pairs. A hospital wants to match its own patients, which conflicts with maximizing the total: in a six-pair example, if each hospital matches two of its pairs internally and reports only one, the exchange cannot match those two, while full reporting matches all six. And with an odd number of pairs, one hospital can hide pairs to make sure that all of its patients are matched. So no DSIC mechanism can always return a maximum matching of the full graph, and the goal becomes a good approximation.

:::
