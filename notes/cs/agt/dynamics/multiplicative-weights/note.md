---
title: "External Regret and the Multiplicative Weights Algorithm"
sources: [cs364a-17]
requires: []
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 17, in our own wording; analysis written out in steps. Not to be confused with the bandit setting: here the whole cost vector is revealed each day. -->

Every day one of several actions must be chosen before its cost is known. Can a player, over many days, do almost as well as the single action that turns out best, even if an adversary sets the costs?

::: {#def-online-decision .definition name="Online decision making"}

A decision-maker has $n\ge2$ actions $A$. On days $t=1,\dots,T$ it picks a distribution $p^t$ over $A$; an adversary then picks a cost vector $c^t:A\to[0,1]$; an action $a^t\sim p^t$ is realized, the decision-maker pays $c^t(a^t)$ and learns the whole vector $c^t$ (not only the realized cost).

:::

The adversary may depend on $p^1,\dots,p^t$ and on the past realized actions, but not on $a^t$. The right benchmark is not the best action sequence in hindsight: with two actions, against any algorithm, the adversary can put cost $1$ on an action that has probability at least $\frac12$ and cost $0$ on the other, so the algorithm pays at least $T/2$ while the best sequence pays $0$.

::: {#def-external-regret .definition name="External regret, no-regret algorithm"}

The *(time-averaged) regret* of an action sequence $a^1,\dots,a^T$ with respect to an action $a$ is

$$
\frac1T\Big[\sum_{t=1}^Tc^t(a^t)-\sum_{t=1}^Tc^t(a)\Big].
$$

An online algorithm has *no (external) regret* if for every adversary its expected regret with respect to every action is at most $o(1)$ as $T\to\infty$.

:::

Randomization is necessary: a deterministic algorithm is predicted by the adversary, which then gives its action cost $1$ and every other action cost $0$, for regret $\ge1-\frac1n$. A lower bound $\Omega(\sqrt{(\ln n)/T})$ holds even for randomized algorithms (not proved here), so the next bound is optimal up to the constant.

::: {#def-multiplicative-weights .definition name="Multiplicative weights (Hedge)"}

Fix $\varepsilon\in(0,\frac12]$. Set $w^1(a)=1$ for all $a$. On day $t$ play $p^t=w^t/\Gamma^t$, where $\Gamma^t=\sum_aw^t(a)$, and after seeing $c^t$ update

$$
w^{t+1}(a)=w^t(a)\,(1-\varepsilon)^{c^t(a)} .
$$

:::

The weight of an action is its credibility and decreases exponentially in its cumulative cost. Small $\varepsilon$ gives nearly uniform play (exploration), large $\varepsilon$ puts all the mass on the cheapest action so far.

::: {#thm-mw-regret .theorem name="Regret of multiplicative weights"}

For every adversary, the cumulative expected cost of MW with $\varepsilon=\sqrt{(\ln n)/T}$ exceeds that of the best fixed action by at most $2\sqrt{T\ln n}$. So the time-averaged regret is at most $2\sqrt{(\ln n)/T}$, and $O((\ln n)/\varepsilon^2)$ days give regret at most $\varepsilon$. Here $T\ge4\ln n$, so that the parameter is at most $\frac12$; for smaller $T$ the bound exceeds $T$ and holds trivially.

:::

::: {.proof}

MW's distributions depend only on the past cost vectors, so a worst-case adversary can fix $c^1,\dots,c^T$ in advance. Let $\mathrm{OPT}=\min_a\sum_tc^t(a)$ be attained by $a^*$, and let $\nu^t=\sum_ap^t(a)c^t(a)$ be MW's expected cost on day $t$.

1. *Lower bound on $\Gamma^{T+1}$.* $\Gamma^{T+1}\ge w^{T+1}(a^*)=(1-\varepsilon)^{\mathrm{OPT}}$.

2. *Upper bound.* Use $(1-\varepsilon)^x\le1-\varepsilon x$ for $x\in[0,1]$, $\varepsilon\in[0,\frac12]$ (left as an exercise, not proved here):
$$
\Gamma^{t+1}=\sum_aw^t(a)(1-\varepsilon)^{c^t(a)}\le\sum_aw^t(a)(1-\varepsilon c^t(a))=\Gamma^t(1-\varepsilon\nu^t).
$$
With $\Gamma^1=n$ this gives $\Gamma^{T+1}\le n\prod_t(1-\varepsilon\nu^t)$.

3. *Combine, take logarithms.* $\mathrm{OPT}\ln(1-\varepsilon)\le\ln n+\sum_t\ln(1-\varepsilon\nu^t)$. Use $\ln(1-x)\le-x$ on the right and $\ln(1-\varepsilon)\ge-\varepsilon-\varepsilon^2$ on the left (standard bounds, the second valid for $\varepsilon\le\frac12$):
$$
-\mathrm{OPT}(\varepsilon+\varepsilon^2)\le\ln n-\varepsilon\sum_t\nu^t,\qquad\text{so}\qquad\sum_t\nu^t\le\mathrm{OPT}(1+\varepsilon)+\frac{\ln n}\varepsilon .
$$

4. Since $\mathrm{OPT}\le T$, $\sum_t\nu^t\le\mathrm{OPT}+\varepsilon T+\frac{\ln n}\varepsilon$, and $\varepsilon=\sqrt{(\ln n)/T}$ balances the two error terms to $2\sqrt{T\ln n}$. $\square$

:::

Four days of the algorithm with every weight are in @exm-multiplicative-weights-run. If only the cost of the chosen action is revealed, the missing costs must be estimated (@def-exp3).

::: {#fig-multiplicative-weights-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.9cm,y=0.7cm]
\foreach \t/\a/\b/\c in {1/1/1/1, 2/0.5/1/1, 3/0.25/1/0.5, 4/0.125/1/0.25} {
  \draw[hl box] (\t*1.4,0) rectangle (\t*1.4+0.3,\a*2);
  \draw[cell frame] (\t*1.4+0.4,0) rectangle (\t*1.4+0.7,\b*2);
  \draw[cell frame] (\t*1.4+0.8,0) rectangle (\t*1.4+1.1,\c*2);
  \node[lab] at (\t*1.4+0.55,-0.5) {day \t};
}
\end{tikzpicture}
\end{center}
```

Illustrative weights of three actions over four days: the highlighted action keeps incurring cost $1$, and with $\varepsilon=\frac12$ its weight halves each day, while an action with cost $0$ keeps its weight.

:::
