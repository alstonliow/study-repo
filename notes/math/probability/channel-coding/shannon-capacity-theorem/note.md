---
title: "Channel Capacity and Shannon's Noisy-Channel Theorem"
sources: [mit6441-16]
requires: [math/probability/channel-coding/achievability-bounds]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 16, Sections 16.2 and 16.3, in our own wording; proofs written out in steps. Overlap proposal: channel-capacity (EECS 126) states the same theorem and proves it for the erasure channel only; this note proves it for all stationary memoryless channels, so thm-channel-coding there could point here. Skipped: examples of DMCs (Section 16.4) and information-stable channels. -->

Block coding turns the one-shot limits of the last two notes into an asymptotic rate. A *channel* is a family of kernels, one per blocklength; its capacity is the best exponential growth rate of the number of messages.

::: {#def-shannon-capacity .definition name="Channel, capacity"}

A *channel* is a sequence of random transformations $P_{Y^n\mid X^n}\colon\mathcal A^n\to\mathcal B^n$, $n=1,2,\dots$. It is *stationary memoryless* if $P_{Y^n\mid X^n}=\prod_{i=1}^nP_{Y\mid X}(y_i\mid x_i)$. An $(n,M,\epsilon)$-code is an $(M,\epsilon)$-code for the $n$-th kernel, and
$$M^*(n,\epsilon)=\max\{M:\exists\,(n,M,\epsilon)\text{-code}\}.$$
The *$\epsilon$-capacity* and the *Shannon capacity* are
$$C_\epsilon=\liminf_{n\to\infty}\frac1n\log M^*(n,\epsilon),\qquad C=\lim_{\epsilon\to0^+}C_\epsilon .$$
The *information capacity* is $C_{\rm i}=\liminf_{n\to\infty}\frac1n\sup_{P_{X^n}}I(X^n;Y^n)$.

:::

The operational quantities $C_\epsilon$ and $C$ describe codes; $C_{\rm i}$ is an optimisation of an information measure, with no coding meaning of its own. The theorem below equates them. First, average error probability gives the same capacity as maximal error.

::: {#prp-average-maximal .proposition name="Average versus maximal error"}

For every $\tau\in(0,1)$,
$$\tau\,M^*\bigl(n,(1-\tau)\epsilon\bigr)\ \le\ M^*_{\max}(n,\epsilon)\ \le\ M^*(n,\epsilon).$$
Hence $C^{(\max)}=C$.

:::

::: {.proof}

1. The right inequality holds because a code with $P_{e,\max}\le\epsilon$ has $P_e\le\epsilon$.

2. Take an $(n,M,(1-\tau)\epsilon)$-code with codeword error probabilities $\lambda_j$, so $\frac1M\sum_j\lambda_j\le(1-\tau)\epsilon$. By Markov's inequality fewer than $(1-\tau)M$ codewords have $\lambda_j>\epsilon$.

3. Discard those ("expurgation"). At least $\tau M$ codewords remain, each with error at most $\epsilon$; the decoder is unchanged on their regions. $\square$

:::

::: {#prp-single-letter .proposition name="Single-letterisation"}

For a memoryless channel $\sup_{P_{X^n}}I(X^n;Y^n)=\sum_{i=1}^n\sup_{P_{X_i}}I(X_i;Y_i)$. For a stationary one, $C_{\rm i}=\sup_{P_X}I(X;Y)$.

:::

::: {.proof}

1. $I(X^n;Y^n)=H(Y^n)-H(Y^n\mid X^n)=H(Y^n)-\sum_iH(Y_i\mid X_i)\le\sum_i\bigl(H(Y_i)-H(Y_i\mid X_i)\bigr)=\sum_iI(X_i;Y_i)$, using subadditivity of entropy.

2. Equality holds for independent inputs, since then the $Y_i$ are independent. Choosing the optimal $P_{X_i}$ in each coordinate attains the sum. $\square$

:::

::: {#thm-shannon-channel-coding-capacity .theorem name="Shannon's noisy-channel coding theorem"}

For a stationary memoryless channel,
$$C=C_{\rm i}=\max_{P_X}I(X;Y),$$
and $C_\epsilon\le C_{\rm i}/(1-\epsilon)$ for every $\epsilon\in[0,1)$, while $C_\epsilon\ge C_{\rm i}$ for every $\epsilon\in(0,1]$.

:::

::: {.proof}

1. *Converse.* By the weak converse (@thm-weak-converse), $\log M^*(n,\epsilon)\le\frac{\sup I(X^n;Y^n)+h(\epsilon)}{1-\epsilon}$. Divide by $n$, let $n\to\infty$ and use @prp-single-letter: $C_\epsilon\le\frac{C_{\rm i}}{1-\epsilon}$, so $C\le C_{\rm i}$.

2. *Achievability.* Fix $\delta>0$ and take $P_{X^n}=P_X^n$ with $P_X$ achieving $I=I(X;Y)$. The information density is a sum, $i(X^n;Y^n)=\sum_{j=1}^ni(X_j;Y_j)$, of i.i.d. terms of mean $I$.

3. Apply Shannon's bound (@thm-shannon-bound) with $\log M=n(I-2\delta)$ and $\tau=n\delta$:
$$\epsilon_n\le\Pr\Bigl[\sum_{j=1}^ni(X_j;Y_j)\le n(I-\delta)\Bigr]+2^{-n\delta}.$$

4. By the weak law of large numbers the right side tends to $0$. So every rate $R<I$ has $(n,2^{nR},\epsilon_n)$-codes with $\epsilon_n\to0$, hence $C_\epsilon\ge I$ for every $\epsilon>0$, and $C\ge C_{\rm i}$. $\square$

:::

Examples: $\mathrm{BSC}(\delta)$ has $I(X;Y)=\log2-h(\delta)$ maximised by a uniform input, so $C=1-h(\delta)$ bits. For $\delta=0.11$ this is $0.5$ bit per use, so a block of $1000$ uses carries about $500$ bits asymptotically; the lectures bound the true $\log M^*(1000,10^{-3})$ between $414$ and $416$ by computable bounds, which shows how much the finite-blocklength correction matters.

That correction is quantified by the central limit theorem applied in step 4. If the optimal input has $V=\operatorname{Var}\,i(X^*;Y^*)<\infty$ then
$$\log M^*(n,\epsilon)\ \ge\ nC-\sqrt{nV}\,Q^{-1}(\epsilon)+o(\sqrt n),$$
with $Q$ the Gaussian tail function (quoted; the matching upper bound is the dispersion analysis of later lectures).
