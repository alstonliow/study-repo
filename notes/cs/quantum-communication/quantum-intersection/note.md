---
title: "Intersection by Distributed Grover Search"
sources: [dewolfqc-16]
requires: [cs/quantum-communication/quantum-communication-models, cs/quantum-algorithms/grover]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 16 (Example 2), in our own wording. Aaronson-Ambainis and Razborov are cited. -->

The intersection (set disjointness) function is the second example of a quantum communication advantage, now a quadratic one that survives bounded error: Alice runs Grover's algorithm and asks Bob to evaluate the oracle.

::: {#def-intersection .definition name="Intersection"}

$\mathrm{INT}(x,y)=1$ iff there is an $i$ with $x_i=y_i=1$, for $x,y\in\{0,1\}^n$.

:::

This is the *appointment-scheduling* problem: $x$ and $y$ are the agendas, with a $1$ at position $i$ if the slot is free, and the aim is to find a common free slot. Let $z=x\wedge y$ be the bitwise AND. Then $\mathrm{INT}(x,y)=1$ iff $z$ has a solution of the search problem (@def-quantum-search-problem), and one needs a solution of $z$ itself.

::: {#thm-quantum-intersection .theorem name="Quantum protocol for intersection"}

There is a bounded-error quantum protocol for $\mathrm{INT}$ with $O(\sqrt n)$ messages of $O(\log n)$ qubits each, so $O(\sqrt n\log n)$ qubits in total.

:::

::: {.proof}

1. Alice runs Grover's algorithm (@thm-grover) for $z$. She can prepare the uniform initial state and apply the Hadamard transform and the reflection about it herself. The only step needing Bob is the phase query $O_{z,\pm}:|i\rangle\mapsto(-1)^{z_i}|i\rangle$ (@def-query-oracle); Grover makes $O(\sqrt n)$ of them.

2. To apply $O_{z,\pm}$ to $\sum_{i=1}^n\alpha_i|i\rangle$ Alice appends $x_i$ in a new qubit, by the unitary $|i\rangle|0\rangle\mapsto|i\rangle|x_i\rangle$, and sends

$$
\sum_i\alpha_i|i\rangle|x_i\rangle
$$

to Bob, a message of $\log n+1$ qubits.

3. Bob applies $|i\rangle|x_i\rangle\mapsto(-1)^{x_i\wedge y_i}|i\rangle|x_i\rangle$ and sends the state back.

4. Alice resets the last qubit to $|0\rangle$ (she knows $x$), leaving $\sum_i(-1)^{z_i}\alpha_i|i\rangle=O_{z,\pm}|\phi\rangle$.

5. So each Grover query costs two messages of $\log n+1$ qubits, and $O(\sqrt n)$ queries cost $O(\sqrt n\log n)$ qubits. Grover finds a solution (if one exists) with bounded error, and Alice checks the returned index against $x$ and, with Bob's one extra bit, $y$.

:::

::: {#fig-quantum-intersection-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (A) at (0,0) {Alice: Grover, knows $x$};
\node[box] (B) at (7,0) {Bob: knows $y$};
\draw[->, emph] (A.north east) to[bend left=18] node[lab, above] {$\sum_i\alpha_i|i\rangle|x_i\rangle$} (B.north west);
\draw[->, emph] (B.south west) to[bend left=18] node[lab, below] {$\sum_i(-1)^{x_i\wedge y_i}\alpha_i|i\rangle|x_i\rangle$} (A.south east);
\end{tikzpicture}
\end{center}
```

One phase query $O_{z,\pm}$ to $z=x\wedge y$, simulated by one round trip of $\log n+1$ qubits.

:::

Two matching results are cited. Aaronson and Ambainis gave a more complicated protocol with only $O(\sqrt n)$ qubits, and Razborov proved that every bounded-error quantum protocol for $\mathrm{INT}$ needs $\Omega(\sqrt n)$ qubits. Classical bounded-error protocols need $\Omega(n)$ bits (well known), so the gap is quadratic; unlike @sec-cs-quantum-communication-distributed-deutsch-jozsa, it holds also against randomised classical protocols.
