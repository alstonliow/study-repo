---
title: "Mechanism Design, Price of Anarchy and Complexity of Equilibria"
sources: [cs364a-1]
requires: []
aliases: [cs/agt/auction-basics/overview]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 1, in our own wording. -->

Algorithmic game theory studies systems whose participants pursue their own goals. A designer who controls only the rules of the system has to predict, and steer, what selfish participants will do. The course has three themes; the first (mechanism design) is the subject of this part, the others come later.

::: {#rmk-overview-themes}

1. *Mechanism design.* Design the rules of the game so that selfish behaviour produces a good outcome. The designer chooses the game; the participants choose their strategies. Typical questions: how to sell items so that the item goes to the person who values it most, how to match doctors to hospitals, how to run a tournament.

2. *The price of anarchy.* The game is given (a network, say) and cannot be redesigned. How much worse is the outcome of selfish play than the best outcome a central authority could impose? The ratio of the two is the *price of anarchy*.

3. *Complexity of equilibria.* If a game has an equilibrium (@def-nash-equilibrium), can the players, or a computer, find it? If an equilibrium is hard to compute, it is a doubtful prediction of what real players will do.

Computer science enters in two ways: efficient algorithms and approximation, as the tools for designing mechanisms that remain computable, and complexity theory, as the language for saying that some equilibria are out of reach.

:::

::: {#exm-overview-badminton .example name="Rules create incentives"}

In a round-robin stage followed by knockout games, a team that has already qualified, or that would meet a stronger opponent after winning, can prefer to lose a match on purpose. This happened in an Olympic badminton tournament, and the teams involved were disqualified. The fault lies with the rules, not the players: the format made losing a best response. Mechanism design asks for a format in which trying to win is the best response of every team.

:::

::: {#exm-overview-braess .example name="Braess's paradox"}

One unit of traffic goes from $s$ to $t$ in the network of @fig-overview-1. The edges $s\to v$ and $w\to t$ have delay $x$ equal to the fraction of the traffic using them; the edges $s\to w$ and $v\to t$ have constant delay $1$.

Without the dashed edge, each route ($s\to v\to t$ and $s\to w\to t$) is used by half of the traffic in equilibrium, and every driver has delay $\tfrac12+1=\tfrac32$.

Add the dashed edge $v\to w$ with delay $0$. The route $s\to v\to w\to t$ has delay at most $x+0+x'\le 2$ and is never worse than $1+x'$ or $x+1$ for the other routes, so in equilibrium all traffic uses it and every driver has delay $1+1=2$. Adding a free road made everyone worse off, and the ratio $2/(3/2)=4/3$ is the price of anarchy of this instance.

:::

::: {#fig-overview-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=2.4cm,y=1.6cm]
\node[small vertex] (s) at (0,0) {$s$};
\node[small vertex] (v) at (1,1) {$v$};
\node[small vertex] (w) at (1,-1) {$w$};
\node[small vertex] (t) at (2,0) {$t$};
\draw[->] (s)--(v) node[midway,above left,lab] {$x$};
\draw[->] (s)--(w) node[midway,below left,lab] {$1$};
\draw[->] (v)--(t) node[midway,above right,lab] {$1$};
\draw[->] (w)--(t) node[midway,below right,lab] {$x$};
\draw[->,dashed] (v)--(w) node[midway,right,lab] {$0$};
\end{tikzpicture}
\end{center}
```

Braess's network. Equilibrium delay is $3/2$ without the dashed edge and $2$ with it.

:::
