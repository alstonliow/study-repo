---
title: "Multiple-Access Channel"
sources: [mit6441-26]
requires: [math/probability/channel-coding/gaussian-channels]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 26 (Sections 26.1 and 26.3) and the Gaussian MAC of Lecture 27, in our own wording. Achievability uses the lecture's one-shot lemma (26.1), cited, not reproved. Skipped: examples of MACs, maximal error and zero-error capacity (Lecture 27). -->

Several senders sharing one receiver can do better than taking turns: random access protocols such as ALOHA reach about $0.37$ of the single-user capacity, while coding that resolves collisions can make the sum rate exceed it. Two users suffice; $N$ users are the same with more inequalities.

::: {#def-mac-code .definition name="Multiple-access channel, code and capacity region"}

A MAC is a kernel $P_{Y|A,B}$ with two inputs. An $(n,M_1,M_2,\epsilon)$ code has encoders $f_1\colon[M_1]\to\mathcal A^n$, $f_2\colon[M_2]\to\mathcal B^n$ and a decoder $g\colon\mathcal Y^n\to[M_1]\times[M_2]$ with $P[(\hat W_1,\hat W_2)\ne(W_1,W_2)]\le\epsilon$ for independent uniform messages. The *capacity region* $\mathcal C$ is the closure of the set of $(R_1,R_2)$ for which codes with $M_i=2^{nR_i}$ and $\epsilon\to0$ exist.

:::

::: {#thm-mac-capacity-region .theorem name="MAC capacity region"}

For a stationary memoryless MAC,
$$\mathcal C=\operatorname{co}\bigcup_{P_A,P_B}\operatorname{Penta}(P_A,P_B),\qquad
\operatorname{Penta}(P_A,P_B)=\Bigl\{\begin{aligned}&0\le R_1\le I(A;Y\mid B)\\&0\le R_2\le I(B;Y\mid A)\\&R_1+R_2\le I(A,B;Y)\end{aligned}\Bigr\},$$
with $A\perp B$ in each $\operatorname{Penta}$, and $\operatorname{co}$ the convex hull. Equivalently the union is over $P_UP_{A|U}P_{B|U}$ with $I(\cdot\,;Y\mid B,U)$ and so on, which is already convex.

:::

::: {.proof}

1. *Convexity.* If $(R_1,R_2)$ is achievable with error $\epsilon/2$ at blocklength $n$ and $(R_1',R_2')$ likewise, time-sharing the two codes (first $n$ uses, then $n$ uses) gives a code of length $2n$ with rates $\frac12(R_1+R_1')$, $\frac12(R_2+R_2')$ and error at most $\epsilon$. Thus $\frac12\mathcal C_{\epsilon/2}+\frac12\mathcal C_{\epsilon/2}\subset\mathcal C_\epsilon$, and the limit is convex.

2. *Achievability.* Fix $P_A,P_B$ and a rate pair in the interior of $\operatorname{Penta}(P_A,P_B)$. Generate codewords i.i.d. from $P_A^n$ and $P_B^n$ and apply the one-shot random-coding bound for the MAC with three thresholds $\gamma_{12},\gamma_1,\gamma_2$ (one for the joint information density and one for each conditional one). The error is at most the probability that one of the three empirical averages of $i(A_k,B_k;Y_k)$, $i(A_k;Y_k|B_k)$, $i(B_k;Y_k|A_k)$ falls below its threshold, plus $2^{n(R_1+R_2)}e^{-\gamma_{12}}+2^{nR_1}e^{-\gamma_1}+2^{nR_2}e^{-\gamma_2}$. By the weak law the first part vanishes and with $\log\gamma=n(I-\delta)$ the second does too inside the interior.

3. *Converse.* Test the actual joint law against the law $Q$ under which the decoder's output is independent of $(W_1,W_2)$. The decoder is right with probability $\ge1-\epsilon$ under $P$ and $\frac1{M_1M_2}$ under $Q$, so by data processing for divergence and a minimisation over $Q$ of the form $P_{A^nB^n}Q_{Y^n}$, $d(1-\epsilon\|\frac1{M_1M_2})\le I(A^n,B^n;Y^n)$ and $R_1+R_2\le\frac1nI(A^n,B^n;Y^n)+o(1)$.

4. The same argument with the second message known gives $R_1\le\frac1nI(A^n;Y^n|B^n)+o(1)$, and symmetrically for $R_2$. For a memoryless channel, $I(A^n,B^n;Y^n)\le\sum_kI(A_k,B_k;Y_k)$ and $I(A^n;Y^n|B^n)\le\sum_kI(A_k;Y_k|B_k)$. So $(R_1,R_2)$ lies in the average of the pentagons $\operatorname{Penta}(P_{A_k},P_{B_k})$, hence in the convex hull of their union.

:::

The *sum capacity* is $C_{\rm sum}=\max_{A\perp B}I(A,B;Y)$ and sits on the dominant face of the pentagon. For the Gaussian MAC $Y=A+B+Z$, $Z\sim\mathcal N(0,\sigma^2)$ with powers $P_1,P_2$ the union collapses to one pentagon with Gaussian inputs: $R_1\le\frac12\log(1+\frac{P_1}{\sigma^2})$, $R_2\le\frac12\log(1+\frac{P_2}{\sigma^2})$, $R_1+R_2\le\frac12\log(1+\frac{P_1+P_2}{\sigma^2})$; the corner points are reached by decoding one user treating the other as noise and then subtracting it (successive cancellation).
