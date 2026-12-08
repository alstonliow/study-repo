---
title: "Fault-Tolerant Quantum Computation"
sources: [dewolfqc-21]
requires: [cs/quantum-error-correction/shor-nine-qubit-code, cs/quantum-error-correction/magic-states]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 21 (Fault-tolerant quantum computation), in our own wording; a sketch, as in the source. -->

Encoding a state protects it while idle; the computation must also act on encoded qubits. Decoding, operating and re-encoding is a recipe for disaster, because an error in the unprotected interval cannot be detected, so every operation has to be done *on the encoded qubits*.

The error-correction steps themselves (syndrome measurement and correction) are noisy circuits, and the worry is that they introduce more errors than they remove; it is like scooping water out of a leaky boat with a leaky bucket, doable if the holes are small.

::: {#def-transversal-gate .definition name="Transversal implementation"}

An operation on logical qubits is *transversal* if it is implemented by applying the corresponding gates qubit-by-qubit between the physical qubits of the code blocks, so that an error cannot spread within a block.

:::

An example is Steane's $7$-qubit code, which corrects one error: a logical Hadamard is $H^{\otimes7}$ on the block, and a logical CNOT between two blocks is CNOTs between the $7$ pairs of corresponding physical qubits (first with first, second with second, and so on). Adding the $T$-gate to $H$ and CNOT would give a universal gate set (@def-t-gate), but a fault-tolerant $T$-gate takes more work: the main idea is to use encoded magic states (@def-magic-state, and the exercise on the $T$-gate gadget).

Errors must not spread too fast. A CNOT whose control is erroneous and target is correct leaves both erroneous. Suppose the code corrects one error in each block. A transversal CNOT turns two blocks with one error in total into two blocks with at most one error each, which the code still handles, but never into one block with two errors, which it could not. This is why the transversal CNOT of Steane's code is useful. A full scheme also needs fault-tolerant state preparation and fault-tolerant measurement of logical qubits in the computational basis, which are not described here.
