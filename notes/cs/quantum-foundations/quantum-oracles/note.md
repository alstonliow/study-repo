---
title: "Queries, Phase Kickback and Quantum Parallelism"
sources: [dewolfqc-2]
requires: [cs/quantum-foundations/quantum-circuits]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 2 (Quantum parallelism; the query model at the start of The early algorithms), in our own wording. -->

Most quantum algorithms access their input through a black box. This query model is simpler to analyse than the circuit model, and its two basic query types are interchangeable.

::: {#def-query-oracle .definition name="Query to an $N$-bit input"}

Let $x=(x_0,\dots,x_{N-1})\in\{0,1\}^N$ with $N=2^n$, accessed like a random-access memory. The *standard query* is the $(n+1)$-qubit unitary

$$
O_x:|i,b\rangle\mapsto|i,b\oplus x_i\rangle,\qquad i\in\{0,1\}^n,\ b\in\{0,1\},
$$

where the first $n$ qubits are the *address register* and the last qubit is the *target*. It is a permutation matrix, hence unitary, and it can be applied to a superposition of addresses. The complexity of an algorithm is the number of queries. The $N$ bits of $x$ must not be confused with the $n$ address bits.

:::

::: {#prp-phase-kickback .proposition name="Phase kickback"}

With the target in the state $|-\rangle=\frac1{\sqrt2}(|0\rangle-|1\rangle)=H|1\rangle$,

$$
O_x\big(|i\rangle|-\rangle\big)=(-1)^{x_i}|i\rangle|-\rangle .
$$

Hence one standard query implements the *phase query* $O_{x,\pm}:|i\rangle\mapsto(-1)^{x_i}|i\rangle$ on $n$ qubits.

:::

::: {.proof}

1. $O_x|i\rangle|-\rangle=\frac1{\sqrt2}\big(|i\rangle|x_i\rangle-|i\rangle|1\oplus x_i\rangle\big)$.

2. For $x_i=0$ this is $|i\rangle|-\rangle$; for $x_i=1$ it is $\frac1{\sqrt2}(|i\rangle|1\rangle-|i\rangle|0\rangle)=-|i\rangle|-\rangle$.

:::

::: {#fig-quantum-oracles-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0,0)}]
\draw (0.5,-0.0) -- (1.8,-0.0);
\node[lab, anchor=east] at (0.45,-0.0) {$|i\rangle$};
\node[lab, anchor=west] at (1.85,-0.0) {$(-1)^{x_i}|i\rangle$};
\draw (0.5,-0.95) -- (1.8,-0.95);
\node[lab, anchor=east] at (0.45,-0.95) {$|-\rangle$};
\node[lab, anchor=west] at (1.85,-0.95) {$|-\rangle$};
\path[draw=ink, fill=primarySoft] (0.4,0.38) rectangle (1.4,-1.33);
\node at (0.9,-0.48) {$O_x$};

\end{scope}
\end{tikzpicture}
\end{center}
```

Phase kickback: a standard query with the target in $|-\rangle$ leaves the target unchanged and multiplies the address state by $(-1)^{x_i}$.

:::

The target is left unchanged and is not entangled with the address register, so it can be thrown away or reused. With target $|+\rangle$ instead, $O_x$ acts as the identity, whatever $x$ is. The name *kickback* reflects that the information $x_i$ is written into the phase of the address.

## Quantum parallelism

::: {#prp-quantum-parallelism .proposition name="Quantum parallelism"}

If $f:\{0,1\}^n\to\{0,1\}^m$ has a classical circuit of size $s$, there is a quantum circuit $U_f$ of size $O(s)$ with $U_f|z\rangle|0^m\rangle=|z\rangle|f(z)\rangle$ for all $z$. Applying it to the uniform superposition gives

$$
U_f\Big(\frac1{\sqrt{2^n}}\sum_{z\in\{0,1\}^n}|z\rangle|0^m\rangle\Big)=\frac1{\sqrt{2^n}}\sum_{z}|z\rangle|f(z)\rangle .
$$

:::

The existence of $U_f$ is @prp-toffoli-classical, and the input superposition costs $n$ Hadamard gates (@thm-hadamard-transform). One application of $U_f$ thus produces $f(z)$ for all $2^n$ inputs, but measuring yields a single random pair $(z,f(z))$, no better than classical sampling. Algorithms must combine parallelism with interference.

The interference only works if the workspace is clean. A subroutine that leaves junk in a workspace register must undo it (*uncompute*) before it is applied to a superposition of inputs; otherwise the workspace becomes entangled with the address and the amplitudes that should cancel no longer do (see the exercises).
