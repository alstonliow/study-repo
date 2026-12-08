---
title: "Fixed-Length Compression and the Slepian–Wolf Problem"
sources: [mit6441-7]
requires: [math/probability/lossless-compression/optimal-variable-length-codes, math/probability/information-measures/conditional-divergence-and-chain-rules]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 7 (Sections 7.1, 7.3, 7.4), in our own wording; proofs written out in steps. Skipped: linear compression over finite fields and the multi-terminal Slepian–Wolf region (Sections 7.2, 7.5). Overlap proposal: the AEP version of the source coding theorem in source-coding is the i.i.d. special case of the limit below. -->

If a small probability of failure is allowed, all codewords may have the same length $k$. The best error probability is then a tail of the optimal variable-length code, so the two compression problems of Lecture 6 and 7 are one problem.

::: {#def-almost-lossless-code .definition name="Almost lossless code"}

A $(k,\epsilon)$-code for a discrete $X$ is a pair $f\colon\mathcal X\to\{0,1\}^k$, $g\colon\{0,1\}^k\to\mathcal X\cup\{e\}$ with $g(f(x))\in\{x,e\}$ for all $x$ and $\Pr[g(f(X))=e]\le\epsilon$. Write
$$\epsilon^*(X,k)=\inf\{\epsilon:\exists\,(k,\epsilon)\text{-code}\}.$$

:::

::: {#thm-fixed-length-limit .theorem name="Fundamental limit of fixed-length compression"}

With $f^*$ the optimal compressor of @def-lossless-compressor,
$$\epsilon^*(X,k)=\Pr[\ell(f^*(X))\ge k]=1-\text{(sum of the }2^k-1\text{ largest masses of }X).$$

:::

::: {.proof}

1. A $(k,\epsilon)$-code decodes correctly on the set $C=\{x:g(f(x))=x\}$. Different elements of $C$ have different codewords, and $g(f(x))=e$ is allowed for one codeword, so $|C|\le2^k-1$ once the "erasure" word is reserved. Hence $\Pr[X\in C]\le$ sum of the $2^k-1$ largest masses.

2. Conversely, map the $2^k-1$ most likely symbols to distinct strings other than $1^k$, map everything else to $1^k$, and let $g$ output $e$ on $1^k$. The error probability is the stated tail.

3. The symbols with $\ell(f^*(x))\ge k$ are exactly those outside the $2^k-1$ most likely, since $1+2+\dots+2^{k-1}=2^k-1$. $\square$

:::

Allowing undetected errors changes little: the best such error probability is $1-$(sum of the $2^k$ largest masses), which lies between $\epsilon^*(X,k+1)$ and $\epsilon^*(X,k)$.

::: {#thm-fixed-length-bounds .theorem name="Non-asymptotic bounds"}

For every $\tau>0$,
$$\Pr\Bigl[\log_2\tfrac1{P_X(X)}>k+\tau\Bigr]-2^{-\tau}\ \le\ \epsilon^*(X,k)\ \le\ \Pr\Bigl[\log_2\tfrac1{P_X(X)}\ge k\Bigr].$$

:::

::: {.proof}

1. *Upper bound.* Keep the symbols with $P_X(x)>2^{-k}$. There are fewer than $2^k$ of them, so they fit in $2^k-1$ codewords; the rest are erased.

2. *Lower bound.* Let $C$ be the correctly decoded set, $|C|\le2^k$. Then $\Pr[X\in C]\le\Pr[\log_2\frac1{P_X(X)}\le k+\tau]+\sum_{x\in C,\,P_X(x)<2^{-k-\tau}}P_X(x)$, and the last sum is at most $2^k\cdot2^{-k-\tau}=2^{-\tau}$. $\square$

:::

For an i.i.d. source $S^n$ the law of large numbers and the central limit theorem for $\frac1n\log\frac1{P_{S^n}(S^n)}$ give Shannon's theorem and its refinement
$$\lim_{n\to\infty}\epsilon^*(S^n,nR)=\begin{cases}0,&R>H(S),\\1,&R<H(S),\end{cases}\qquad
\lim_{n\to\infty}\epsilon^*\bigl(S^n,nH(S)+\sqrt{nV(S)}\,\gamma\bigr)=1-\Phi(\gamma),$$
with $V(S)=\operatorname{Var}\log\frac1{P_S(S)}$ and $\Phi$ the standard normal distribution function (provided $V(S)<\infty$).

## Side information

Let $(X,Y)\sim P_{XY}$ where $Y$ is a correlated variable known to the decoder.

::: {#def-side-information-code .definition name="Compression with side information"}

A *$(k,\epsilon)$ side-information code* has $f\colon\mathcal X\times\mathcal Y\to\{0,1\}^k$ and $g\colon\{0,1\}^k\times\mathcal Y\to\mathcal X\cup\{e\}$ with error at most $\epsilon$; its limit is $\epsilon^*(X\mid Y,k)$. In a *Slepian–Wolf code* the compressor sees only $X$: $f\colon\mathcal X\to\{0,1\}^k$, with limit $\epsilon^*_{\rm SW}(X\mid Y,k)$, and undetected errors are allowed.

:::

When both sides see $Y$, conditioning on $Y=y$ reduces to compressing $P_{X\mid Y=y}$, so $\epsilon^*(X\mid Y,k)=\mathbb E_Y\,\epsilon^*(P_{X\mid Y},k)$ and @thm-fixed-length-bounds applies with $P_X$ replaced by $P_{X\mid Y}$. For i.i.d. pairs the limit is $0$ for $R>H(S\mid T)$ and $1$ for $R<H(S\mid T)$.

::: {#thm-slepian-wolf .theorem name="Slepian–Wolf"}

For every $\tau>0$,
$$\epsilon^*(X\mid Y,k)\ \le\ \epsilon^*_{\rm SW}(X\mid Y,k)\ \le\ \Pr\Bigl[\log_2\tfrac1{P_{X\mid Y}(X\mid Y)}\ge k-\tau\Bigr]+2^{-\tau}.$$
Consequently, for i.i.d. pairs $(S_i,T_i)$, compressing $S^n$ down to $nR$ bits with $T^n$ known only at the decoder is possible with vanishing error exactly when $R>H(S\mid T)$.

:::

::: {.proof}

1. The left inequality holds because seeing $Y$ at the compressor cannot hurt.

2. *Random binning.* Draw an independent uniform codeword $c_x\in\{0,1\}^k$ for each $x\in\mathcal X$ and set $f(x)=c_x$. Given the codeword $w$ and $y$, the decoder outputs the unique $x$ with $c_x=w$ and $\log_2\frac1{P_{X\mid Y}(x\mid y)}<k-\tau$ (called *$y$-plausible*), and $0$ otherwise.

3. An error occurs if $X$ itself is not plausible, with probability $\Pr[\log\frac1{P_{X\mid Y}}\ge k-\tau]$, or if another plausible $x'\neq X$ lands in the same bin.

4. For fixed $y$ there are fewer than $2^{k-\tau}$ plausible $x'$ (their masses exceed $2^{-(k-\tau)}$ and sum to at most $1$), and each collides with $X$ with probability $2^{-k}$. By the union bound the collision probability is at most $2^{k-\tau}2^{-k}=2^{-\tau}$.

5. Averaging over the random code, there is a deterministic code with at most this error. The converse for i.i.d. pairs is the left inequality combined with the limit for $\epsilon^*(S^n\mid T^n,nR)$. $\square$

:::

The compressor does not need to know $T^n$ and still pays only $H(S\mid T)$ bits per symbol. The guarantee must allow undetected errors: if every wrong decoding had to be flagged, the savings from side information would be lost.
