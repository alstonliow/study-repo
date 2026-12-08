---
title: "Input Constraints and Gaussian Channels"
sources: [mit6441-17]
requires: [math/probability/channel-coding/shannon-capacity-theorem, math/probability/information-measures/differential-entropy]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 17, Sections 17.1–17.3, in our own wording; proofs written out in steps. Skipped: complex AWGN, non-stationary AWGN and the parallel-channel limit theorem. -->

A real transmitter has a power budget, so the input words may not be arbitrary. The capacity then depends on the budget $P$, and for additive Gaussian noise the dependence is the logarithm every communications engineer knows.

::: {#def-cost-constraint .definition name="Separable cost constraint"}

A channel $P_{Y^n\mid X^n}$ with a *cost* $c\colon\mathcal A\to\mathbb R$ and budget $P$ allows only codewords with average cost $\frac1n\sum_{k=1}^nc(x_k)\le P$; the encoder maps into $F_n=\{x^n:\frac1n\sum c(x_k)\le P\}$. The budget is *admissible* if some $x_0$ has $c(x_0)\le P$, that is $P\ge P_0=\inf_xc(x)$ (with $>$ if the infimum is not attained). Write
$$f(P)=\sup_{P_X:\ \mathbb E c(X)\le P}I(X;Y),$$
and $C(P)$ for the Shannon capacity under the constraint.

:::

The function $f$ is non-decreasing and concave: if $P_X^{(0)},P_X^{(1)}$ meet budgets $P_0',P_1'$, their mixture meets $\lambda P_0'+(1-\lambda)P_1'$ and $I$ is concave in $P_X$ (@thm-mutual-information-concavity).

::: {#prp-constrained-single-letter .proposition name="Single-letterisation with a cost"}

For a stationary memoryless channel with separable cost, $C_{\rm i}(P)=\sup_{P_{X^n}:\ \mathbb E c(X^n)\le P}\frac1nI(X^n;Y^n)=f(P)$.

:::

::: {.proof}

1. "$\ge$": use $P_{X^n}=P_X^n$.

2. "$\le$": by @prp-single-letter and the definition of $f$, $I(X^n;Y^n)\le\sum_jI(X_j;Y_j)\le\sum_jf(\mathbb E c(X_j))$.

3. By concavity of $f$ (Jensen), $\sum_jf(\mathbb E c(X_j))\le nf\bigl(\frac1n\sum_j\mathbb E c(X_j)\bigr)\le nf(P)$, because $f$ is non-decreasing. $\square$

:::

::: {#thm-constrained-capacity .theorem name="Capacity under an input constraint"}

For a stationary memoryless channel with separable cost and admissible $P>P_0$,
$$C(P)=f(P)=\sup_{\mathbb E c(X)\le P}I(X;Y),$$
and in general $C_\epsilon(P)\le\frac{f(P)}{1-\epsilon}$.

:::

The converse is the weak converse (@thm-weak-converse) with the supremum restricted to inputs meeting the budget, together with @prp-constrained-single-letter. For the achievability, Feinstein's argument is repeated inside $F_n$.

::: {#thm-extended-feinstein .theorem name="Feinstein's lemma with a constraint set"}

For every $P_X$, $F\subset\mathcal X$, $\gamma>0$ and $\epsilon\in(0,1)$ there is an $(M,\epsilon)_{\max}$-code whose codewords lie in $F$ and
$$M\ \ge\ \gamma\bigl(\epsilon\,P_X(F)-\Pr[i(X;Y)<\log\gamma]\bigr).$$

:::

::: {.proof}

1. Repeat the greedy construction of @thm-feinstein but choose each new codeword $x\in F$.

2. Maximality gives $\Pr[i(x;Y)\ge\log\gamma,\,Y\notin E\mid X=x]<1-\epsilon$ for every $x\in F$. Average over $P_X$ restricted to $F$ (that is, integrate $\mathbf 1\{x\in F\}$):
$$\Pr\bigl[X\in F,\ i\ge\log\gamma,\ Y\notin E\bigr]<(1-\epsilon)P_X(F).$$

3. The left side is at least $P_X(F)-\Pr[i<\log\gamma]-\Pr[Y\in E]$, and $\Pr[Y\in E]\le\frac M\gamma$ as before.

4. Rearranging, $\epsilon P_X(F)<\Pr[i<\log\gamma]+\frac M\gamma$. $\square$

:::

::: {.proof}

*Proof of $C(P)\ge f(P)$ in @thm-constrained-capacity.*

1. Take $P_X$ with $\mathbb E c(X)<P$ and $I(X;Y)\ge f(P)-\delta$ (possible by concavity of $f$ for $P>P_0$). Use $P_{X^n}=P_X^n$ and $F_n$.

2. By the law of large numbers $P_X^n(F_n)\to1$. Take $\log M=n(I-2\delta)$, $\log\gamma=n(I-\delta)$. The previous theorem gives codes with error $\epsilon_n$ satisfying
$$\epsilon_n\,P_X^n(F_n)\le\Pr\Bigl[\sum_ji(X_j;Y_j)<n(I-\delta)\Bigr]+2^{-n\delta}\to0.$$

3. So $\epsilon_n\to0$, and rates up to $I-2\delta$ are achievable; let $\delta\to0$. $\square$

:::

## Gaussian channels

::: {#def-awgn .definition name="AWGN channel"}

The *additive white Gaussian noise channel* has $\mathcal A=\mathcal B=\mathbb R$, cost $c(x)=x^2$ and $Y=X+Z$ with $Z\sim\mathcal N(0,\sigma^2)$ independent of $X$; the input constraint is $\sum_kx_k^2\le nP$. Equivalently $Y^n=X^n+Z^n$ with $Z^n\sim\mathcal N(0,\sigma^2I_n)$.

:::

::: {#thm-awgn-capacity .theorem name="Capacity of the AWGN channel"}

$$C(P)=C_{\rm i}(P)=\frac12\log\Bigl(1+\frac P{\sigma^2}\Bigr)\quad\text{bits per use.}$$

:::

::: {.proof}

1. By @thm-constrained-capacity it suffices to compute $f(P)=\sup_{\mathbb E X^2\le P}I(X;X+Z)$.

2. $I(X;Y)=h(Y)-h(Y\mid X)=h(Y)-h(Z)=h(Y)-\frac12\log(2\pi e\sigma^2)$.

3. $\operatorname{Var}Y\le\mathbb E Y^2\le P+\sigma^2$, and the Gaussian has maximal differential entropy for a given variance (@thm-gaussian-maximum-entropy), so $h(Y)\le\frac12\log\bigl(2\pi e(P+\sigma^2)\bigr)$.

4. Equality holds for $X\sim\mathcal N(0,P)$, since then $Y\sim\mathcal N(0,P+\sigma^2)$. Subtracting gives $f(P)=\frac12\log(1+P/\sigma^2)$. $\square$

:::

With $\mathrm{SNR}=P/\sigma^2$ the capacity is $\frac12\log(1+\mathrm{SNR})$: about $\frac12\log\mathrm{SNR}$ at high signal-to-noise ratio, so each doubling of power buys half a bit, and about $\frac{\mathrm{SNR}}{2}\log e$ at low SNR. If the noise is not Gaussian but has variance $\sigma^2$ then
$$\frac12\log\Bigl(1+\frac P{\sigma^2}\Bigr)\le\sup_{\mathbb E X^2\le P}I(X;X+Z)\le\frac12\log\Bigl(1+\frac P{\sigma^2}\Bigr)+D\bigl(P_Z\,\|\,\mathcal N(\mathbb E Z,\sigma^2)\bigr),$$
so Gaussian noise is the worst noise (@prob-mit6441ps-8-q4); a discrete noise can have $D=\infty$ and infinite capacity.

::: {#thm-waterfilling .theorem name="Waterfilling"}

For $L$ parallel Gaussian branches $Y_j=X_j+Z_j$, $Z_j\sim\mathcal N(0,\sigma_j^2)$ independent, with total power $\sum_j\mathbb E X_j^2\le P$,
$$C=\frac12\sum_{j=1}^L\log^+\frac T{\sigma_j^2},\qquad\text{where }T\ge0\text{ solves }\ P=\sum_{j=1}^L(T-\sigma_j^2)^+ .$$

:::

::: {.proof}

1. By single-letterisation across branches and @thm-awgn-capacity applied to each branch, the optimal input is independent Gaussian with powers $P_j$, giving $C=\max\sum_j\frac12\log\bigl(1+\frac{P_j}{\sigma_j^2}\bigr)$ over $P_j\ge0$, $\sum_jP_j\le P$.

2. The objective is concave, so the KKT conditions are necessary and sufficient: there is $\lambda>0$ with $\frac1{2(\sigma_j^2+P_j)}=\lambda$ when $P_j>0$ and $\frac1{2\sigma_j^2}\le\lambda$ when $P_j=0$.

3. Put $T=\frac1{2\lambda}$. Then $P_j=T-\sigma_j^2$ if $\sigma_j^2<T$ and $P_j=0$ otherwise, that is $P_j=(T-\sigma_j^2)^+$, and $\frac12\log(1+P_j/\sigma_j^2)=\frac12\log^+\frac T{\sigma_j^2}$. $\square$

:::

The picture is a vessel whose floor has height $\sigma_j^2$ in branch $j$, filled with water of total volume $P$ to the common level $T$: quiet branches get more power, branches noisier than the level $T$ get none.
