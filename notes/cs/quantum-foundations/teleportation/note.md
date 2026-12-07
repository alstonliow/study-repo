---
title: "Quantum Teleportation"
sources: [dewolfqc-1]
requires: [cs/quantum-foundations/unitary-gates, cs/quantum-foundations/measurement]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 1 (Example: quantum teleportation), in our own wording. -->

Without further resources a qubit cannot be sent over a classical channel, because its amplitudes may need infinitely many bits. If the sender and receiver share an EPR pair, two classical bits suffice.

::: {#def-teleportation .definition name="Teleportation protocol"}

Alice holds a qubit $|\phi\rangle=\alpha_0|0\rangle+\alpha_1|1\rangle$ she wants to send to Bob. They share the EPR pair $\frac1{\sqrt2}(|00\rangle+|11\rangle)$, Alice holding the left qubit and Bob the right one, so the three qubits are in the state $|\phi\rangle\otimes\frac1{\sqrt2}(|00\rangle+|11\rangle)$, the first two belonging to Alice.

1. Alice applies a CNOT to her two qubits (the first as control) and then a Hadamard gate to her first qubit.
2. She measures both qubits in the computational basis and sends the two result bits $a,b$ (first and second qubit) to Bob over a classical channel.
3. Bob applies $X$ to his qubit if $b=1$, and then $Z$ if $a=1$.

:::

::: {#fig-teleportation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0,0)}]
\draw (0.5,-0.0) -- (9.9,-0.0);
\node[lab, anchor=east] at (0.45,-0.0) {$|\phi\rangle$};
\draw (0.5,-0.95) -- (9.9,-0.95);
\node[lab, anchor=east] at (0.45,-0.95) {$|0\rangle$};
\draw (0.5,-1.9) -- (9.9,-1.9);
\node[lab, anchor=east] at (0.45,-1.9) {$|0\rangle$};
\node[lab, anchor=west] at (9.95,-1.9) {$|\phi\rangle$};
\node[box] at (0.9,-0.95) {$H$};
\draw (2.25,-1.9) -- (2.25,-0.95);
\node[dot] at (2.25,-0.95) {};
\draw[fill=white] (2.25,-1.9) circle (0.2); \draw (2.05,-1.9) -- (2.45,-1.9); \draw (2.25,-2.1) -- (2.25,-1.7);
\draw (3.6,-0.95) -- (3.6,-0.0);
\node[dot] at (3.6,-0.0) {};
\draw[fill=white] (3.6,-0.95) circle (0.2); \draw (3.4,-0.95) -- (3.8,-0.95); \draw (3.6,-1.15) -- (3.6,-0.75);
\node[box] at (4.95,-0.0) {$H$};
\node[box] at (6.3,-0.0) {\footnotesize meas.};
\node[box] at (6.3,-0.95) {\footnotesize meas.};
\draw (7.65,-1.9) -- (7.65,-0.95);
\node[dot] at (7.65,-0.95) {};
\draw[fill=white] (7.65,-1.9) circle (0.2); \draw (7.45,-1.9) -- (7.85,-1.9); \draw (7.65,-2.1) -- (7.65,-1.7);
\draw (9,-1.9) -- (9,-0.0);
\node[dot] at (9,-0.0) {};
\node[box] at (9,-1.9) {$Z$};

\end{scope}
\end{tikzpicture}
\end{center}
```

Teleportation. The two Alice qubits (top) are measured and the results $a,b$ control Bob's correction ($X$ if $b=1$, then $Z$ if $a=1$) on the bottom qubit. The first Hadamard and CNOT create the EPR pair.

:::

::: {#thm-teleportation-correct .theorem name="Teleportation is correct"}

After step 3 Bob's qubit is $\alpha_0|0\rangle+\alpha_1|1\rangle$, whatever the outcome $ab$ of Alice's measurement. Each of the four outcomes has probability $\frac14$.

:::

::: {.proof}

1. The initial state is $\frac1{\sqrt2}\big(\alpha_0|000\rangle+\alpha_0|011\rangle+\alpha_1|100\rangle+\alpha_1|111\rangle\big)$.

2. The CNOT on qubits $1,2$ turns $|100\rangle,|111\rangle$ into $|110\rangle,|101\rangle$ and fixes the others, giving $\frac1{\sqrt2}\big(\alpha_0|000\rangle+\alpha_0|011\rangle+\alpha_1|110\rangle+\alpha_1|101\rangle\big)$.

3. $H$ on qubit $1$ replaces $|0\rangle$ by $\frac1{\sqrt2}(|0\rangle+|1\rangle)$ and $|1\rangle$ by $\frac1{\sqrt2}(|0\rangle-|1\rangle)$. Collecting terms by Alice's two bits gives

$$
\tfrac12|00\rangle(\alpha_0|0\rangle+\alpha_1|1\rangle)+\tfrac12|01\rangle(\alpha_0|1\rangle+\alpha_1|0\rangle)+\tfrac12|10\rangle(\alpha_0|0\rangle-\alpha_1|1\rangle)+\tfrac12|11\rangle(\alpha_0|1\rangle-\alpha_1|0\rangle).
$$

4. Measuring Alice's qubits gives each $ab$ with probability $\frac14$ and leaves Bob with the corresponding qubit: $|\phi\rangle$ for $ab=00$; $X|\phi\rangle$ for $01$; $Z|\phi\rangle$ for $10$; and $\alpha_0|1\rangle-\alpha_1|0\rangle=XZ|\phi\rangle$ for $11$.

5. Bob's correction undoes this: $b=1$ applies $X$, then $a=1$ applies $Z$, and $ZX\cdot XZ=I$ in the case $ab=11$ (and $X^2=Z^2=I$ in the other cases).

:::

Alice's qubit is destroyed in step 2, so the qubit is moved, not copied, in line with @thm-no-cloning. If the original qubit was entangled with other qubits, Bob's qubit is entangled with them in the same way. Because Bob's correction depends on $a,b$, no information travels faster than the classical channel.

The same entangled pair also lets Alice send two classical bits with one qubit (*superdense coding*), by applying a Pauli matrix to her half and sending it to Bob; this is the subject of the exercises.
