---
title: "Shor's Nine-Qubit Code and Syndrome Measurement"
sources: [dewolfqc-21]
requires: [cs/quantum-error-correction/quantum-errors, cs/quantum-foundations/measurement]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 21 (Quantum error-correcting codes), in our own wording. -->

A quantum error-correcting code encodes logical qubits into more physical qubits so that errors on some of them can be undone. The first and simplest, due to Shor, combines the classical repetition code against bit flips with a repetition in the Hadamard basis against phase flips.

::: {#def-shor-code .definition name="Shor's 9-qubit code"}

One logical qubit is encoded in nine physical qubits by

$$
|0\rangle\mapsto|\overline0\rangle=\tfrac1{\sqrt8}\big(|000\rangle+|111\rangle\big)^{\otimes3},\qquad
|1\rangle\mapsto|\overline1\rangle=\tfrac1{\sqrt8}\big(|000\rangle-|111\rangle\big)^{\otimes3}.
$$

The two-dimensional space $\{\alpha|\overline0\rangle+\beta|\overline1\rangle\}$ is the *codespace*.

:::

By linearity it suffices to correct the basis states $|\overline0\rangle,|\overline1\rangle$.

::: {#prp-shor-syndrome .proposition name="The error syndrome"}

There is a unitary $U$ on the $9$ code qubits and $4+2$ auxiliary qubits, started in $|0^4\rangle|0^2\rangle$, such that for a bit flip $X_i$ on qubit $i$ and a phase flip $Z_j$ on qubit $j$ in block $j'\in\{1,2,3\}$ (and $X_0=Z_0=I$, $j'=0$ for no error),

$$
U\big(X_iZ_j|\overline0\rangle|0^4\rangle|0^2\rangle\big)=X_iZ_j|\overline0\rangle\,|i\rangle|j'\rangle ,
$$

and the same for $|\overline1\rangle$.

:::

::: {.proof}

1. *Bit flips.* A flip on one of the three qubits of a block is located as the minority bit in that block, in each of the three blocks separately. $U$ writes the position $e_b\in\{0,\dots,9\}$ of the flipped qubit (or $0$) in $4$ auxiliary qubits. (What happens for several flips is left unspecified.)

2. *Phase flips.* A phase flip on any qubit of a block changes the relative sign of $|000\rangle\pm|111\rangle$ in that block, so comparing the relative signs of the three blocks locates the block $e_p\in\{0,1,2,3\}$ whose sign differs, written in $2$ auxiliary qubits. The exact qubit in the block is not found, but that is not needed.

3. Both detections only read the pattern of the error and act in the same way on $|\overline0\rangle$ and $|\overline1\rangle$, so one unitary $U$ does both, as stated.

:::

The pair $(e_b,e_p)=(i,j')$ is the *error syndrome*. The correction procedure measures the $6$ auxiliary qubits in the computational basis and then applies $X$ to qubit $e_b$ (nothing if $e_b=0$) and $Z$ to any one qubit of block $e_p$ (nothing if $e_p=0$): a phase flip on any qubit of a block has the same effect on the codespace as on any other qubit of that block. A $Y$ error on qubit $i$ is the case $i=j$, and is also corrected. So one Pauli error on any of the nine qubits is perfectly corrected.

::: {#thm-shor-code-corrects .theorem name="The 9-qubit code corrects every single-qubit error"}

Any error on one qubit, and more generally any error of the form $E=(\alpha_0I+\sum_i\alpha_iX_i)(\beta_0I+\sum_j\beta_jZ_j)$, is corrected by syndrome measurement and the corresponding Pauli.

:::

::: {.proof}

1. Expanding, $E|\overline0\rangle=\sum_{i,j=0}^9\alpha_i\beta_jX_iZ_j|\overline0\rangle$.

2. Adding $|0^4\rangle|0^2\rangle$ and applying $U$ gives, by @prp-shor-syndrome and linearity, $\sum_{i,j}\alpha_i\beta_jX_iZ_j|\overline0\rangle|i\rangle|j'\rangle$.

3. Measuring the auxiliary qubits gives a syndrome $(i,j')$ and collapses the state to $X_iZ_j|\overline0\rangle|i\rangle|j'\rangle$: the continuum of possible errors has been discretised to Pauli errors.

4. Applying $X_i$ and $Z$ on block $j'$ returns the code qubits to $|\overline0\rangle$ (with $Z_{j}$ and $Z$ on another qubit of the same block agreeing on the codespace). If the syndrome is $(0,0)$, the state has collapsed to $|\overline0\rangle$ and the measurement itself has removed the error.

:::

Correction needs fresh auxiliary qubits each time, and the measured syndrome is discarded: error correction acts like a refrigerator that pumps noise out of the system into the environment. The encoding increases the number of places where an error can occur (from $1$ qubit to $9$, or $15$ with auxiliaries, and several time steps), so it only pays if the error probability $p$ is so small that two or more errors in the code are rarer than one error on the bare qubit (@sec-cs-quantum-error-correction-threshold-theorem). Better codes exist: five physical qubits suffice to encode one logical qubit and correct one error, and there are asymptotically good codes encoding $k$ logical qubits into $O(k)$ physical qubits and correcting errors on a constant fraction of them.
