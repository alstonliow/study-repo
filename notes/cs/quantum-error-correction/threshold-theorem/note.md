---
title: "Concatenated Codes and the Threshold Theorem"
sources: [dewolfqc-21]
requires: [cs/quantum-error-correction/fault-tolerant-computation]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 21 (Concatenated codes and the threshold theorem), in our own wording. The theorem is stated with the heuristic calculation, as in the source; the full proof is cited. -->

Concatenating a code with itself, as for the classical repetition code (@thm-repetition-error), reduces the error rate double-exponentially provided the physical error rate is below a constant: the fault-tolerance threshold.

Let a code encode one qubit into $C$ qubits, correct one error on any of its $C$ qubits, and use $D$ time steps per stage of error correction. Then a logical qubit has $CD$ locations at which an error can occur.

::: {#prp-one-level-error .proposition name="One level of encoding"}

If each location fails with probability $p$, the logical qubit fails in a stage (more than one error) with probability

$$
p'=\sum_{i=2}^{CD}\binom{CD}{i}p^i(1-p)^{CD-i}\ \le\ \binom{CD}{2}p^2\ \le\ (CD)^2p^2 .
$$

If $p<1/(CD)^2$ this gives $p'<p$.

:::

::: {.proof}

1. The failure event is "at least $2$ of the $CD$ locations err"; its probability is the stated sum.

2. By the union bound over pairs of locations the probability of two or more errors is at most $\binom{CD}2p^2\le(CD)^2p^2$.

3. If $p<1/(CD)^2$ then $(CD)^2p^2=\big((CD)^2p\big)p<p$.

:::

::: {#thm-threshold .theorem name="Threshold theorem (Aharonov and Ben-Or; Knill, Laflamme and Zurek)"}

There is a constant $p_{\rm th}>0$, the *fault-tolerance threshold*, such that if every physical operation fails independently with probability $p<p_{\rm th}$, then any quantum circuit of $T$ time steps can be simulated with error at most $\varepsilon$ by a fault-tolerant circuit with overhead $\mathrm{polylog}(T/\varepsilon)$ in qubits and time.

:::

The proof is cited. The idea: after $k$ levels of concatenation a logical qubit uses $C^k$ qubits and, by the calculation of @thm-repetition-error with $3$ replaced by $(CD)^2$, has logical error rate $O\big((CDp)^{2^k}\big)$ per stage. To survive $T=\mathrm{poly}(n)$ steps with high probability we need this to be $\ll1/T$, which $k=O(\log\log T)$ levels achieve. The blow-up in qubits and time is exponential in $k$, hence $2^{O(\log\log T)}=(\log T)^{O(1)}$, polylogarithmic (it can even be brought down to a constant factor, cited).

The threshold is not one number: it depends on the noise model, the allowed gate set and the code. The better the code (smaller $C$ and $D$), the higher the threshold. Rigorous lower bounds are about $0.1\%$ under reasonable noise assumptions, numerical evidence suggests that a few percent may be tolerable, and some upper bounds are known. The existence of a constant threshold is one of the most important results in quantum computing, the main answer to the skeptics: if experimentalists realise basic operations with error below the threshold in a scalable way, large quantum computers can be built, at least under the model of independent noise (correlated noise is harder but often still manageable). Experiments below threshold have started, and the engineering problem remains extremely hard.
