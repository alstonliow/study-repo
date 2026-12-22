---
title: "Strong Converse and Channel Dispersion"
sources: [mit6441-20]
requires: [math/probability/channel-coding/shannon-capacity-theorem, math/probability/binary-hypothesis-testing/stein-and-chernoff-regimes]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 20, Sections 20.1-20.4, in our own wording. The strong converse proof is the lecture's sketch (two cases), not a full proof; the dispersion expansion is cited, its converse proof is omitted in the lecture. Skipped: the counterexample channel without strong converse (20.2), normalised rate comparison of real codes, joint source-channel coding (20.5). -->

The weak converse says that rates above capacity cannot have vanishing error; it leaves open that the error could stay at $0.3$. In fact it goes to one, and the next-order term of $\log M^*(n,\epsilon)$ is governed by a single number, the dispersion.

::: {#thm-strong-converse .theorem name="Strong converse"}

For a stationary memoryless channel with finite input or finite output alphabet, $C_\epsilon=C$ for every $0<\epsilon<1$. Equivalently, $\epsilon^*(n,e^{nR})\to0$ if $R<C$ and $\to1$ if $R>C$; quantitatively $\log M^*(n,\epsilon)\le nC+O(\sqrt n)$.

:::

::: {.proof}

This is a sketch following the lecture; the constant-composition reduction is only stated.

1. Take an $(n,M,\epsilon)$ code and replace the channel by a useless one, $Q_{Y^n|X^n}=Q_Y^{\,n}$, which ignores the input. Under $Q$ the decoder guesses the message with probability $1/M$; under $P$ it is right with probability $1-\epsilon$.

2. The event $\{\hat W=W\}$ is therefore a test between the two laws, so by definition of the $\beta$ function (@def-beta-function), $\beta_{1-\epsilon}\bigl(P_{X^nY^n},P_{X^n}Q_Y^{\,n}\bigr)\le\frac1M$.

3. *Finite output.* Take $Q_Y=P_Y^*$, the capacity-achieving output distribution. By the saddle-point property, $\mathbb E\bigl[\log\frac{P_{Y|X}}{Q_Y}(Y|X)\,\big|\,X\bigr]\le C$ for every input law, and the conditional variance is bounded by a constant $K$ since $\min_yP_Y^*(y)>0$.

4. *Finite input.* Pass to a subcode of constant composition $P_0$, losing only a factor $n^{-|\mathcal A|}$ in $M$, and take $Q_Y=P_{Y|X}\circ P_0$; then the mean is $I(X;Y)\le C$ and the variance is again bounded.

5. With $S_n=\sum_j\log\frac{P_{Y|X}}{Q_Y}(Y_j|X_j)$ and $\log\gamma=nC+K'\sqrt n$, write $P=P_{X^nY^n}$ and $Q=P_{X^n}Q_Y^{\,n}$. Where $S_n\le\log\gamma$ the likelihood ratio of $P$ to $Q$ is at most $\gamma$, so for every test event $E$ with $P[E]\ge1-\epsilon$
$$Q[E]\ \ge\ \gamma^{-1}P\bigl[E\cap\{S_n\le\log\gamma\}\bigr]\ \ge\ \gamma^{-1}\bigl(P[S_n\le\log\gamma]-\epsilon\bigr),$$
that is $\gamma\,\beta_{1-\epsilon}(P,Q)\ge P[S_n\le\log\gamma]-\epsilon$. By Chebyshev's inequality (mean $\le nC$, variance $\le nK$), $P[S_n\le\log\gamma]\ge1-K/K'^2$. Choose $K'$ so that $c=1-K/K'^2-\epsilon>0$.

6. With step 2, $c/\gamma\le\beta_{1-\epsilon}\le1/M$, that is $\log M\le nC+K'\sqrt n+\log\frac1c=nC+O(\sqrt n)$.

:::

For the BSC the test in step 2 is between $\mathrm{Bern}(\delta)^n$ and $\mathrm{Bern}(\frac12)^n$, and Stein's lemma (@thm-stein) gives $\limsup\frac1n\log M^*\le d(\delta\|\tfrac12)=\log2-h(\delta)$ directly.

::: {#thm-channel-dispersion .theorem name="Channel dispersion"}

For a DMC, a DMC with cost constraint, or an AWGN channel, for fixed $0<\epsilon<\frac12$,
$$\log M^*(n,\epsilon)=nC-\sqrt{nV}\,Q^{-1}(\epsilon)+O(\log n),$$
with $C=I(X^*;Y^*)$, the *dispersion* $V=\operatorname{Var}[i(X^*;Y^*)\mid X^*]$ (the minimiser over capacity-achieving $P_{X^*}$ if there are several), $i$ the information density, and $Q^{-1}$ the inverse of the Gaussian tail function.

:::

Achievability is the CLT refinement of the Feinstein/DT bound (@thm-dt-bound); the converse is $\log M^*\le-\log\beta_{1-\epsilon}$ together with the same normal approximation of $\beta$, shown in the lecture for the BSC only. For a DMC without cost, $V=\operatorname{Var}[i(X^*;Y^*)]$ because $\mathbb E[i\mid X^*=x]=C$ for $P_{X^*}$-a.e. $x$.

Known values: $V_{\rm BEC}(\delta)=\delta\bar\delta$ (bits$^2$), $V_{\rm BSC}(\delta)=\delta\bar\delta\log^2\frac{\bar\delta}{\delta}$, and for the real AWGN channel with signal-to-noise ratio $P$, $V=\frac{P(P+2)}{2(P+1)^2}\log^2e$. For the BEC with $n=500$, $\delta=\frac12$, $\epsilon=10^{-3}$, $nC-\sqrt{nV}Q^{-1}(\epsilon)\approx215.5$ bits, between the bounds $213\le\log M^*\le217$ of the lecture's homework; this is the practical use of the expansion, in place of an infeasible exhaustive search.
