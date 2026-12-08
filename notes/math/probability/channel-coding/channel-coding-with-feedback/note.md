---
title: "Channel Coding with Feedback"
sources: [mit6441-21, mit6441-27]
requires: [math/probability/channel-coding/shannon-capacity-theorem]
status: draft
---

<!-- Added 2026-12-08 from MIT 6.441 (Spring 2016), Lecture 21 (Section 21.1) and the definition of zero-error capacity from Lecture 27, in our own wording. Achievability of capacity with feedback is described, not proved. Skipped: Massey's directed information (21.2), variable-length and variable-power feedback codes (21.3), the examples of Lecture 27. -->

Feedback channels are common (a cheap uplink from the receiver to a power-limited satellite), so one asks what a noiseless return link buys. For a memoryless channel it buys no rate, only simpler codes and better error exponents.

::: {#def-feedback-code .definition name="Code with feedback"}

An $(n,M,\epsilon)$ code with feedback has encoders $f_t\colon[M]\times\mathcal B^{t-1}\to\mathcal A$, $t=1,\dots,n$, producing $X_t=f_t(W,Y^{t-1})$, and a decoder $g\colon\mathcal B^n\to[M]$ with $P[g(Y^n)\ne W]\le\epsilon$, where $W$ is uniform and $Y_t$ is the channel output on $X_t$. Write $M^*_{\rm fb}(n,\epsilon)$ for the largest $M$ and $C_{\rm fb}=\lim_{\epsilon\to0}\liminf_n\frac1n\log M^*_{\rm fb}(n,\epsilon)$.

:::

::: {#thm-feedback-capacity .theorem name="Feedback does not increase capacity (Shannon, 1956)"}

For a stationary memoryless channel, $C_{\rm fb}=C=\sup_{P_X}I(X;Y)$.

:::

::: {.proof}

1. $C_{\rm fb}\ge C$ since a code without feedback is a code with feedback.

2. *Converse.* With $W$ uniform, Fano's inequality (@thm-fano) gives $I(W;\hat W)\ge(1-\epsilon)\log M-\log2$, and $I(W;\hat W)\le I(W;Y^n)$ by data processing.

3. Chain rule: $I(W;Y^n)=\sum_{t=1}^nI(W;Y_t\mid Y^{t-1})$. Since $X_t$ is a function of $(W,Y^{t-1})$ and the channel is memoryless, $Y_t$ depends on $(W,Y^{t-1})$ only through $X_t$, so $I(W;Y_t\mid Y^{t-1})\le I(W,Y^{t-1};Y_t)=I(X_t,W,Y^{t-1};Y_t)=I(X_t;Y_t)\le C$. The last equality holds because $(W,Y^{t-1})\to X_t\to Y_t$ is a Markov chain.

4. Hence $(1-\epsilon)\log M-\log 2\le nC$, which gives $C_{\rm fb}\le C$.

:::

The converse never used the memorylessness of the whole sequence $(X_t)$, only that the channel acts letter by letter; without feedback the same chain rule gives the weak converse (@thm-weak-converse). Achievability with feedback is direct: both parties track the posterior $\pi_t=P_{W|Y^t}$, partition the messages by the next input letter so that the induced letter distribution is close to a capacity-achieving $P_{X^*}$, and then $\mathbb E[\log\pi_{t+1}(W)-\log\pi_t(W)\mid Y^t]=I(\tilde\pi_t,P_{Y|X})\approx C$; the posterior of the true message therefore grows to one at rate $C$ per use, like a random walk with drift $C$.

Where feedback does help is zero-error communication. The *zero-error capacity* $C_0$ is the largest rate of codes with $P_e=0$ (every pair of inputs distinguishable), and $C_{0,\rm fb}$ the same with feedback; for example for the polygon channel $P_{Y|X}(a|b)>0\iff a\in\{b,\,b+1\bmod L\}$ one has $C_{0,\rm fb}=\log\frac L2$. Homework 10 asks for the proofs; they are not given here.
