---
title: "Classical Error Correction and Concatenation"
sources: [dewolfqc-21]
requires: []
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 21 (Classical error-correction), in our own wording; the numbers were recomputed. -->

When Shor's algorithm appeared, many experimentalists expected errors on small quantum systems to swamp any computation. Quantum error correction and fault tolerance, developed in the following years, show that if the error rate per operation is small enough (about $1\%$ in rough terms) and errors on different qubits are not strongly correlated, one can compute almost perfectly for as long as one wants. The classical idea behind it is the repetition code and its concatenation.

::: {#def-repetition-code .definition name="Repetition code and concatenation"}

The *repetition code* encodes a bit $b$ as $bbb$ and decodes by majority. Its *concatenation* with itself $k$ times encodes one *logical bit* into $3^k$ *physical bits*: each bit of the codeword is itself encoded with the code of the previous level.

:::

::: {#thm-repetition-error .theorem name="Double-exponential error decay"}

Suppose each physical bit is flipped independently with probability $p_0\le\frac13$. Then after $k$ levels of concatenation the logical error probability is at most

$$
p_k\le\frac13(3p_0)^{2^k}.
$$

:::

::: {.proof}

1. One level: the majority is wrong iff at least two of the three bits flip, which has probability $3p^2(1-p)+p^3<3p^2$.

2. At level $j$ the three sub-blocks fail independently with probability $p_{j-1}$, so $p_j<3p_{j-1}^2$, that is, $3p_j<(3p_{j-1})^2$.

3. By induction $3p_k<(3p_0)^{2^k}$, which is the claim.

4. If $p_0<\frac13$ then $3p_0<1$ and the error rate falls double-exponentially in $k$, while the number of bits grows only like $3^k$.

:::

The same works for any $p_0<\frac12$ with more work (an exercise). The effect is strong: to protect a polynomial number of bits for a polynomial number of steps against a fixed rate $p_0<\frac13$, take $k=2\log\log n$ levels. Then $p_k\le\frac13(3p_0)^{(\log n)^2}=n^{-\Omega(\log n)}$, smaller than any inverse polynomial, so by the union bound no error occurs anywhere with high probability. Each logical bit uses $3^k=(\log n)^{2\log3}$ physical bits, so the overhead is polylogarithmic.

For $p_0=0.1$ the bound $\frac13(0.3)^{2^k}$ gives $p_1<0.03$, $p_2<0.0027$ and $p_3<2.2\cdot10^{-5}$.
