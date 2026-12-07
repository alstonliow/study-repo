---
title: "Distributed Deutsch-Jozsa"
sources: [dewolfqc-16]
requires: [cs/quantum-communication/quantum-communication-models]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 16 (Example 1), in our own wording. The classical lower bound is cited. -->

The first exponential gap between quantum and classical communication (Buhrman, Cleve, Wigderson) is a distributed version of the Deutsch–Jozsa idea, stated directly as a promise version of equality.

::: {#def-distributed-dj .definition name="Distributed Deutsch-Jozsa problem"}

For $n$ a power of $2$, Alice and Bob receive $x,y\in\{0,1\}^n$ with the promise that either $x=y$, or $x$ and $y$ differ in exactly $n/2$ positions. They must decide which.

:::

::: {#thm-distributed-dj-protocol .theorem name="A $\log n$-qubit protocol"}

There is an errorless quantum protocol for the distributed Deutsch–Jozsa problem with one message of $\log n$ qubits.

:::

::: {.proof}

1. Alice prepares $\frac1{\sqrt n}\sum_{i=0}^{n-1}(-1)^{x_i}|i\rangle$ on $\log n$ qubits and sends it to Bob.

2. Bob applies the diagonal unitary $|i\rangle\mapsto(-1)^{y_i}|i\rangle$, getting $\frac1{\sqrt n}\sum_i(-1)^{x_i+y_i}|i\rangle$, then a Hadamard transform on every qubit (@thm-hadamard-transform), giving

$$
\frac1n\sum_{i=0}^{n-1}(-1)^{x_i+y_i}\sum_{j\in\{0,1\}^{\log n}}(-1)^{i\cdot j}|j\rangle .
$$

3. The amplitude of $|0^{\log n}\rangle$ is $\frac1n\sum_i(-1)^{x_i+y_i}$. If $x=y$ it equals $1$; if $x$ and $y$ differ in exactly $n/2$ positions, the sum has $n/2$ terms $+1$ and $n/2$ terms $-1$ and the amplitude is $0$.

4. Bob measures and outputs "equal" iff he sees $|0^{\log n}\rangle$. By step 3 the answer is always correct.

:::

::: {#fig-distributed-dj-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (A) at (0,0) {Alice: $x$};
\node[box] (B) at (6,0) {Bob: $y$};
\draw[->, emph] (A) -- node[lab, above] {$\frac1{\sqrt n}\sum_i(-1)^{x_i}|i\rangle$} node[lab, below] {$\log n$ qubits} (B);
\node[lab] at (6,-1.1) {phase $(-1)^{y_i}$, $H^{\otimes\log n}$, measure};
\end{tikzpicture}
\end{center}
```

One message suffices. Bob applies his phases, undoes the Fourier-type superposition, and sees the all-zero string iff $x=y$.

:::

Classically, this problem is hard only if errors are forbidden: Buhrman, Cleve and Wigderson used a deep combinatorial result of Frankl and Rödl to show that every errorless classical protocol needs at least $0.007n$ bits (cited). That is the first exponential separation of quantum and classical communication, $\log n$ qubits against $0.007n$ bits. It disappears once bounded error is allowed: Alice sends a few random pairs $(i,x_i)$, and if $x\ne y$ then half of the positions disagree, so Bob detects a difference with high probability, with $O(\log n)$ bits in total; the equality protocol of @thm-equality-public-coin does the same.
