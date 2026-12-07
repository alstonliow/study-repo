---
title: "Holevo's Theorem and Low-Dimensional Encodings"
sources: [dewolfqc-15]
requires: [cs/quantum-information/mixed-states]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 15 (Quantum encodings and their limits), in our own wording. Holevo's theorem is cited, not proved; the low-dimensional bound is proved. -->

A state on $m$ qubits has $2^m$ amplitudes, yet it cannot carry more than $m$ classical bits of accessible information; this is the basic limit on quantum encodings of classical data.

::: {#thm-holevo .theorem name="Holevo's theorem (consequence of Cleve, van Dam, Nielsen, Tapp)"}

Let Alice try to communicate a classical string $x$ to Bob.

1. If she sends $m$ qubits and they share no entanglement, Bob gets at most $m$ bits of information about $x$.

2. If she sends $m$ qubits and they share arbitrary entanglement, Bob gets at most $2m$ bits of information about $x$, however many qubits Bob sends back.

3. If she sends $m$ classical bits and they share arbitrary entanglement, Bob gets at most $m$ bits of information about $x$.

:::

"Information" means mutual information between $x$ and Bob's classical measurement outcome (@def-relative-entropy). We only cite the theorem; the proof goes through a quantum version of mutual information. Case 1 would be trivial for $m$ classical bits, and it says an $m$-qubit state is no better than $m$ bits for storing or transmitting classical data. Entanglement helps by exactly a factor $2$ in case 2, which is achieved by superdense coding, and not at all in case 3. This is why quantum protocols must beat classical ones by other means than packing information (see @sec-cs-quantum-communication-quantum-communication-models).

## A simple bound for few dimensions

When all that is needed is a bound of the type "few dimensions cannot encode many strings", a direct argument suffices (due to Nayak).

::: {#thm-low-dimensional-encoding .theorem name="Encoding $N$ values in $d$ dimensions"}

Let $x\mapsto\rho_x$ encode $x\in[N]=\{1,\dots,N\}$ in a mixed state $\rho_x$ on a $d$-dimensional space, and let $E_1,\dots,E_N$ be any POVM on that space used for decoding. Then

$$
\sum_{x=1}^{N}\mathrm{Tr}(E_x\rho_x)\le d,
$$

so for uniformly random $x$ the average success probability of recovering $x$ is at most $d/N$.

:::

::: {.proof}

1. The success probability on input $x$ is $p_x=\mathrm{Tr}(E_x\rho_x)$ (@prp-mixed-evolution).

2. Since $\rho_x\preceq I$ (its eigenvalues are at most $1$) and $E_x\succeq0$, we have $\mathrm{Tr}(E_x\rho_x)\le\mathrm{Tr}(E_x)$. To see this, write $E_x^{1/2}$ for the positive square root, so $\mathrm{Tr}(E_x\rho_x)=\mathrm{Tr}(E_x^{1/2}\rho_xE_x^{1/2})\le\mathrm{Tr}(E_x^{1/2}IE_x^{1/2})$.

3. Summing and using linearity of the trace and $\sum_xE_x=I_d$,

$$
\sum_{x=1}^Np_x\le\sum_{x=1}^N\mathrm{Tr}(E_x)=\mathrm{Tr}\Big(\sum_{x=1}^NE_x\Big)=\mathrm{Tr}(I_d)=d .
$$

4. Dividing by $N$ gives the average bound $d/N$.

:::

For $n$ uniformly random bits stored in $m$ qubits we have $N=2^n$ and $d=2^m$, so the probability of decoding the whole string is at most $2^{m-n}$, which is tiny unless $m$ is close to $n$. Here $N$ need not be a power of $2$, unlike elsewhere in these notes.

::: {#exm-nine-in-three .example name="Counting dimensions"}

Encoding one of $N=1000$ values in $m=3$ qubits ($d=8$) allows an average success probability of at most $8/1000=0.8\%$, whatever the encoding and the measurement. Guessing already gives $0.1\%$, so the quantum encoding gains at most a factor $d$ over a blind guess.

:::

The bound is for recovering the whole value. If it is enough to recover each single bit with some probability above $1/2$, one gets the random access codes of @sec-cs-quantum-information-random-access-codes, where the dimension argument is replaced by an entropy argument.
