---
title: "Computing a Pure Nash Equilibrium of a Congestion Game Is PLS-Complete"
sources: [cs364a-19]
requires: [cs/agt/pls-ppad/local-search-and-pls, cs/agt/dynamics/best-response-dynamics]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 19, in our own wording. The symmetric-game extension is quoted without proof. -->

::: {#prp-congestion-in-pls .proposition name="PNE of congestion games is in PLS"}

Computing a pure Nash equilibrium of a congestion game is a PLS problem.

:::

::: {.proof}

Use the three algorithms: (1) output the profile where every player takes their first strategy; (2) compute Rosenthal's potential $\Phi(s)=\sum_e\sum_{i=1}^{n_e(s)}c_e(i)$; (3) check whether $s$ is a PNE, and if not make one best-response move, which strictly lowers $\Phi$. Local optima are exactly the PNE. $\square$

:::

::: {#thm-congestion-pls-complete .theorem name="PLS-completeness of congestion games (Fabrikant–Papadimitriou–Talwar)"}

Computing a pure Nash equilibrium of a congestion game is PLS-complete.

:::

::: {.proof}

Reduce from max cut with weights $w_e\ge0$ on $G=(V,E)$, which is PLS-complete (@prp-pls-complete-problems). Algorithm $A$ builds the following game.

1. *Players:* one per vertex $v\in V$.

2. *Resources:* two per edge $e$, namely $r_e$ and $\bar r_e$. The cost of each is $0$ if one player uses it and $w_e$ if two players use it.

3. *Strategies:* player $v$ has two, namely $\{r_e:e\in\delta(v)\}$ and $\{\bar r_e:e\in\delta(v)\}$, where $\delta(v)$ is the set of edges at $v$. The first stands for $v\in S$ and the second for $v\in\bar S$.

For an edge $e=\{u,v\}$ only $u$ and $v$ can use $r_e$ and $\bar r_e$, and the combined load of the pair is always exactly $2$: if $u,v$ are on the same side, one of the two resources carries load $2$ (cost $w_e$ each for the two players) and the other $0$; if they are on different sides each carries load $1$ (cost $0$).

Profiles correspond bijectively to cuts (including those with an empty side). The Rosenthal potential of the profile of cut $(S,\bar S)$ is the total weight of uncut edges, $\sum_ew_e-w(S,\bar S)$. So larger cuts have smaller potential, and local maxima of max cut correspond to local minima of $\Phi$, i.e. to PNE. Algorithm $B$ is the identity on the correspondence. $\square$

:::

::: {#rmk-congestion-games-pls-1}

The bijection maps local-search steps on cuts to best-response steps, so the exponential lower bound for max-cut local search carries over: best-response dynamics in congestion games can take exponentially many steps. PLS-completeness is also a convenient tool when only a lower bound for a specific dynamic is wanted, since proving one from scratch is hard. The result extends to symmetric congestion games (all players have the same strategy set), by a longer reduction; this is why symmetric routing is the right setting for the positive results of @thm-eps-brd-convergence.

:::

::: {#fig-congestion-games-pls-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.7cm,y=1cm]
\node[small vertex] (u) at (0,0) {$u$}; \node[small vertex] (v) at (3,0) {$v$};
\draw (u)--(v) node[midway,above,lab] {edge $e$, weight $w_e$};
\node[box] (r) at (1.5,-1.4) {$r_e$}; \node[box] (rb) at (1.5,-2.4) {$\bar r_e$};
\draw[->,faint] (u)--(r); \draw[->,faint] (v)--(r); \draw[->,faint] (u)--(rb); \draw[->,faint] (v)--(rb);
\end{tikzpicture}
\end{center}
```

The gadget for one edge: both endpoint players can choose a strategy containing $r_e$ (side $S$) or $\bar r_e$ (side $\bar S$). A resource used by two players costs $w_e$; this happens exactly when the edge is uncut.

:::
