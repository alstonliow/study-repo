---
title: "Best-Response Dynamics and Convergence to Equilibrium"
sources: [cs364a-16]
requires: [cs/agt/smooth-games/smooth-games]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 16, in our own wording. The last theorem (cheap-outcome convergence in smooth potential games) is stated without proof. -->

Equilibrium analysis is only as plausible as the players' ability to reach an equilibrium. We ask three questions: is there a natural procedure that reaches one, how fast, and if it is slow, are the outcomes at least as good as an equilibrium?

::: {#def-best-response-dynamics .definition name="Best-response dynamics"}

While the current outcome $s$ is not a PNE, pick any player $i$ and any beneficial deviation $s_i'$ (strictly lowering $C_i$) and move to $(s_i',s_{-i})$. The choice of player and deviation is left open; *MaxGain* dynamics picks the player and deviation that maximize the decrease of $C_i$.

:::

It halts only at a PNE, so it cycles forever in a game without one, and it may also cycle in games that have one.

::: {#prp-brd-potential .proposition name="Convergence in potential games"}

In a finite potential game (@def-potential-game), best-response dynamics from any initial outcome converges to a PNE.

:::

::: {.proof}

Each move strictly lowers the deviator's cost, hence strictly lowers $\Phi$ by the potential identity. So no outcome repeats; the game is finite, so the dynamics halt, at a PNE. $\square$

:::

The number of outcomes is exponential, so this proves convergence but not speed. If $\Phi$ is integer valued and polynomially bounded it takes polynomially many steps; in general it can take exponentially many (see the PLS-completeness note). Settle for an approximate equilibrium and a restricted game.

::: {#def-eps-move .definition name="$\varepsilon$-move and $\varepsilon$-PNE"}

A deviation $s_i'$ is an *$\varepsilon$-move* of $i$ at $s$ if $C_i(s_i',s_{-i})<(1-\varepsilon)\,C_i(s)$. An outcome with no $\varepsilon$-move is an *$\varepsilon$-PNE* (this is the $\frac1{1-\varepsilon}-1$ version of @def-epsilon-pne). *$\varepsilon$-best-response dynamics* repeatedly performs an $\varepsilon$-move.

:::

::: {#thm-eps-brd-convergence .theorem name="Fast convergence in symmetric routing (Chien–Sinclair)"}

Consider an atomic selfish routing game in which

1. all players have the same source and the same sink;
2. every cost function satisfies the *$\alpha$-bounded jump condition* $c_e(x)\le c_e(x+1)\le\alpha\,c_e(x)$ for positive integers $x$;
3. the MaxGain variant of $\varepsilon$-best-response dynamics is used.

Then an $\varepsilon$-PNE is reached after $O\!\big(\frac{k\alpha}{\varepsilon}\log\frac{\Phi(s^0)}{\Phi_{\min}}\big)$ iterations, where $\Phi_{\min}$ is the least potential value.

:::

::: {#lem-expensive-player .lemma name="Some player pays a $1/k$ share of the potential"}

In every outcome $s$ of an atomic routing game with nondecreasing costs, some player has $C_i(s)\ge\Phi(s)/k$.

:::

::: {.proof}

Since the costs are nondecreasing, $\Phi(s)\le\mathrm{cost}(s)=\sum_iC_i(s)$, and the maximum of $k$ numbers is at least their average. $\square$

:::

::: {#lem-maxgain-comparable .lemma name="The mover's gain is comparable to everyone's cost"}

If MaxGain $\varepsilon$-best-response dynamics moves player $i$ to $s_i'$ at $s$ under the hypotheses of the theorem, then $C_i(s)-C_i(s_i',s_{-i})\ge\frac\varepsilon\alpha C_j(s)$ for every player $j$.

:::

::: {.proof}

Fix $j$. If $j$ has an $\varepsilon$-move, its gain is at least $\varepsilon C_j(s)$, and $i$'s is at least as large by the MaxGain rule.

Otherwise suppose $C_i(s_i',s_{-i})<(1-\varepsilon)C_i(s)$ while $C_j(s_i',s_{-j})\ge(1-\varepsilon)C_j(s)$. All players have the same strategies, so $j$ could play $s_i'$ too. The outcomes $(s_i',s_{-i})$ and $(s_i',s_{-j})$ differ in one chosen path, so edge loads differ by at most $1$ and by the jump condition $C_j(s_i',s_{-j})\le\alpha\,C_i(s_i',s_{-i})$. Combining, $(1-\varepsilon)C_j(s)\le\alpha(1-\varepsilon)C_i(s)$, so $C_j(s)\le\alpha C_i(s)$, and then $C_i(s)-C_i(s_i',s_{-i})\ge\varepsilon C_i(s)\ge\frac\varepsilon\alpha C_j(s)$. $\square$

:::

::: {.proof}

*Proof of the theorem.* In one iteration, by the potential identity and the two lemmas,

$$
\Phi(s)-\Phi(s_i',s_{-i})=C_i(s)-C_i(s_i',s_{-i})\ \ge\ \frac\varepsilon\alpha\max_jC_j(s)\ \ge\ \frac{\varepsilon}{\alpha k}\,\Phi(s).
$$

So each iteration shrinks $\Phi$ by a factor $1-\frac\varepsilon{\alpha k}$, every $O(\frac{\alpha k}\varepsilon)$ iterations by a constant factor. $\Phi$ starts at $\Phi(s^0)$ and never goes below $\Phi_{\min}$, which gives the bound. $\square$

:::

The first two hypotheses cannot be dropped: without either, all variants of best-response dynamics can need exponential time, as for multiple sources and sinks. The third can be varied (every player must get to move often enough).

::: {#thm-brd-low-cost .theorem name="Fast convergence to low-cost outcomes (Awerbuch et al.; Roughgarden)"}

In a $(\lambda,\mu)$-smooth cost-minimization game with a positive potential $\Phi\le\mathrm{cost}$, let $s^0,\dots,s^T$ be generated by MaxGain best-response dynamics and $\eta>0$. All but $O\big(\frac{k}{\eta(1-\mu)}\log\frac{\Phi(s^0)}{\Phi_{\min}}\big)$ of the outcomes $s^t$ satisfy $\mathrm{cost}(s^t)\le(\frac\lambda{1-\mu}+\eta)\,\mathrm{cost}(s^*)$.

:::

The theorem is the weakest form of fast convergence: it does not give an approximate equilibrium, but it gives the price-of-anarchy guarantee for almost all outcomes of the play, for routing with arbitrary sources and sinks and for location games. The bad outcomes need not be consecutive. The proof is not given here.

::: {#fig-best-response-dynamics-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.1cm,y=0.8cm]
\draw[->] (0,0)--(7,0) node[right,lab] {iteration}; \draw[->] (0,0)--(0,3.3) node[above,lab] {$\Phi$};
\draw[emph] (0.2,3) -- (1,2.2) -- (1.8,1.8) -- (2.8,1.1) -- (3.7,0.9) -- (4.8,0.55) -- (6.2,0.5);
\foreach \x/\y in {0.2/3,1/2.2,1.8/1.8,2.8/1.1,3.7/0.9,4.8/0.55,6.2/0.5} \fill (\x,\y) circle (1.5pt);
\node[lab] at (6.6,1.2) {PNE};
\end{tikzpicture}
\end{center}
```

The potential strictly decreases along best-response dynamics in a potential game, so the dynamics cannot cycle.

:::
