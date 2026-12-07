---
title: "The Tradeoff Between Error Exponents"
sources: [mit6441-13]
requires: [math/probability/binary-hypothesis-testing/stein-and-chernoff-regimes, math/probability/binary-hypothesis-testing/information-projection-and-sanov]
status: draft
---

<!-- Added 2026-12-07 from MIT 6.441 (Spring 2016), Lecture 13 (Sections 13.1 and 13.2), in our own wording, for finite alphabets; proofs written out in steps. The numerical table is our own computation. -->

Stein's lemma fixes one error probability at a constant and studies the other, and the Chernoff regime balances the two. Between them lies a whole curve: ask that the first error decay at rate $E_0$, and ask for the best rate $E_1$ of the second. The answer is a divergence minimised over a ball, which is an information projection.

Let $P,Q$ be distinct distributions with full support on a finite alphabet of size $k$, and test $P^n$ against $Q^n$ as in @def-beta-function, with $Z=0$ meaning "decide $P$". Logarithms are natural. The tilted family $R_\lambda\propto P^{1-\lambda}Q^\lambda$ and $\psi(\lambda)=\ln\sum_xP^{1-\lambda}Q^\lambda$ are those of @sec-math-probability-binary-hypothesis-testing-stein-and-chernoff-regimes; $R_0=P$, $R_1=Q$.

::: {#lem-tilted-identity .lemma name="The tilting identity"}

For every distribution $R$ and $\lambda\in[0,1]$,
$$(1-\lambda)D(R\,\|\,P)+\lambda D(R\,\|\,Q)=D(R\,\|\,R_\lambda)-\psi(\lambda).$$
Moreover $\lambda\mapsto D(R_\lambda\,\|\,P)=\lambda\psi'(\lambda)-\psi(\lambda)$ increases continuously from $0$ at $\lambda=0$ to $D(Q\,\|\,P)$ at $\lambda=1$, and $\lambda\mapsto D(R_\lambda\,\|\,Q)$ decreases from $D(P\,\|\,Q)$ to $0$.

:::

::: {.proof}

1. $(1-\lambda)D(R\,\|\,P)+\lambda D(R\,\|\,Q)=\sum_xR\ln\frac{R}{P^{1-\lambda}Q^\lambda}$ and $P^{1-\lambda}Q^\lambda=e^{\psi(\lambda)}R_\lambda$.

2. $D(R_\lambda\,\|\,P)=\lambda\psi'(\lambda)-\psi(\lambda)$ was computed in @prp-chernoff-information-divergences; its derivative is $\lambda\psi''(\lambda)>0$ for $\lambda>0$, since $\psi$ is strictly convex when $P\ne Q$. The value at $\lambda=1$ is $D(Q\,\|\,P)$.

3. By the identity with $R=R_\lambda$, $\lambda D(R_\lambda\,\|\,Q)=-\psi(\lambda)-(1-\lambda)D(R_\lambda\,\|\,P)$, which gives the stated behaviour of $D(R_\lambda\,\|\,Q)$ by $D(R_\lambda\|Q)=D(R_\lambda\|P)-\psi'(\lambda)$ and $\psi'$ increasing.

:::

For $E_0\in[0,D(Q\,\|\,P)]$ let $E_1^*(E_0)$ be the supremum of the $E_1$ for which there are tests with $P^n[Z=1]\le e^{-nE_0+o(n)}$ and $Q^n[Z=0]\le e^{-nE_1+o(n)}$ for all large $n$.

::: {#thm-error-exponent-tradeoff .theorem name="The error-exponent tradeoff (Hoeffding, Blahut)"}

For $0\le E_0\le D(Q\,\|\,P)$,
$$E_1^*(E_0)=\min_{R:\,D(R\,\|\,P)\le E_0}D(R\,\|\,Q)=D(R_\lambda\,\|\,Q),$$
where $\lambda\in[0,1]$ is the unique solution of $D(R_\lambda\,\|\,P)=E_0$. Equivalently the achievable pairs are $\bigl(D(R_\lambda\,\|\,P),D(R_\lambda\,\|\,Q)\bigr)$, $\lambda\in[0,1]$. At $E_0=0$ this is $D(P\,\|\,Q)$, Stein's exponent; the point with $E_0=E_1$ is the Chernoff information.

:::

::: {.proof}

1. (The minimum is a tilted law) Let $E_0=D(R_\lambda\,\|\,P)$ with $\lambda\in(0,1]$, and let $R$ satisfy $D(R\,\|\,P)\le E_0$. By @lem-tilted-identity at $R$ and at $R_\lambda$,
$$\lambda D(R\,\|\,Q)=D(R\,\|\,R_\lambda)-\psi-(1-\lambda)D(R\,\|\,P)\ \ge\ -\psi-(1-\lambda)E_0=\lambda D(R_\lambda\,\|\,Q).$$
So the minimum is $D(R_\lambda\,\|\,Q)$, attained at $R_\lambda$. For $\lambda=0$ the constraint set is $\{P\}$.

2. (Achievability) Use the test $Z=0$ iff $D(\hat P_n\,\|\,P)\le E_0$. By @thm-sanov part 1, $P^n[Z=1]\le(n+1)^ke^{-nE_0}$ and $Q^n[Z=0]\le(n+1)^k\exp\bigl(-n\min_{D(R\|P)\le E_0}D(R\,\|\,Q)\bigr)$.

3. (Converse) Both $P^n$ and $Q^n$ are invariant under permutations of the coordinates, so averaging a test $z=P[Z=0\mid\cdot]$ over all permutations gives a randomised test $\bar z$ depending only on the type, with the same two error probabilities. Suppose $P^n[Z=1]\le e^{-nE_0'}$ with $E_0'>E_0$. For each type $R$, @lem-method-of-types gives $1-\bar z(R)\le e^{-nE_0'}/P^n(T_R)\le(n+1)^ke^{-n(E_0'-D(R\|P))}$, which is $\le\frac12$ for large $n$ whenever $D(R\,\|\,P)\le E_0$. For such $R$, $Q^n[Z=0]\ge\frac12Q^n(T_R)\ge\frac12(n+1)^{-k}e^{-nD(R\|Q)}$. Choosing types $R_n$ approaching the minimiser of step 1 (types are dense and the set $\{D(R\|P)<E_0\}$ has the same closure as $\{\le E_0\}$), the exponent of $Q^n[Z=0]$ is at most $\min_{D(R\|P)\le E_0}D(R\,\|\,Q)$. Letting $E_0'\downarrow E_0$ and using continuity of the minimum gives the converse.

4. (Special points) $\lambda=0$ gives $E_0=0$ and $D(P\,\|\,Q)$. The pair with $E_0=E_1$ is at $\lambda^*$, where $D(R_{\lambda^*}\|P)=D(R_{\lambda^*}\|Q)=C(P,Q)$ by @prp-chernoff-information-divergences.

:::

The converse also completes the Chernoff theorem (@thm-chernoff-upper). If a test has average error $P_e\le e^{-nE}$ then both $P^n[Z=1]$ and $Q^n[Z=0]$ are at most $2e^{-nE}$, so $E\le E_1^*(E)$. Since $E_1^*$ is strictly decreasing with $E_1^*(E)=E$ exactly at $E=C(P,Q)$, we get $E\le C(P,Q)$, which is the missing upper bound on the exponent.

For $P=\mathrm{Bern}(0.1)$ and $Q=\mathrm{Bern}(0.5)$ in bits the curve passes through the points below.

| $\lambda$ | $0$ | $0.25$ | $0.54$ | $0.75$ | $1$ |
|---|---|---|---|---|---|
| $E_0=D(R_\lambda\Vert P)$ | $0$ | $0.026$ | $0.162$ | $0.365$ | $0.737$ |
| $E_1=D(R_\lambda\Vert Q)$ | $0.531$ | $0.362$ | $0.162$ | $0.052$ | $0$ |

::: {#fig-error-exponent-tradeoff-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=5]
\draw[->] (0,0) -- (0.85,0) node[lab, right] {$E_0$};
\draw[->] (0,0) -- (0,0.65) node[lab, above] {$E_1$};
\draw[emph, primary] plot[smooth] coordinates {(0,0.531) (0.026,0.3624) (0.1332,0.1887) (0.3647,0.0524) (0.737,0)};
\draw[faint, dashed] (0,0) -- (0.6,0.6);
\node[hl dot] at (0.162,0.162) {};
\node[lab, above right] at (0.17,0.17) {Chernoff};
\node[lab, right] at (0.02,0.56) {Stein};
\node[tick, left] at (0,0.531) {$D(P\|Q)$};
\node[tick, below] at (0.737,0) {$D(Q\|P)$};
\end{tikzpicture}
\end{center}
```

The tradeoff curve $E_1^*(E_0)$ for $P=\mathrm{Bern}(0.1)$ and $Q=\mathrm{Bern}(0.5)$. It starts at the Stein exponent $D(P\,\|\,Q)$, falls convexly, meets the diagonal at the Chernoff information and ends at $D(Q\,\|\,P)$.

:::
