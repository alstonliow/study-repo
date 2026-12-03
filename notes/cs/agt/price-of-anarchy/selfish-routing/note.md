---
title: "Selfish Routing and the Price of Anarchy"
sources: [cs364a-11]
requires: [cs/agt/auction-basics/overview]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 11, in our own wording. The Braess network itself is @exm-overview-braess. -->

From here on the game is given and cannot be redesigned, and all payoffs are common knowledge. The question is no longer how to build incentives but how much is lost when players act selfishly.

::: {#def-selfish-routing-network .definition name="Selfish routing network"}

A *selfish routing network* is a directed graph $G=(V,E)$ with a source $s$, a sink $t$, a traffic rate $r>0$, and on every edge $e$ a cost function $c_e:\mathbb R_{\ge0}\to\mathbb R_{\ge0}$ that is continuous and nondecreasing; $c_e(x)$ is the travel time per unit of traffic when $x$ units use $e$. Let $\mathcal P$ be the set of $s$–$t$ paths. A *flow* is a vector $(f_P)_{P\in\mathcal P}$ with $f_P\ge0$ and $\sum_Pf_P=r$. The flow on an edge and the cost of a path or flow are

$$
f_e=\sum_{P\ni e}f_P,\qquad c_P(f)=\sum_{e\in P}c_e(f_e),\qquad C(f)=\sum_Pf_P\,c_P(f)=\sum_{e\in E}f_e\,c_e(f_e).
$$

:::

The traffic is *nonatomic*: it is made of infinitely many drivers, each negligible, so a single driver does not change the edge costs.

::: {#def-equilibrium-flow .definition name="Equilibrium flow"}

A flow $f$ is an *equilibrium flow* if traffic uses only shortest paths: $f_P>0$ implies $c_P(f)\le c_{\hat P}(f)$ for every $\hat P\in\mathcal P$.

:::

::: {#rmk-selfish-routing-1}

Two facts are used without proof here (the lecture only sketches them later): an equilibrium flow exists, which needs continuity of the $c_e$, and all equilibrium flows have the same cost $C(f)$, so the price of anarchy below is unambiguous.

:::

::: {#def-price-of-anarchy .definition name="Price of anarchy"}

For a selfish routing network, with $f$ an equilibrium flow and $f^*$ a flow of minimum cost,

$$
\mathrm{POA}=\frac{C(f)}{C(f^*)}.
$$

:::

::: {#exm-pigou .example name="Pigou's example and its nonlinear variant"}

There are two parallel edges from $s$ to $t$ and $r=1$. The upper edge has constant cost $1$; the lower edge has cost $c(x)=x^p$.

The lower edge is never worse than the upper one, so in equilibrium all traffic uses it and $C(f)=1\cdot1=1$.

Sending $x$ units down the lower edge costs $x\cdot x^p+(1-x)$. For $p=1$ the minimum is at $x=\tfrac12$ with cost $\tfrac34$, so $\mathrm{POA}=\tfrac43$ (the same ratio as in Braess's network). For large $p$ the optimum routes $1-\varepsilon$ on the lower edge, where the delay $(1-\varepsilon)^p$ is tiny, and sacrifices an $\varepsilon$ fraction on the upper edge. The optimal cost tends to $0$, so the price of anarchy is unbounded as $p\to\infty$.

:::

::: {#fig-selfish-routing-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=3cm,y=0.9cm]
\node[small vertex] (s) at (0,0) {$s$};
\node[small vertex] (t) at (1,0) {$t$};
\draw[->] (s) to[bend left=35] node[above,lab] {$c(x)=1$} (t);
\draw[->] (s) to[bend right=35] node[below,lab] {$c(x)=x^p$} (t);
\end{tikzpicture}
\end{center}
```

The nonlinear Pigou network. All traffic takes the lower edge in equilibrium (cost $1$); for $p=1$ the optimum splits the traffic evenly (cost $\tfrac34$).

:::

The examples suggest that the culprit is nonlinear cost, not a complicated network. The next note makes this precise.
