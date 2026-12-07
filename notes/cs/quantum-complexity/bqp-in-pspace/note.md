---
title: "BQP Is Contained in PSPACE"
sources: [dewolfqc-13]
requires: [cs/quantum-complexity/quantum-complexity-classes, cs/quantum-foundations/universal-gate-sets]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 13 (Classically simulating quantum computers in polynomial space), in our own wording; result of Bernstein and Vazirani. -->

Feynman argued that a classical computer cannot simulate quantum mechanics because of the exponentially many amplitudes. It cannot do so in polynomial time as far as we know, but it can in polynomial space: the amplitude of any basis state is a sum over computational paths, and the sum can be evaluated path by path.

::: {#thm-bqp-in-pspace .theorem name="Bernstein–Vazirani"}

$\mathbf{BQP}\subseteq\mathbf{PSPACE}$.

:::

::: {.proof}

1. Take a circuit with $T=\mathrm{poly}(n)$ gates on $S\le3T$ qubits, all gates Hadamard or Toffoli (a universal pair, @thm-universal-sets), the first $n$ qubits carrying the input $x$, and the output being the first qubit of the final state. Let $U_j$ be the $j$-th gate applied to its one or three qubits and the identity elsewhere. Then $|\psi_x\rangle=U_T\cdots U_1|i_0\rangle$ with $|i_0\rangle=|x\rangle|0^{S-n}\rangle$.

2. Insert $I=\sum_{i\in\{0,1\}^S}|i\rangle\langle i|$ between the gates:
$$
\langle i_T|\psi_x\rangle=\sum_{i_1,\dots,i_{T-1}\in\{0,1\}^S}\ \prod_{j=1}^T\langle i_j|U_j|i_{j-1}\rangle ,
$$
a sum over paths $i_0\to i_1\to\dots\to i_T$, as in a path integral.

3. Each factor $\langle i_j|U_j|i_{j-1}\rangle$ is one entry of $U_j$, computable in time $\mathrm{poly}(S)$ without writing the $2^S\times2^S$ matrix: it is $0$ unless $i_j,i_{j-1}$ agree outside the gate's qubits (@prob-dewolfqc-13-q2), and then it is a product of a $2\times2$ or $8\times8$ matrix entry. It is $0$, $1/\sqrt2$ or $-1/\sqrt2$ for Hadamard and $0$ or $1$ for Toffoli. With $\ell$ Hadamards, each product is $0$ or $\pm2^{-\ell/2}$.

4. Loop over all $(i_1,\dots,i_{T-1})$ with a counter of $S(T-1)$ bits, adding up the products and reusing space. This computes the amplitude exactly in polynomial space (though exponential time, $2^{S(T-1)}$ steps).

5. The acceptance probability is $\sum_{i_T:(i_T)_1=1}|\langle i_T|\psi_x\rangle|^2$. Loop over $i_T$ with first bit $1$ and accumulate, again in polynomial space. Compare with $2/3$. $\square$

:::

::: {#fig-bqp-in-pspace-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \t in {0,...,4} { \foreach \k in {0,1,2} { \node[dot] (n\t\k) at (\t*1.8,\k*0.9) {}; } \node[lab, note] at (\t*1.8,-0.5) {$i_\t$}; }
\foreach \t/\u in {0/1,1/2,2/3,3/4} { \draw[faint] (n\t 0) -- (n\u 1); \draw[faint] (n\t 1) -- (n\u 0); \draw[faint] (n\t 2) -- (n\u 2); \draw[faint] (n\t 1) -- (n\u 2); }
\draw[bold, hl] (n01) -- (n12) -- (n21) -- (n32) -- (n42);
\end{tikzpicture}
\end{center}
```

The amplitude of $|i_T\rangle$ is a sum over paths $i_0\to i_1\to\dots\to i_T$ through the basis states; each path's weight is a product of gate entries, and one path at a time needs only polynomial space.

:::

The sum of $\pm$ path contributions in step 2 shows a simple relation with the class $\mathbf{PP}$: $\mathbf{BQP}\subseteq\mathbf{PP}$ (@prob-dewolfqc-13-q4), a strictly stronger statement in terms of known inclusions $\mathbf{BQP}\subseteq\mathbf{PP}\subseteq\mathbf{PSPACE}$. Dropping the Hadamard-Toffoli restriction needs an approximation argument, since the universal sets with $T$ gates come from approximating arbitrary gates; the Hadamard–Toffoli set already suffices.
