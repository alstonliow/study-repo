---
title: "House Allocation and the Top Trading Cycle Algorithm"
sources: [cs364a-9]
requires: [cs/agt/myerson-lemma/single-item-auctions]
aliases: [cs/agt/beyond-quasi-linearity/house-allocation]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 9, in our own wording; proofs written out in steps. -->

Money is often unavailable or illegal (voting, organ donation, school choice, labour markets). An agent with no money has a budget of zero, so there is no Vickrey auction.

::: {#def-house-allocation .definition name="House allocation problem (Shapley–Scarf)"}

There are $n$ agents and $n$ houses, and each agent initially owns one house. Each agent has a strict total order over all $n$ houses (it need not prefer its own). A *reallocation* gives each agent one house.

:::

::: {#def-ttca .definition name="Top Trading Cycle Algorithm (TTCA)"}

While agents remain:

1. Each remaining agent points to the owner of its favourite remaining house. The resulting directed graph has out-degree $1$ at every vertex and therefore contains at least one directed cycle (self-loops count).
2. Along every directed cycle, each agent gets the house of the agent it points to. These agents and their houses are removed.

:::

Every agent is made weakly better off: the remaining agents still own their original houses, so at each step an agent points to its own house or a better one, and it receives the house it points to when removed.

::: {#thm-ttca-dsic .theorem name="TTCA is DSIC"}

Applying the TTCA to reported preferences, no agent can gain by misreporting its order.

:::

::: {.proof}

1. Let $N_j$ be the agents removed in iteration $j$ under truthful reports. An agent of $N_1$ gets its first choice, so it cannot gain.

2. An agent $i\in N_j$ is never pointed to, in iterations $1,\dots,j-1$, by agents of $N_1\cup\dots\cup N_{j-1}$ (otherwise it would have been in a cycle then). So whatever it reports, it cannot obtain a house owned by an agent of $N_1\cup\dots\cup N_{j-1}$.

3. Under truthful reports $i$ gets its favourite house among those not owned by $N_1\cup\dots\cup N_{j-1}$. No report can give it a better house.

:::

DSIC alone is cheap (letting everyone keep its house is DSIC too), so we ask for a good outcome.

::: {#def-core-allocation .definition name="Core allocation"}

An allocation is in the *core* if no coalition $S$ of agents can reallocate among themselves the houses they own so that every member is strictly better off.

:::

::: {#thm-ttca-core .theorem name="TTCA computes the unique core allocation"}

For every house allocation problem the allocation computed by the TTCA is the unique core allocation.

:::

::: {.proof}

*It is in the core.*

1. Let $S$ be a coalition and let $\ell$ be the first iteration with $N_\ell\cap S\ne\emptyset$; take $i\in N_\ell\cap S$.

2. The TTCA gives $i$ its favourite house outside the houses of $N_1\cup\dots\cup N_{\ell-1}$. The coalition $S$ owns no such house, so any reallocation inside $S$ gives $i$ a house that is no better. So $S$ cannot make all its members strictly better off.

*It is the only one.*

3. In any core allocation the agents of $N_1$ get their first choices: otherwise the agents of $N_1$ not getting it form a coalition that improves by following the cycles of the TTCA.

4. Given that, agents of $N_2$ must get their favourite house outside the houses of $N_1$, for the same reason, and so on by induction. So every core allocation equals the TTCA allocation.

:::

::: {#fig-house-allocation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.2cm,y=1cm]
\node[small vertex] (1) at (0,1) {1};
\node[small vertex] (2) at (1.6,1) {2};
\node[small vertex] (3) at (3.6,1) {3};
\node[small vertex] (4) at (5,0.2) {4};
\node[small vertex] (5) at (5,1.8) {5};
\draw[->,hl] (1) to[bend left=20] (2);
\draw[->,hl] (2) to[bend left=20] (1);
\draw[->,hl] (3)--(4); \draw[->,hl] (4)--(5); \draw[->,hl] (5)--(3);
\end{tikzpicture}
\end{center}
```

One iteration of the TTCA: every agent points to the owner of its favourite house; there are two directed cycles, $\{1,2\}$ and $\{3,4,5\}$.

:::
