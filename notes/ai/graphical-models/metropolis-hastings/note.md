---
title: "Markov Chain Monte Carlo and Metropolis–Hastings"
sources: [cs228-6]
requires: [ai/bayesian-networks/gibbs-sampling, math/probability/markov-chains/reversible-markov-chains]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Sampling methods", Markov chain Monte Carlo part, in our own wording; the two-state numbers are our own and were checked in Python. -->

<!-- Repaired 2026-12-25 (learning path, AI stage 4): algorithm, period-2 case, a chain that runs the method. Numbers are our own, computed by a script. -->

To sample from a distribution $p$ known only up to normalisation (an MRF, @def-mrf), build a Markov chain whose invariant distribution is $p$ and run it. Gibbs sampling (@def-gibbs-sampling) is one such chain; Metropolis–Hastings gives a recipe for any $p$.

::: {#def-mcmc .definition name="Markov chain Monte Carlo"}

An MCMC algorithm takes a transition operator $T(x'\mid x)$ with invariant distribution $p$ and a start $x^0$, runs the chain for $B$ *burn-in* steps, then for $N$ further steps, and uses the visited states as (dependent) samples from $p$ for Monte Carlo averages. The most probable visited state estimates the mode.

:::

By the convergence theorem (@thm-markov-convergence), an irreducible aperiodic finite chain converges to its invariant distribution from every start; for continuous variables one asks for ergodicity.

::: {#def-metropolis-hastings .definition name="Metropolis–Hastings"}

Given a target $\tilde p\propto p$ and a user-chosen proposal $Q(x'\mid x)$, from $x$ propose $x'\sim Q(\cdot\mid x)$ and move to it with probability
$$
\begin{gathered}
r=\frac{\tilde p(x')\,Q(x\mid x')}{\tilde p(x)\,Q(x'\mid x)},\\
A(x'\mid x)=\min(1,r),
\end{gathered}
$$
otherwise stay at $x$. Only ratios of $\tilde p$ appear, so $Z$ cancels.

:::

A proposal is *symmetric* if $Q(x'\mid x)=Q(x\mid x')$, as for a random walk that steps left or right with equal chance. Then $Q$ cancels and $A=\min(1,\tilde p(x')/\tilde p(x))$: uphill moves are always made, downhill moves sometimes. A program compares logarithms, which do not overflow.

```{=latex}
\begin{algorithm}
\caption{Metropolis--Hastings}
\begin{algorithmic}
\INPUT $\log\tilde p$, proposal $Q$, start $x$ with $\tilde p(x)>0$, burn-in $B$, number $N$
\OUTPUT samples $s_1,\dots,s_N$
\FOR{$t=1$ \TO $B+N$}
    \STATE draw $x'$ from $Q(\cdot\mid x)$ and $u$ uniformly from $[0,1)$
    \STATE $\delta\gets\log\tilde p(x')-\log\tilde p(x)+\log Q(x\mid x')-\log Q(x'\mid x)$
    \IF{$\log u<\delta$}
        \STATE $x\gets x'$
    \ENDIF
    \IF{$t>B$}
        \STATE $s_{t-B}\gets x$
    \ENDIF
\ENDFOR
\RETURN $s_1,\dots,s_N$
\end{algorithmic}
\end{algorithm}
```

After a rejection the old state is recorded again; leaving it out changes the distribution of the samples. A proposal with $\tilde p(x')=0$ has $\delta=-\infty$ and is always rejected. A run is in @exm-metropolis-hastings-run.

::: {#thm-mh-stationary .theorem name="Metropolis–Hastings has $p$ as invariant distribution"}

The Metropolis–Hastings chain satisfies detailed balance with respect to $p$, hence (@thm-detailed-balance-invariant) $p$ is invariant for it.

:::

::: {.proof}

1. For $x'\ne x$ the transition probability is $T(x'\mid x)=Q(x'\mid x)A(x'\mid x)$.
2. Suppose $r=\frac{p(x')Q(x\mid x')}{p(x)Q(x'\mid x)}\le1$, so $A(x'\mid x)=r$ and $A(x\mid x')=1$ (the reciprocal ratio is at least $1$).
3. Then $p(x)T(x'\mid x)=p(x)Q(x'\mid x)\,r=p(x')Q(x\mid x')=p(x')T(x\mid x')$.
4. The case $r>1$ is the same with $x,x'$ exchanged. Detailed balance holds for all pairs.

:::

Gibbs sampling is the special case where the proposal changes one coordinate by sampling from its conditional $p(x_i\mid x_{-i})$: then the ratio $r$ equals $1$ and every proposal is accepted. In a pairwise MRF (@def-sum-product) that conditional needs only the neighbours:

$$
p(x_i\mid x_{-i})\propto\phi_i(x_i)\prod_{j\in N(i)}\phi_{ij}(x_i,x_j).
$$

Irreducibility needs a proposal that can reach every state; aperiodicity follows if, in some state, the chain stays put with positive probability. Rejections give that unless no move is ever rejected: the walk $\pm1$ around a cycle of four states with uniform $\tilde p$ accepts everything and has period $2$. Proposing $x$ itself with some probability repairs this.

::: {#exm-mh-two-state .example name="A slow Metropolis–Hastings chain"}

Let $p=(\tfrac12,\tfrac12)$ and let the proposal suggest the other state with probability $\epsilon$ and the current one otherwise. The ratio is $1$, so every proposal is accepted and the chain has $T=\begin{pmatrix}1-\epsilon&\epsilon\\\epsilon&1-\epsilon\end{pmatrix}$. For $\epsilon=0.01$ it needs about $100$ steps to switch, and $p_t$ approaches $(\tfrac12,\tfrac12)$ only at rate $(1-2\epsilon)^t$, that is in a few hundred steps. Distributions with two narrow, separated modes behave the same way.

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
