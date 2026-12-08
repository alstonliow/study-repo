---
title: "The Impossibility of Perfect Quantum Bit Commitment"
sources: [dewolfqc-18]
requires: [cs/quantum-information/schmidt-decomposition]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 18 (The impossibility of perfect bit commitment), in our own wording. -->

Key distribution assumes an eavesdropper. Bit commitment is a task between two parties who do not trust each other, and here entanglement defeats every quantum protocol that tries to be perfect.

::: {#def-bit-commitment .definition name="Bit commitment"}

Alice holds a bit $b$. A bit commitment protocol has two phases, each possibly with several rounds of communication.

1. *Commit*: Alice gives Bob a state that commits her to $b$ without telling him $b$.
2. *Reveal*: Alice sends $b$ and any further information that lets Bob check that it is the committed value.

The protocol is *binding* if Alice cannot change her mind, that is, cannot get Bob to open $1-b$, and *concealing* if Bob gets no information about $b$ before the reveal.

:::

A safe is the usual metaphor: in the commit phase Alice locks $b$ in a safe and sends it to Bob, in the reveal phase she sends the key. A perfect commitment would give *coin flipping* between distrustful parties: Alice commits to a random $b$, Bob sends a random $c$, Alice reveals $b$, and the coin is $b\oplus c$, a fair coin as long as one party is honest. Perfect coin flipping and bit commitment are impossible classically, and after BB84 there was hope that quantum protocols would achieve them; there are none.

::: {#thm-no-quantum-bit-commitment .theorem name="No perfectly concealing and binding quantum bit commitment"}

If a quantum bit commitment protocol is perfectly concealing, then it is not binding at all: after the commit phase Alice can change her committed value with certainty.

:::

::: {.proof}

1. Let $|\phi_b\rangle$ be the joint pure state of Alice and Bob after the commit phase when Alice honestly commits to $b$. (Assuming purity is without loss of generality, since mixedness comes from a part of the system that can be kept by one of the parties.)

2. Perfect concealing means that Bob's reduced state does not depend on $b$: $\mathrm{Tr}_A|\phi_0\rangle\langle\phi_0|=\mathrm{Tr}_A|\phi_1\rangle\langle\phi_1|$.

3. By @cor-same-reduced-state, the two states have Schmidt decompositions with the same coefficients and the same Bob vectors,

$$
|\phi_0\rangle=\sum_i\lambda_i|a_i\rangle|b_i\rangle,\qquad|\phi_1\rangle=\sum_i\lambda_i|a'_i\rangle|b_i\rangle,
$$

where $\{a_i\}$ and $\{a'_i\}$ are orthonormal sets on Alice's side.

4. The map $|a_i\rangle\mapsto|a'_i\rangle$ takes an orthonormal set to an orthonormal set, so it extends to a unitary $U$ acting on Alice's part only, and $(U\otimes I)|\phi_0\rangle=|\phi_1\rangle$.

5. So if she committed to $0$ and later prefers $1$, Alice applies $U$ locally and then runs the reveal phase as if she had committed to $1$ from the start. Bob cannot notice the switch, since Alice's operation does not change his reduced state.

:::

Hence the protocol is not binding. The proof is another instance of the general principle that nothing done on Alice's side of an entangled pure state can be seen by Bob.
