---
title: "Markov Chain Monte Carlo and Metropolis–Hastings"
sources: [cs228-6]
requires: [ai/bayesian-networks/gibbs-sampling, math/probability/markov-chains/reversible-markov-chains, math/probability/markov-chains/periodicity-and-convergence]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Sampling methods", Markov chain Monte Carlo part, in our own wording; the two-state numbers are our own and were checked in Python. -->

To sample from a distribution $p$ known only up to normalisation (an MRF, @def-mrf), build a Markov chain whose invariant distribution is $p$ and run it. Gibbs sampling (@def-gibbs-sampling) is one such chain; Metropolis–Hastings gives a recipe for any $p$.

::: {#def-mcmc .definition name="Markov chain Monte Carlo"}

An MCMC algorithm takes a transition operator $T(x'\mid x)$ with invariant distribution $p$ and a start $x^0$, runs the chain for $B$ *burn-in* steps, then for $N$ further steps, and uses the visited states as (dependent) samples from $p$ for Monte Carlo averages. The most probable visited state estimates the mode.

:::

By the convergence theorem (@thm-markov-convergence), an irreducible aperiodic finite chain converges to its invariant distribution from every start; for continuous variables one asks for ergodicity.

::: {#def-metropolis-hastings .definition name="Metropolis–Hastings"}

Given a target $\tilde p\propto p$ and a user-chosen proposal $Q(x'\mid x)$, from $x$ propose $x'\sim Q(\cdot\mid x)$ and move to it with probability
$$
A(x'\mid x)=\min\Bigl(1,\ \frac{\tilde p(x')\,Q(x\mid x')}{\tilde p(x)\,Q(x'\mid x)}\Bigr),
$$
otherwise stay at $x$. Only ratios of $\tilde p$ appear, so $Z$ cancels.

:::

::: {#thm-mh-stationary .theorem name="Metropolis–Hastings has $p$ as invariant distribution"}

The Metropolis–Hastings chain satisfies detailed balance with respect to $p$, hence (@thm-detailed-balance-invariant) $p$ is invariant for it.

:::

::: {.proof}

1. For $x'\ne x$ the transition probability is $T(x'\mid x)=Q(x'\mid x)A(x'\mid x)$.
2. Suppose $r=\frac{p(x')Q(x\mid x')}{p(x)Q(x'\mid x)}\le1$, so $A(x'\mid x)=r$ and $A(x\mid x')=1$ (the reciprocal ratio is at least $1$).
3. Then $p(x)T(x'\mid x)=p(x)Q(x'\mid x)\,r=p(x')Q(x\mid x')=p(x')T(x\mid x')$.
4. The case $r>1$ is the same with $x,x'$ exchanged. Detailed balance holds for all pairs.

:::

Gibbs sampling is the special case where the proposal changes one coordinate by sampling from its conditional $p(x_i\mid x_{-i})$: then the ratio $r$ equals $1$ and every proposal is accepted.

Irreducibility needs a proposal that can reach every state; aperiodicity follows if the chain may stay put with positive probability, as MH does whenever a move is rejected.

::: {#exm-mh-two-state .example name="A slow chain"}

For the chain on two states with $T=\begin{pmatrix}1-\epsilon&\epsilon\\\epsilon&1-\epsilon\end{pmatrix}$ the invariant distribution is $(\tfrac12,\tfrac12)$, but the chain stays put with probability $1-\epsilon$; for $\epsilon=0.01$ it needs about $100$ steps to switch, and $p_t$ approaches $(\tfrac12,\tfrac12)$ only at rate $(1-2\epsilon)^t$, i.e. in a few hundred steps. Distributions with two narrow, separated modes behave the same way.

:::

MCMC gives no a-priori guarantee on the burn-in length: convergence diagnostics are heuristics, and sampling remains hard in general.

::: {#fig-metropolis-hastings-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (6,0) node[lab,anchor=north east] {$x$};
\draw[hl] plot[smooth] coordinates {(0.3,0.1) (1.2,1.6) (2.2,0.3) (3.6,0.2) (4.5,1.8) (5.6,0.1)};
\node[lab] at (1.2,1.9) {mode 1}; \node[lab] at (4.5,2.1) {mode 2};
\draw[->,faint] (1.2,1.2) to[bend left=50] (2.0,1.0); \draw[->,faint] (2.0,1.0) to[bend left=50] (1.5,1.4);
\node[lab] at (3.0,-0.5) {small steps stay in one mode for a long time};
\end{tikzpicture}
\end{center}
```

A target with two separated modes: a chain with small proposals crosses the valley rarely.

:::
