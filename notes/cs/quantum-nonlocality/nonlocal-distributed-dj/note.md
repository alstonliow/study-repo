---
title: "A Non-Local Version of Distributed Deutsch-Jozsa"
sources: [dewolfqc-17]
requires: [cs/quantum-nonlocality/bell-nonlocality, cs/quantum-communication/distributed-deutsch-jozsa]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 17 (A non-local version of distributed Deutsch-Jozsa), in our own wording. -->

CHSH and magic square use one or two EPR pairs and show that classical strategies need *some* communication. A non-local version of distributed Deutsch–Jozsa, with $\log n$ EPR pairs, shows that classical strategies need *a lot* of communication (Brassard, Cleve, Tapp).

::: {#def-nonlocal-dj .definition name="Non-local Deutsch-Jozsa problem"}

Alice and Bob receive $x,y\in\{0,1\}^n$ with the promise of @def-distributed-dj: either $x=y$ or they differ in exactly $n/2$ positions. They output $a,b\in\{0,1\}^{\log n}$ with $a=b$ if $x=y$ and $a\ne b$ if they differ in $n/2$ positions.

:::

::: {#thm-nonlocal-dj-quantum .theorem name="Perfect strategy with $\log n$ EPR pairs"}

Alice and Bob can solve the non-local Deutsch–Jozsa problem perfectly without communication, sharing $\log n$ EPR pairs.

:::

::: {.proof}

1. They share $\frac1{\sqrt n}\sum_{i=0}^{n-1}|i\rangle|i\rangle$ ($\log n$ EPR pairs, with Alice's qubits written first and Bob's second).

2. Locally, Alice applies the phase $(-1)^{x_i}$ and Bob $(-1)^{y_i}$, giving $\frac1{\sqrt n}\sum_i(-1)^{x_i+y_i}|i\rangle|i\rangle$.

3. Both apply a Hadamard transform to their register. Using $H^{\otimes\log n}|i\rangle=\frac1{\sqrt n}\sum_a(-1)^{i\cdot a}|a\rangle$ the state is

$$
\frac1{n\sqrt n}\sum_{a,b\in\{0,1\}^{\log n}}\Big(\sum_{i=0}^{n-1}(-1)^{x_i+y_i+i\cdot(a\oplus b)}\Big)|a\rangle|b\rangle .
$$

4. Each measures in the computational basis and outputs the result, $a$ and $b$.

5. For every $a$ the amplitude of $|a\rangle|a\rangle$ is $\frac1{n\sqrt n}\sum_i(-1)^{x_i+y_i}$, which equals $\frac1{\sqrt n}$ if $x=y$ and $0$ if $x,y$ differ in $n/2$ positions.

6. If $x=y$ the probability that $a=b$ is $\sum_a\big(\frac1{\sqrt n}\big)^2=n\cdot\frac1n=1$; if they differ in $n/2$ positions it is $0$. So the outputs are as required with certainty.

:::

::: {#thm-nonlocal-dj-classical .theorem name="Classical strategies need $\Omega(n)$ communication"}

A classical protocol that solves the non-local Deutsch–Jozsa problem with success probability $1$ needs $\Omega(n)$ bits of communication.

:::

::: {.proof}

1. Suppose a protocol with $C$ bits of communication wins with probability $1$. Let Alice send her output $a$ to Bob in $\log n$ more bits.

2. Bob compares $a$ with his output $b$: they are equal iff $x=y$. This solves the *distributed* Deutsch–Jozsa problem without error with $C+\log n$ bits.

3. Every errorless classical protocol for that problem needs at least $0.007n$ bits (cited in @sec-cs-quantum-communication-distributed-deutsch-jozsa), so $C+\log n\ge0.007n$, that is $C\ge0.007n-\log n=\Omega(n)$.

:::

So a problem solved with no communication and $\log n$ EPR pairs needs, classically, a linear amount of communication, a far stronger separation than the "some communication" of the CHSH and magic square games.
