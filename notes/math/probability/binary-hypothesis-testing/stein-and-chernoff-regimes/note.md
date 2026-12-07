---
title: "Stein and Chernoff Regimes"
sources: [mit6441-11]
requires: [math/probability/binary-hypothesis-testing/neyman-pearson-tradeoff, math/probability/limit-theorems/law-of-large-numbers]
status: draft
---

<!-- Added 2026-12-07 from MIT 6.441 (Spring 2016), Lecture 11 (Sections 11.1 and 11.2), in our own wording, for finite alphabets; proofs written out in steps. The numbers are our own computation. -->

With $n$ independent observations both error probabilities decay exponentially, and one asks for their exponents. Two natural regimes fix one error and optimise the other, or weight the two errors equally; the first is governed by $D(P\,\|\,Q)$ and the second by the Chernoff information.

Let $P,Q$ be distributions on a finite set with $P\ll Q$, so $D(P\,\|\,Q)<\infty$, and test $P^n$ against $Q^n$ in the notation of @def-beta-function.

::: {#thm-stein .theorem name="Stein's lemma"}

For every $\varepsilon\in(0,1)$,
$$\lim_{n\to\infty}-\frac1n\log\beta_{1-\varepsilon}\bigl(P^n,Q^n\bigr)=D(P\,\|\,Q).$$

:::

::: {.proof}

Let $S_n=\frac1n\log\frac{P^n(X^n)}{Q^n(X^n)}=\frac1n\sum_{i=1}^n\log\frac{P(X_i)}{Q(X_i)}$. Under $X_i\sim P$ this is an average of i.i.d. bounded variables with mean $D(P\,\|\,Q)$, so $S_n\to D(P\,\|\,Q)$ in probability by the law of large numbers.

1. (Achievability) Fix $\delta>0$ and use the threshold $\tau_n=e^{n(D-\delta)}$ in @thm-beta-achievability, with $D=D(P\,\|\,Q)$. The power is $\alpha_n=P^n[S_n\ge D-\delta]\to1$, so $\alpha_n\ge1-\varepsilon$ for large $n$, and $\beta_{1-\varepsilon}(P^n,Q^n)\le\beta_{\alpha_n}\le e^{-n(D-\delta)}$. Hence $\liminf-\frac1n\log\beta\ge D-\delta$.

2. (Converse) Let $z(x^n)=P[Z=0\mid x^n]$ define any test with $P^n[Z=0]\ge1-\varepsilon$. On $B=\{x^n:S_n\le D+\delta\}$ we have $Q^n(x^n)\ge e^{-n(D+\delta)}P^n(x^n)$, so
$$Q^n[Z=0]\ \ge\ \sum_{x^n\in B}z(x^n)Q^n(x^n)\ \ge\ e^{-n(D+\delta)}\Bigl(P^n[Z=0]-P^n[S_n>D+\delta]\Bigr).$$
The bracket is at least $1-\varepsilon-o(1)>\frac{1-\varepsilon}2$ for large $n$, so $\limsup-\frac1n\log\beta\le D+\delta$.

3. Let $\delta\downarrow0$.

:::

The weak converse of @thm-beta-converse alone gives only $\limsup-\frac1n\log\beta\le D/(1-\varepsilon)$; the law of large numbers is what removes the factor and makes the exponent independent of the tolerated error $\varepsilon$.

The other regime treats both errors alike. With equal priors the smallest average error is, by @prp-total-variation-bayes-error, $P_e^*(n)=\frac12\bigl(1-\operatorname{TV}(P^n,Q^n)\bigr)=\frac12\sum_{x^n}\min\bigl(P^n(x^n),Q^n(x^n)\bigr)$. Define
$$\psi(\lambda)=\log\sum_xP(x)^{1-\lambda}Q(x)^\lambda,\qquad C(P,Q)=-\min_{\lambda\in[0,1]}\psi(\lambda),$$
the *Chernoff information*. The function $\psi$ is convex (a log-sum-exp of linear functions), with $\psi(0)=\psi(1)=0$, so $\psi\le0$ and $C\ge0$.

::: {#thm-chernoff-upper .theorem name="Chernoff information bounds the Bayes error"}

For all $n$, $P_e^*(n)\le\frac12e^{-nC(P,Q)}$. Moreover the exponent is exact:
$$\lim_{n\to\infty}-\frac1n\log P_e^*(n)=C(P,Q).$$

:::

::: {.proof}

1. For $a,b\ge0$ and $\lambda\in[0,1]$, $\min(a,b)\le a^{1-\lambda}b^\lambda$. Hence $P_e^*(n)\le\frac12\sum_{x^n}P^n(x^n)^{1-\lambda}Q^n(x^n)^\lambda=\frac12e^{n\psi(\lambda)}$ because the sum factorises over the coordinates.

2. Choosing $\lambda$ to minimise $\psi$ gives the stated bound, so $\liminf-\frac1n\log P_e^*\ge C$.

3. The matching bound $\limsup-\frac1n\log P_e^*\le C$ is proved in @thm-error-exponent-tradeoff, where it follows from the tradeoff between the two exponents.

:::

The minimiser is described by the tilted distribution $R_\lambda(x)\propto P(x)^{1-\lambda}Q(x)^\lambda$, normalised by $e^{\psi(\lambda)}$.

::: {#prp-chernoff-information-divergences .proposition name="Chernoff information as an equidistant point"}

If $P\ne Q$ have the same support, the minimiser $\lambda^*\in(0,1)$ of $\psi$ satisfies
$$D(R_{\lambda^*}\,\|\,P)=D(R_{\lambda^*}\,\|\,Q)=C(P,Q).$$

:::

::: {.proof}

1. Differentiating, $\psi'(\lambda)=\sum_xR_\lambda(x)\log\frac{Q(x)}{P(x)}=D(R_\lambda\,\|\,P)-D(R_\lambda\,\|\,Q)$, so $\psi'(\lambda^*)=0$ gives the first equality.

2. Directly, $D(R_\lambda\,\|\,P)=\sum_xR_\lambda\bigl(\lambda\log\frac QP-\psi(\lambda)\bigr)=\lambda\psi'(\lambda)-\psi(\lambda)$. At $\lambda^*$ this is $-\psi(\lambda^*)=C$.

:::

Numerically, for $P=\mathrm{Bern}(0.1)$ and $Q=\mathrm{Bern}(0.5)$ in bits: $D(P\,\|\,Q)=0.531$, $D(Q\,\|\,P)=0.737$, and the minimum of $\psi$ is at $\lambda^*=0.54$ with $C=0.162$. A test with the first error held fixed decays at rate $0.531$ in the second, while the balanced test decays at rate $0.162$ in both.

::: {#fig-stein-and-chernoff-regimes-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[xscale=5,yscale=7]
\draw[->] (0,0) -- (1.1,0) node[lab, right] {$\lambda$};
\draw[->] (0,0.05) -- (0,-0.22);
\draw[emph, primary] plot[domain=0:1, samples=50] (\x,{ln(0.9^(1-\x)*0.5^\x+0.1^(1-\x)*0.5^\x)/ln(2)});
\node[hl dot] at (0.5416,-0.1621) {};
\draw[faint, dashed] (0.5416,0) -- (0.5416,-0.1621);
\node[tick, above] at (0.5416,0) {$\lambda^*$};
\node[tick, left] at (0,-0.1621) {$-C$};
\node[tick, below] at (1,0) {$1$};
\end{tikzpicture}
\end{center}
```

The function $\psi(\lambda)$ for $P=\mathrm{Bern}(0.1)$ and $Q=\mathrm{Bern}(0.5)$ in bits; the Chernoff information is minus its minimum.

:::
