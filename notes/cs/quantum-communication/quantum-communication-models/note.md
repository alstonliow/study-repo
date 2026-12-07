---
title: "Models of Quantum Communication"
sources: [dewolfqc-16]
requires: [cs/quantum-communication/classical-communication-complexity, cs/quantum-information/holevo-and-low-dimensional-encodings]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 16 (The quantum question), in our own wording. -->

Give Alice and Bob quantum computers, and let them either send qubits or share EPR pairs: can they compute $f$ with less communication than classical protocols need?

::: {#def-quantum-protocol-models .definition name="Three models of quantum communication"}

1. *Qubit communication* (Yao). The total state has three parts: Alice's private space, the channel, Bob's private space, starting in $|x\rangle|0\rangle|y\rangle$. Alice applies a unitary to her space and the channel (this is her computation plus putting a message on the channel; the message length is the number of channel qubits she touches), then Bob does the same, and so on. At the end one party measures to produce the output. The cost is the number of qubits communicated.

2. *Entanglement plus classical channel* (Cleve–Buhrman). Alice and Bob start with arbitrarily many shared EPR pairs but may communicate only classical bits; only the communication is counted.

3. *Both*: unlimited EPR pairs and qubit communication.

:::

::: {#prp-model-equivalence .proposition name="The models are equivalent up to a factor 2"}

A qubit protocol with $c$ qubits can be simulated by an entanglement-assisted classical protocol with $2c$ bits, and models 2 and 3 are equivalent up to a factor $2$.

:::

::: {.proof}

1. By teleportation (@thm-teleportation-correct), one qubit is moved from one party to the other using one shared EPR pair and two classical bits. So every qubit message of a model-1 or model-3 protocol can be replaced by two classical bits, at the price of one EPR pair, which is free in models 2 and 3.

2. Conversely, classical bits are special cases of qubits (computational basis states), so a model-2 protocol is already a model-3 protocol with the same cost.

:::

An EPR pair also simulates a public coin: if both measure their halves in the computational basis they obtain the same uniformly random bit. Hence entanglement subsumes shared randomness, and all quantum protocols below immediately give entanglement-assisted classical-channel protocols.

## Is there anything to gain?

At first sight not. If $k$ classical bits are necessary, @thm-holevo says $k$ qubits cannot hold more information than $k$ bits, so one might expect about $k$ (or $k/2$ with superdense coding) qubits to be necessary. This argument is false: Alice and Bob do not have to transmit the information of the classical protocol, only the single bit $f(x,y)$. The next notes give four examples of provable gaps.

| Problem | Quantum | Classical | Type of gap |
|---|---|---|---|
| Distributed Deutsch–Jozsa | $\log n$ qubits | $\Omega(n)$ bits errorless; $O(\log n)$ with error | exponential, errorless only |
| Intersection (disjointness) | $\tilde O(\sqrt n)$ qubits | $\Omega(n)$ bits | quadratic, with error |
| Vector in subspace | $\log m$ qubits | $\Omega(m^{1/3})$ bits | exponential, with error, promise |
| Equality, no shared resources (SMP) | $O(\log n)$ qubits | $\Theta(\sqrt n)$ bits | exponential, total function |

These are provable advantages in a realistic model of computation, unlike Shor's algorithm (realistic model but no proven classical lower bound) and query separations (provable but with black-box access).
