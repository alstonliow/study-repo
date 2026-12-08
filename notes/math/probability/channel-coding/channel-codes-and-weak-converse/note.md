---
title: "Channel Codes and the Weak Converse"
sources: [mit6441-14]
requires: [math/probability/information-measures/fano-and-le-cam]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 14, in our own wording; proofs written out in steps. Skipped: Assouad's lemma and its statistics application, the worked BSC(1000, 0.11) example. Overlap proposal: the definition of a code and capacity in channel-capacity (from EECS 126) is the rate version of the definitions here. -->

Compression studied one distribution and hypothesis testing two; now a whole kernel $P_{Y\mid X}$ is given and we choose which input words to use so that the output identifies the message. The first question is the best possible code, for a fixed number of channel uses.

::: {#def-channel-code .definition name="Channel code and fundamental limit"}

An *$M$-code* for $P_{Y\mid X}\colon\mathcal X\to\mathcal Y$ is an encoder $f\colon[M]\to\mathcal X$ and a decoder $g\colon\mathcal Y\to[M]\cup\{e\}$, giving the chain $W\to X\to Y\to\hat W$ with $W$ uniform on $[M]$. The codewords $c_i=f(i)$ form the codebook; $D_i=g^{-1}(i)$ are the decoding regions. Three error criteria:
$$P_e=\Pr[W\neq\hat W],\qquad P_{e,\max}=\max_{m}\Pr[\hat W\neq m\mid W=m],\qquad P_b=\frac1k\sum_{j=1}^k\Pr[S_j\neq\hat S_j]\ (M=2^k,\ W=S^k).$$
An *$(M,\epsilon)$-code* has $P_e\le\epsilon$, an *$(M,\epsilon)_{\max}$-code* has $P_{e,\max}\le\epsilon$. The fundamental limits are
$$M^*(\epsilon)=\max\{M:\exists\,(M,\epsilon)\text{-code}\},\qquad M^*_{\max}(\epsilon)=\max\{M:\exists\,(M,\epsilon)_{\max}\text{-code}\}.$$

:::

Thus $\log_2M^*(\epsilon)$ is the largest number of bits that can be sent through $P_{Y\mid X}$ with error at most $\epsilon$. For the binary symmetric channel $\mathrm{BSC}(n,\delta)$, which flips each of $n$ bits independently with probability $\delta$, uncoded transmission of $n$ bits fails with probability $1-(1-\delta)^n\approx1$; repeating each bit $l$ times or using Reed–Muller codes trades rate for reliability, and Shannon's theorem (@thm-shannon-channel-coding-capacity) predicts $\log M^*\approx n(1-h(\delta))$ bits.

::: {#prp-code-structure .proposition name="Deterministic optimal codes"}

1. For a fixed encoder, the decoder minimising $P_e$ is the maximum a posteriori decoder $g^*(y)=\arg\max_m\Pr[W=m\mid Y=y]$, which equals the maximum likelihood decoder $\arg\max_mP_{Y\mid X}(y\mid c_m)$ because $W$ is uniform; it can be taken deterministic.
2. For fixed $M$ and $P_{Y\mid X}$, a $P_e$-minimising encoder can be taken deterministic.

:::

::: {.proof}

1. Writing $\Pr[W=\hat W]=\sum_y P_Y(y)\Pr[\hat W=W\mid Y=y]$, each $y$ is best served by the $m$ of largest posterior. The posterior is proportional to $P_{Y\mid X}(y\mid c_m)$.

2. A randomised encoder is a deterministic encoder $\tilde f(m,U)$ with independent randomness $U$, so $P_e=\mathbb E_U[P_e(U)]$. Some $u_0$ has $P_e(u_0)\le P_e$. $\square$

:::

For maximal error probability this fails: with $M=2$ the problem is binary hypothesis testing and the best test minimising $\max\{1-\alpha,\beta\}$ is in general randomised.

::: {#prp-bit-block-error .proposition name="Bit error versus block error"}

If $M=2^k$, then $P_b\le P_e\le kP_b$.

:::

::: {.proof}

1. Pointwise, $\frac1k\sum_i\mathbf 1\{S_i\neq\hat S_i\}\le\mathbf 1\{S^k\neq\hat S^k\}\le\sum_i\mathbf 1\{S_i\neq\hat S_i\}$, the second by the union bound.

2. Take expectations. $\square$

:::

::: {#thm-weak-converse .theorem name="Weak converse"}

Every $M$-code for $P_{Y\mid X}$ has
$$\log M\le\frac{\sup_{P_X}I(X;Y)+h(P_e)}{1-P_e},\qquad\text{and if }M=2^k,\qquad k\le\frac{\sup_{P_X}I(X;Y)}{\log2-h(P_b)}.$$

:::

::: {.proof}

1. By data processing (@thm-data-processing-mutual-information) for $W\to X\to Y\to\hat W$,
$$\sup_{P_X}I(X;Y)\ge I(X;Y)\ge I(W;\hat W).$$

2. Since $W$ is uniform on $[M]$, the pair $(W,\hat W)$ has $\Pr[W=\hat W]=1-P_e$, while for independent copies it is $\frac1M$. Data processing for the divergence through the map $(w,\hat w)\mapsto\mathbf 1\{w=\hat w\}$ gives
$$I(W;\hat W)\ge d\bigl(1-P_e\,\big\|\,\tfrac1M\bigr)\ge-h(P_e)+(1-P_e)\log M,$$
where $d(a\Vert b)$ is the binary divergence; the last step drops the nonnegative term $P_e\log\frac{1}{1-1/M}$.

3. Solving for $\log M$ gives the first claim.

4. *Bit errors.* Write $W=S^k$. Then $I(X;Y)\ge I(S^k;\hat S^k)\ge\sum_iI(S_i;\hat S_i)$ (the bits are independent), and by data processing for the divergence $I(S_i;\hat S_i)\ge d(\Pr[S_i=\hat S_i]\Vert\tfrac12)$.

5. By convexity of $d(\cdot\Vert\tfrac12)$, $\sum_id(\Pr[S_i=\hat S_i]\Vert\tfrac12)\ge k\,d(1-P_b\Vert\tfrac12)=k(\log2-h(P_b))$. $\square$

:::

This is the first bound on $M^*$ of the course. It is called weak because for fixed $\epsilon<1$ it gives $\log M^*(n,\epsilon)\le\frac{nC}{1-\epsilon}+\dots$ with a factor $\frac1{1-\epsilon}$ that a strong converse removes. The matching lower bounds are the subject of @sec-math-probability-channel-coding-achievability-bounds.
