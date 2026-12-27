---
title: "Knapsack Auctions and Algorithmic Mechanism Design"
sources: [cs364a-4]
requires: [cs/agt/myerson-lemma/myersons-lemma, cs/dp-knapsack/knapsack]
aliases: [cs/agt/algorithmic-mechanism-design/knapsack-auctions]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 4, in our own wording. -->

::: {#def-knapsack-auction .definition name="Knapsack auction"}

A single-parameter environment (@def-single-parameter-environment) in which bidder $i$ has a publicly known size $w_i\le W$ and a private value $v_i$ for being served. A set $S$ of bidders is feasible if $\sum_{i\in S}w_i\le W$ (the *capacity*). The allocation is $x_i=1$ for $i\in S$ and $0$ otherwise.

:::

Maximizing $\sum_{i\in S}b_i$ over feasible $S$ is exactly the 0-1 knapsack problem, so the allocation rule $\mathbf x(\mathbf b)=\arg\max_{\mathbf x\in X}\sum_ib_ix_i$ gives a surplus-maximizing mechanism that is monotone (@sec-cs-agt-myerson-lemma-single-parameter-environments).

::: {#prp-knapsack-critical-bid .proposition name="Payments are critical bids"}

For a monotone 0-1 allocation rule, $x_i(\cdot,\mathbf b_{-i})$ is $0$ below a threshold and $1$ above it. By Myerson's lemma (@thm-myerson-lemma) a winner pays that threshold, its *critical bid*: the lowest bid at which it still wins. Losers pay $0$.

:::

The mechanism is DSIC and surplus-maximizing but not computable: the knapsack problem is NP-hard, and the payments need $n$ more knapsack computations. So we want a polynomial-time rule that is *monotone* and nearly maximizes surplus.

## A monotone 2-approximation

::: {#def-knapsack-greedy .definition name="Greedy knapsack allocation rule"}

Given bids $\mathbf b$:

1. Sort the bidders so that $b_1/w_1\ge b_2/w_2\ge\dots\ge b_n/w_n$ ("bang per buck").
2. Take bidders in this order until one does not fit; let $S_1$ be those taken.
3. Let $S_2$ be the single bidder with the highest bid.
4. Output whichever of $S_1$, $S_2$ has larger total bid.

:::

::: {#thm-knapsack-greedy-approx .theorem name="The greedy rule is a 2-approximation"}

For truthful bids, the surplus of the greedy rule is at least half of the maximum surplus.

:::

::: {.proof}

1. Relax the problem so that a bidder can be chosen fractionally, earning a pro-rated value. Taking bidders in the sorted order of step 1 until the capacity is used, the last one fractionally, is optimal for the relaxation (exchange argument: moving capacity to a worse ratio cannot help).

2. So $\mathrm{OPT}\le\mathrm{OPT}_{\text{frac}}$. Let the first $k$ bidders be taken fully and bidder $k+1$ fractionally. Then $\mathrm{OPT}_{\text{frac}}\le v(S_1)+v_{k+1}$, where $S_1=\{1,\dots,k\}$ is the set of step 2.

3. Step 3 gives value at least $v_{k+1}$ and step 2 gives $v(S_1)$, so the output has value at least $\max(v(S_1),v_{k+1})\ge\tfrac12(v(S_1)+v_{k+1})\ge\tfrac12\mathrm{OPT}$.

:::

::: {#fig-knapsack-auctions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.7cm,y=0.9cm]
\draw[emph] (0,0) rectangle (8,1);
\draw[hl box] (0,0) rectangle (2,1); \node[lab] at (1,0.5) {A};
\draw[hl box] (2,0) rectangle (6,1); \node[lab] at (4,0.5) {B};
\draw[dashed] (6,0) rectangle (10,1); \node[lab] at (8,0.5) {C};
\node[tick] at (0,-0.4) {$0$}; \node[tick] at (8,-0.4) {$W=8$};
\node[lab] at (4,1.7) {sorted by $b_i/w_i$: A, B, C; C does not fit};
\end{tikzpicture}
\end{center}
```

Items $(v,w)$: A$=(10,2)$, B$=(12,4)$, C$=(9,4)$, D$=(15,8)$ (not drawn; it has the worst ratio). Step 2 packs A, B with value $22$; step 3 gives $15$; the output is $\{A,B\}$.

:::

::: {#thm-knapsack-greedy-monotone .theorem name="The greedy rule is monotone"}

The allocation rule of @def-knapsack-greedy is monotone.

:::

::: {.proof}

Fix $\mathbf b_{-i}$ and suppose bidder $i$ wins with bid $b_i$; let it raise its bid to $b_i'>b_i$.

1. *$i\in S_1$ and the rule outputs $S_1$.* Raising $b_i$ moves $i$ earlier in the sorted order (or leaves it), and the other relative orders do not change. The first $|S_1|$ bidders are the same set as before, still fitting, and the next bidder still does not fit, so the new $S_1'$ equals $S_1$ as a set with value increased by $b_i'-b_i$. The new highest single bid is either an old one, at most $v(S_1)<v(S_1')$, or $b_i'\le v(S_1')$. So $S_1'$ is output and $i$ still wins.

2. *$i$ is the output $S_2=\{i\}$.* After raising, $i$ is still the highest bidder. If $i\in S_1'$, then $i$ wins whichever of $S_1',S_2'$ is output. If $i\notin S_1'$, then $i\notin S_1$ before (raising only moves $i$ earlier), so $S_1'=S_1$ with $v(S_1)\le b_i<b_i'$, and $S_2'=\{i\}$ is output.

3. *$i\in S_1$ but $S_2$ is output* is impossible unless $i\in S_2$, covered by case 2.

In all cases $i$ still wins.

:::

By @prp-knapsack-critical-bid the DSIC mechanism built on the greedy rule is a polynomial-time 2-approximation with surplus within a factor $2$ of the best possible; the payments need one binary search per winner on its critical bid.

## The holy grail of algorithmic mechanism design

::: {#rmk-knapsack-auctions-grail}

By Myerson's lemma, designing a truthful mechanism for a single-parameter problem amounts to designing an algorithm that is *monotone* (a restricted computational model), and the rest (payments) is automatic. So algorithmic mechanism design for such problems resembles approximation algorithms with one extra constraint. The *holy grail* would be a *black-box reduction*: turn any polynomial-time (possibly non-monotone) approximation algorithm into a monotone one at no loss. Exact surplus maximization has this property for free. For approximation, Chawla et al. showed that no fully general reduction exists for single-parameter problems; for many specific problems (such as knapsack) the best known approximation can be made monotone, sometimes by modifying the standard algorithm: the usual FPTAS for knapsack is not monotone, but a repaired version is (Problem Set 1, Problem 4).

:::
