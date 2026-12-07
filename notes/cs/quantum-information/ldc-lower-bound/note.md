---
title: "A Quantum Lower Bound for Two-Query Locally Decodable Codes"
sources: [dewolfqc-15]
requires: [cs/quantum-information/random-access-codes, cs/quantum-information/locally-decodable-codes]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 15 (Lower bounds on locally decodable codes), in our own wording. Uses Nayak's bound (cited) and the Katz-Trevisan normal form (cited). -->

The strongest known lower bound on the length of a general locally decodable code is for two queries, and its proof is quantum although the statement is purely classical: from the code we build a quantum random access code and apply Nayak's bound.

::: {#thm-ldc-lower-bound .theorem name="Two-query LDCs have exponential length"}

If $C:\{0,1\}^n\to\{0,1\}^N$ is a $(2,\delta,\varepsilon)$-locally decodable code, then

$$
N\ \ge\ 2^{\Omega(\delta^2\varepsilon^4n)} .
$$

:::

The Hadamard code (@thm-hadamard-ldc) has $N=2^n$, so it is essentially optimal.

::: {.proof}

1. *The encoding.* Map $x$ to the $\lceil\log N\rceil$-qubit state

$$
|\phi_x\rangle=\frac1{\sqrt N}\sum_{j=1}^N(-1)^{C(x)_j}|j\rangle .
$$

We show that it is a quantum random access code (@def-quantum-rac) with success probability $p=\frac12+\Omega(\delta\varepsilon^2)$.

2. *The decoding measurement for bit $i$.* Take the set $\mathcal M_i$ of disjoint pairs from @thm-ldc-normal-form, with $|\mathcal M_i|=\Omega(\delta\varepsilon N)$ (here $q=2$ and $2^q$ is a constant). For each pair $(j,k)\in\mathcal M_i$ let $P_{jk}=|j\rangle\langle j|+|k\rangle\langle k|$, and let $P_{\rm rest}$ be the projector onto the basis states in no pair. These projectors sum to $I$, so they form a projective measurement.

3. *Outcome probabilities.* Each $P_{jk}$ gives $\lVert P_{jk}|\phi_x\rangle\rVert^2=2/N$, so some pair is found with probability $r'=|\mathcal M_i|\cdot2/N=\Omega(\delta\varepsilon)$. With the remaining probability $r=1-r'$ the outcome is "rest", and then we output a fair coin, which is correct with probability exactly $\frac12$.

4. *If a pair $(j,k)$ was found*, the state has collapsed to

$$
\frac1{\sqrt2}\Big((-1)^{C(x)_j}|j\rangle+(-1)^{C(x)_k}|k\rangle\Big)=\frac{(-1)^{C(x)_j}}{\sqrt2}\Big(|j\rangle+(-1)^{C(x)_j\oplus C(x)_k}|k\rangle\Big).
$$

Measure it with the two projectors onto $\frac1{\sqrt2}(|j\rangle+|k\rangle)$ and $\frac1{\sqrt2}(|j\rangle-|k\rangle)$. The outcome is $C(x)_j\oplus C(x)_k$ with certainty. Adding the bit $a_{i,(j,k)}$ gives $x_i$ with probability at least $\frac12+\Omega(\varepsilon)$, averaged over $x$, by @thm-ldc-normal-form.

5. *Total success probability* averaged over $x$:

$$
p\ \ge\ \tfrac12\,r+\big(\tfrac12+\Omega(\varepsilon)\big)(1-r)=\tfrac12+\Omega(\varepsilon)\cdot\Omega(\delta\varepsilon)=\tfrac12+\Omega(\delta\varepsilon^2).
$$

6. *Apply Nayak.* @thm-nayak with @lem-binary-entropy-gap gives, for $m=\lceil\log N\rceil$ qubits,

$$
\lceil\log N\rceil\ \ge\ \big(1-H(p)\big)n\ =\ \Omega\big((\delta\varepsilon^2)^2\big)\,n=\Omega(\delta^2\varepsilon^4)\,n ,
$$

so $N\ge2^{\Omega(\delta^2\varepsilon^4n)}$.

:::
