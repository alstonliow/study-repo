---
title: "State Prices and Ross Recovery"
sources: [mit18s096fin-25]
requires: [math/finance/derivatives-pricing/black-scholes, math/linear-algebra/eigenvalues/perron-frobenius]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 25 (Carr and Yu, "Can We Recover?": Arrow–Debreu prices, Ross recovery for finite-state Markov chains), in our own wording; proofs written out in steps. Only parts I–II of the lecture are covered; the diffusion setting (parts III–VI: numeraire portfolio, bounded and unbounded state spaces) is left out. The example was computed by us with numpy. -->

Option prices reveal risk-neutral probabilities, which mix the market's beliefs with its attitude to risk and the time value of money. Ross (2015) showed that, under a time-homogeneous Markov structure, the two can be separated, using the Perron–Frobenius theorem.

::: {#def-arrow-debreu-prices .definition name="Arrow–Debreu prices"}

Let a state variable $X$ take values in $\{1,\dots,n\}$. The *Arrow–Debreu price* $A(i,j)$ is the price, when $X_0=i$, of a security paying $1$ at time $1$ if $X_1=j$ and $0$ otherwise. The matrix $A$ of these prices is the *pricing matrix*. Its row sums $\sum_jA(i,j)$ are the prices of a riskless one-period bond, and $A(i,j)/\sum_kA(i,k)$ are the risk-neutral transition probabilities from $i$.

:::

By the Breeden–Litzenberger argument, prices of options at all strikes determine the Arrow–Debreu prices from the current state (a butterfly spread approximates the payoff $\mathbf 1\{X_1=j\}$). If $X$ is a time-homogeneous Markov chain under the prices, the two-period Arrow–Debreu prices are $A^2$ by no-arbitrage (buy the one-period securities of all intermediate states).

::: {#def-pricing-kernel .definition name="Natural probabilities and the transition-independent kernel"}

Let $P(i,j)$ be the *natural* (real-world, or market-believed) transition probabilities of $X$. The *pricing kernel* is $\phi(i,j)=A(i,j)/P(i,j)$. It is *transition independent* if
$$\phi(i,j)=\delta\,\frac{z(j)}{z(i)}$$
for a constant $\delta>0$ and a positive function $z$ on the states. This holds in an economy with a representative investor with time-separable utility, discount factor $\delta$ and consumption $c(i)$ in state $i$, with $z(i)=U'(c(i))$.

:::

::: {#thm-ross-recovery .theorem name="Ross recovery theorem"}

Suppose $A>0$ (entrywise) and $A(i,j)=\delta\frac{z(j)}{z(i)}P(i,j)$ with $P$ a stochastic matrix, $\delta>0$ and $z>0$. Then $\delta$ is the Perron eigenvalue of $A$, $\mathbf v=(1/z(1),\dots,1/z(n))$ is its Perron eigenvector, and
$$P(i,j)=\frac1\delta\,A(i,j)\,\frac{v(j)}{v(i)} .$$
In particular $\delta$, $z$ (up to a constant factor) and $P$ are uniquely determined by $A$.

:::

::: {.proof}

1. Solve the assumed relation for $P$: $P(i,j)=\frac1\delta A(i,j)\frac{z(i)}{z(j)}$.

2. Rows of $P$ sum to $1$: $\sum_jA(i,j)\frac1{z(j)}=\frac\delta{z(i)}$ for every $i$, i.e. $A\mathbf v=\delta\mathbf v$ with $v(j)=1/z(j)$.

3. $\mathbf v>0$, and by @thm-perron-frobenius a positive matrix has, up to scaling, exactly one non-negative eigenvector, belonging to its spectral radius (steps 6–7 of that proof). So $\delta$ is the Perron eigenvalue and $\mathbf v$ is the Perron eigenvector, unique up to a positive factor.

4. Substituting $z=1/\mathbf v$ in step 1 gives the formula for $P$; a constant factor in $\mathbf v$ cancels in $v(j)/v(i)$.

:::

::: {#exm-ross-two-states .example name="Recovery with two states"}

Let $A=\begin{pmatrix}0.50&0.45\\0.20&0.60\end{pmatrix}$, so the one-period bond costs $0.95$ in state $1$ and $0.80$ in state $2$. The eigenvalues of $A$ are $0.246$ and $\delta=\frac{1.1+\sqrt{0.37}}2\approx0.854$, with Perron vector $\mathbf v\approx(1,0.787)$. The recovered natural probabilities are
$$P\approx\begin{pmatrix}0.585&0.415\\0.298&0.702\end{pmatrix},$$
while the risk-neutral ones are $\begin{pmatrix}0.526&0.474\\0.250&0.750\end{pmatrix}$. In state $1$ the market believes the good outcome is more likely than prices alone suggest: the risk-neutral measure overweights state $2$, where marginal utility $z=1/v$ is higher.

:::

::: {#fig-ross-recovery-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=2.2cm,y=1cm]
\node[hl box] (A) at (0,0) {state prices $A$};
\node[box] (Q) at (2,1) {risk-neutral $Q$};
\node[box] (P) at (2,-1) {natural $P$, kernel $\delta,z$};
\draw[->] (A) -- node[lab, above left] {normalise rows} (Q);
\draw[->] (A) -- node[lab, below left] {Perron vector} (P);
\end{tikzpicture}
\end{center}
```

From one matrix of state prices: normalising rows gives the risk-neutral transitions, which mix beliefs and risk aversion; under a transition-independent kernel the Perron eigenvector of $A$ separates the two.

:::

The assumptions are strong. Carr and Yu obtain the same conclusion without a representative investor by assuming a bounded state space for a time-homogeneous diffusion and pricing in terms of the *numeraire portfolio*; on unbounded state spaces recovery can fail, because the positive eigenfunction is no longer unique. Empirically, the Arrow–Debreu matrix must itself be estimated from option prices, which is ill-posed.
