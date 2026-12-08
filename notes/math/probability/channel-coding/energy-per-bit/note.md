---
title: "Energy per Bit"
sources: [mit6441-19]
requires: [math/probability/channel-coding/gaussian-channels]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 19, Section 19.1, in our own wording; proofs in steps. Skipped: continuous-time AWGN and the value of $N_0$ (19.2), bandwidth and fading (19.3-19.5), PPM error bound. -->

Capacity fixes the bits per channel use for a given power. A battery-powered sender with no time limit asks the opposite question: what is the least total energy that delivers $k$ bits? The answer is a universal constant, $-1.6$ dB.

::: {#def-energy-code .definition name="Energy-constrained code"}

On the channel $Y_i=X_i+Z_i$, $Z_i\sim\mathcal N(0,N_0/2)$ i.i.d. over unboundedly many uses, an $(E,2^k,\epsilon)$ code is an encoder $f\colon[2^k]\to\mathbb R^\infty$ with $\|f(m)\|_2^2\le E$ for all $m$ and a decoder $g$ with $P[g(f(W)+Z^\infty)\ne W]\le\epsilon$. The minimal energy is $E^*(k,\epsilon)=\min\{E:\exists\,(E,2^k,\epsilon)\text{ code}\}$.

:::

::: {#thm-minimal-energy-per-bit .theorem name="Minimal energy per bit"}

$$\lim_{\epsilon\to0}\ \limsup_{k\to\infty}\ \frac{E^*(k,\epsilon)}{k}=\frac{N_0}{\log_2e}\ ,\qquad\text{that is}\ \ \Bigl(\frac{E_b}{N_0}\Bigr)_{\min}=\frac1{\log_2e}\approx-1.6\ \text{dB}.$$

:::

::: {.proof}

1. *Converse.* Let $M=2^k$. Fano's inequality in the divergence form gives $-h(\epsilon)+(1-\epsilon)k\le d\bigl(1-\epsilon\,\|\,\tfrac1M\bigr)\le I(W;\hat W)$ (data processing for divergence, as in @thm-fano). By data processing for mutual information, $I(W;\hat W)\le I(X^\infty;Y^\infty)\le\sum_iI(X_i;Y_i)$.

2. Each term satisfies $I(X_i;Y_i)\le\frac12\log\bigl(1+\frac{\mathbb EX_i^2}{N_0/2}\bigr)\le\frac{\log e}{2}\cdot\frac{\mathbb EX_i^2}{N_0/2}$, using the Gaussian capacity bound (@thm-awgn-capacity) and $\log(1+x)\le x\log e$.

3. Summing, $\sum_iI(X_i;Y_i)\le\frac{\log e}{N_0}\sum_i\mathbb EX_i^2\le\frac{E\log e}{N_0}$. Hence $\frac{E^*(k,\epsilon)}{k}\ge\frac{N_0}{\log e}\bigl(1-\epsilon-\frac{h(\epsilon)}{k}\bigr)$.

4. *Achievability.* An $(n,2^k,\epsilon,P)$ code for the AWGN channel is an $(nP,2^k,\epsilon)$ energy code. Take $k_n=\lfloor\log M^*(n,\epsilon,P)\rfloor$; then $E^*(k_n,\epsilon)/k_n\le nP/\log M^*(n,\epsilon,P)$, and $\frac1n\log M^*\to\frac12\log\bigl(1+\frac P{N_0/2}\bigr)$ for every $\epsilon$ (strong converse, @thm-strong-converse, and the coding theorem).

5. Therefore $\limsup_n\frac{E^*(k_n,\epsilon)}{k_n}\le\inf_{P>0}\frac{P}{\frac12\log(1+P/(N_0/2))}=\lim_{P\to0}\frac{P}{\frac12\log(1+P/(N_0/2))}=\frac{N_0}{\log e}$, the infimum being approached as the power per use tends to zero.

:::

The limit is reached only with ever more channel uses at ever lower power, so the spectral efficiency (bits per use) at $-1.6$ dB is zero; any positive rate costs more energy per bit. Pulse-position modulation, which puts all the energy of codeword $m$ on the $m$-th coordinate, approaches the limit for large $2^k$.
