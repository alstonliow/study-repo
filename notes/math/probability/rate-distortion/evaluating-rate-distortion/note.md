---
title: "Evaluating R(D) and Lossy Source-Channel Coding"
sources: [mit6441-25]
requires: [math/probability/rate-distortion/rate-distortion-theorem, math/probability/channel-coding/gaussian-channels]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 25 (Sections 25.1 and 25.3), in our own wording; proofs in steps. Skipped: the saddle-point analogue for rate-distortion (25.2) and the proof of the lossy JSCC achievability. -->

The minimisation defining $R(D)$ can be solved in closed form for the two basic sources. In both the optimal test channel is *backward*: the source equals the reproduction plus independent noise of the allowed distortion.

::: {#thm-rd-bernoulli .theorem name="Bernoulli source, Hamming distortion"}

For $S\sim\mathrm{Bern}(p)$, $p\le\frac12$, and $d(s,\hat s)=\mathbf 1\{s\ne\hat s\}$, $\ R(D)=\bigl(h(p)-h(D)\bigr)^+$.

:::

::: {.proof}

1. $D_{\max}=p$, so assume $D<p$.

2. *Achievability.* Let $\hat S\sim\mathrm{Bern}(p')\perp Z\sim\mathrm{Bern}(D)$ with $p'(1-D)+(1-p')D=p$ (so $p'<p$) and $S=\hat S+Z$ mod 2. This defines a forward channel with $P[S\ne\hat S]=D$ and $I(S;\hat S)=H(S)-H(S|\hat S)=h(p)-h(D)$.

3. *Converse.* For any $P_{\hat S|S}$ with $P[S\ne\hat S]\le D\le p\le\frac12$: $I(S;\hat S)=H(S)-H(S+\hat S\mid\hat S)\ge h(p)-H(S+\hat S)=h(p)-h\bigl(P[S\ne\hat S]\bigr)\ge h(p)-h(D)$, since $h$ is increasing on $[0,\frac12]$.

:::

::: {#thm-rd-gaussian .theorem name="Gaussian source, squared error"}

For $S\sim\mathcal N(0,\sigma^2)$ and $d(s,\hat s)=(s-\hat s)^2$, $\ R(D)=\frac12\log^+\frac{\sigma^2}{D}$.

:::

::: {.proof}

1. $D_{\max}=\sigma^2$, so assume $D<\sigma^2$.

2. *Achievability.* Let $\hat S\sim\mathcal N(0,\sigma^2-D)\perp Z\sim\mathcal N(0,D)$, $S=\hat S+Z$. Everything is jointly Gaussian and $I(S;\hat S)=\frac12\log\frac{\sigma^2}{D}$.

3. *Converse.* Let $P^*_{S|\hat S}$ be the backward channel of step 2. For any $P_{\hat S|S}$ with $\mathbb E(S-\hat S)^2\le D$, $I(S;\hat S)\ge\mathbb E\log\frac{P^*_{S|\hat S}(S|\hat S)}{P_S(S)}$, because the difference is a conditional divergence.

4. Evaluating the Gaussian densities, $\mathbb E\log\frac{P^*_{S|\hat S}}{P_S}=\frac12\log\frac{\sigma^2}{D}+\frac{\log e}{2}\,\mathbb E\bigl[\frac{S^2}{\sigma^2}-\frac{(S-\hat S)^2}{D}\bigr]\ge\frac12\log\frac{\sigma^2}{D}$, since $\mathbb ES^2=\sigma^2$ and $\mathbb E(S-\hat S)^2\le D$.

:::

The Gaussian formula is the extremal case: for any source with mean zero and variance $\sigma^2$ and squared error, the *Shannon lower bound* gives $\frac12\log^+\frac{\sigma^2}{D}-D(P_S\|\mathcal N(0,\sigma^2))\le R(D)\le\frac12\log^+\frac{\sigma^2}{D}$, the exact parallel of the bound for additive-noise capacity (@thm-awgn-capacity). As $D\to0$ for a source with a density, $R(D)=\frac12\log\frac{\sigma^2}D-D(P_S\|\mathcal N(0,\sigma^2))+o(1)$, so uniform scalar quantisation is asymptotically optimal up to $o(1)$.

::: {#def-lossy-jscc .definition name="Lossy joint source-channel coding"}

A $(k,n,D)$ code maps a source block $S^k$ to channel inputs $X^n$ and the output $Y^n$ to $\hat S^k$ with $\mathbb E\,d(S^k,\hat S^k)\le D$. The *bandwidth expansion factor* is $\rho=n/k$ channel uses per source symbol, and $\rho^*(D)=\limsup\min\{n/k\}$.

:::

::: {#thm-lossy-jscc .theorem name="Source-channel separation, lossy"}

For a stationary memoryless source and stationary memoryless channel, $\rho^*(D)\ge R_{\rm i}(D)/C_{\rm i}$, and equality $\rho^*(D)=R(D)/C$ holds when the distortion satisfies the lecture's growth assumption (automatic for bounded $d$).

:::

::: {.proof}

1. *Converse.* Any code gives a Markov chain $S^k\to X^n\to Y^n\to\hat S^k$, hence $\phi_{S^k}(D)\le I(S^k;\hat S^k)\le I(X^n;Y^n)\le nC_{\rm i}$ by data processing, and dividing by $k$ gives $R_{\rm i}(D)\le\rho C_{\rm i}$.

2. *Achievability* is the concatenation of a rate-$R(D)$ lossy code with a channel code of rate just below $C$; the assumption controls the distortion contributed by the rare channel decoding errors, as in the excess-to-average conversion of the previous notes.

:::

Separation can therefore be assumed without loss: compress to $R(D)$ bits per symbol, then transmit at rate $C$ bits per channel use.
