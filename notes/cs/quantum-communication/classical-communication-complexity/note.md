---
title: "Classical Communication Complexity and the Equality Protocol"
sources: [dewolfqc-16]
requires: [math/probability/random-variables/indicator-variables]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 16 (Classical communication complexity), in our own wording. Newman's theorem and the deterministic lower bound are cited. -->

Communication complexity, introduced by Yao, asks how many bits two parties must exchange to compute a function of their joint input; it is the setting in which quantum computers have their cleanest *provable* advantages.

::: {#def-communication-problem .definition name="Communication problem and protocol"}

Alice receives $x\in X$ and Bob receives $y\in Y$, with $(x,y)\in\mathcal D\subseteq X\times Y$. They want to compute $f(x,y)\in\{0,1\}$ (a *total* function if $\mathcal D=X\times Y$, a *partial* or *promise* function otherwise); usually $X=Y=\{0,1\}^n$. A *protocol* is a distributed algorithm in which Alice and Bob alternately compute locally and send messages; at the end one of them outputs a value. Its *cost* is the number of bits communicated on the worst input.

- A *deterministic* protocol must always output $f(x,y)$.
- A *bounded-error* protocol may use coin tosses and must output $f(x,y)$ with probability at least $2/3$ on every $(x,y)\in\mathcal D$. The coins are *private* if each party tosses its own, *public* (shared randomness) if both see the same random string.

:::

A public coin can simulate a private one and is potentially more powerful, but not by much.

::: {#thm-newman .theorem name="Newman's theorem"}

A bounded-error protocol with a public coin can be converted into a bounded-error protocol with private coins at an additional cost of $O(\log n)$ bits, for $n$-bit inputs.

:::

This is cited. The point of the theorem is that, for our purposes, "public coin" and "private coin" differ by at most a logarithmic term.

::: {#def-equality .definition name="Equality"}

$\mathrm{EQ}(x,y)=1$ if $x=y$ and $0$ otherwise, for $x,y\in\{0,1\}^n$.

:::

::: {#thm-equality-public-coin .theorem name="Equality with a public coin"}

There is a public-coin protocol for $\mathrm{EQ}$ with one-sided error at most $2^{-k}$ using $k$ bits of communication.

:::

::: {.proof}

1. Alice and Bob draw a random $r\in\{0,1\}^n$ from the shared coin. Alice sends the single bit $a=x\cdot r\bmod2$. Bob computes $b=y\cdot r\bmod2$ and declares "equal" iff $a=b$.

2. If $x=y$ then $a=b$ always.

3. If $x\ne y$, then $a\oplus b=(x\oplus y)\cdot r$ is the inner product of $r$ with a *nonzero* vector, which for uniform $r$ is a uniform bit. So $a\ne b$ with probability exactly $\frac12$.

4. Repeating with $k$ independent strings $r$ and declaring "equal" iff all $k$ comparisons agree gives error at most $2^{-k}$ with $k$ bits of communication.

:::

So equality, whose answer depends on all $n$ bits of $x$, is decided by sending a constant number of bits: Bob does not need to learn $x$. By @thm-newman it also has a private-coin protocol with $O(\log n)$ bits (an explicit one is an exercise of this chapter). In contrast, every *deterministic* protocol for equality needs $n$ bits (cited), so then Alice might as well send all of $x$. This gap between deterministic and randomised communication is the baseline against which the quantum protocols of the following notes are measured.
