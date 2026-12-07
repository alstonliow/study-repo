---
title: "Quantum States, Qubits and Entanglement"
sources: [dewolfqc-1]
requires: [math/linear-algebra/eigenvalues/complex-matrices, math/calculus/matrix/derivatives/jacobians-and-kronecker-products]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 1 (Quantum mechanics; Qubits and quantum memory), in our own wording. Tensor products of states are Kronecker products of column vectors (@def-kronecker-product). -->

A quantum system is described by a vector of complex amplitudes rather than by a probability distribution. Amplitudes may be negative or complex and only become probabilities when squared, which is what makes interference possible.

## States

::: {#def-quantum-state .definition name="Pure quantum state"}

A system with $N$ mutually exclusive classical states $|0\rangle,\dots,|N-1\rangle$ has as its *pure states* the unit vectors of $\mathbb C^N$ with respect to this orthonormal basis,

$$
|\phi\rangle=\alpha_0|0\rangle+\cdots+\alpha_{N-1}|N-1\rangle,\qquad \sum_{i}|\alpha_i|^2=1 .
$$

The number $\alpha_i\in\mathbb C$ is the *amplitude* of $|i\rangle$; $|\phi\rangle$ is a *superposition* of the classical states. The row vector of conjugated amplitudes is written $\langle\phi|=(\alpha_0^*,\dots,\alpha_{N-1}^*)$, so that the inner product of two states is the "bracket" $\langle\phi|\psi\rangle=\langle\phi|\cdot|\psi\rangle$ (Dirac notation; $|\cdot\rangle$ is a *ket*, $\langle\cdot|$ a *bra*).

:::

The condition $\sum_i|\alpha_i|^2=1$ is the norm condition of @def-complex-inner-product; the reason for it is the Born rule of @sec-cs-quantum-foundations-measurement.

## Qubits and registers

::: {#def-qubit .definition name="Qubit and register"}

A *qubit* is a state of a 2-dimensional system, $\alpha_0|0\rangle+\alpha_1|1\rangle$ with $|\alpha_0|^2+|\alpha_1|^2=1$, identified with the vector $(\alpha_0,\alpha_1)^T\in\mathbb C^2$. A *register* of $n$ qubits lives in the tensor product $(\mathbb C^2)^{\otimes n}\cong\mathbb C^{2^n}$ and has the $2^n$ basis states

$$
|b_1\rangle\otimes|b_2\rangle\otimes\cdots\otimes|b_n\rangle=|b_1b_2\dots b_n\rangle=|x\rangle,\qquad b_i\in\{0,1\},
$$

where the bit string $x=b_1\dots b_n$ is also read as the integer $x\in\{0,\dots,2^n-1\}$. A general register state is $\sum_{x\in\{0,1\}^n}\alpha_x|x\rangle$ with $\sum_x|\alpha_x|^2=1$.

:::

::: {#def-tensor-product-states .definition name="Tensor product of states"}

For $|\phi\rangle=\sum_i\alpha_i|i\rangle\in\mathbb C^N$ and $|\psi\rangle=\sum_j\beta_j|j\rangle\in\mathbb C^M$, the *tensor product* is the vector of all products of amplitudes (the Kronecker product of the two column vectors),

$$
|\phi\rangle\otimes|\psi\rangle=\sum_{i,j}\alpha_i\beta_j\,|i\rangle\otimes|j\rangle ,
\qquad
\begin{pmatrix}\alpha_0\\ \alpha_1\end{pmatrix}\otimes\begin{pmatrix}\beta_0\\ \beta_1\end{pmatrix}=\begin{pmatrix}\alpha_0\beta_0\\ \alpha_0\beta_1\\ \alpha_1\beta_0\\ \alpha_1\beta_1\end{pmatrix}.
$$

We abbreviate $|\phi\rangle\otimes|\psi\rangle$ to $|\phi\rangle|\psi\rangle$, and to $|ij\rangle$ for basis states.

:::

::: {#fig-quantum-states-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.0,0) rectangle (1.6,0.8);
\node[lab] at (0.8,0.4) {$\alpha_0\beta_0$};
\node[lab, note] at (0.8,-0.3) {$|00\rangle$};
\draw[cell frame] (1.6,0) rectangle (3.2,0.8);
\node[lab] at (2.4,0.4) {$\alpha_0\beta_1$};
\node[lab, note] at (2.4,-0.3) {$|01\rangle$};
\draw[cell frame] (3.2,0) rectangle (4.8,0.8);
\node[lab] at (4.0,0.4) {$\alpha_1\beta_0$};
\node[lab, note] at (4.0,-0.3) {$|10\rangle$};
\draw[cell frame] (4.8,0) rectangle (6.4,0.8);
\node[lab] at (5.6,0.4) {$\alpha_1\beta_1$};
\node[lab, note] at (5.6,-0.3) {$|11\rangle$};
\node[lab, anchor=east] at (-0.2,0.4) {$(\alpha_0,\alpha_1)\otimes(\beta_0,\beta_1)=$};
\end{tikzpicture}
\end{center}
```

The tensor product of two qubit states is the vector of all four products of amplitudes, indexed by the basis states $|ij\rangle$.

:::

::: {#prp-tensor-inner-product .proposition name="Inner products of product states"}

$\big(\langle\phi|\otimes\langle\psi|\big)\big(|\phi'\rangle\otimes|\psi'\rangle\big)=\langle\phi|\phi'\rangle\,\langle\psi|\psi'\rangle$. In particular the register basis states are orthonormal: $\langle x|y\rangle=\prod_{k=1}^n\delta_{x_k,y_k}$, which is $1$ if $x=y$ and $0$ as soon as the strings differ in one position.

:::

::: {.proof}

1. Expand both sides in the bases: the left side is $\sum_{i,j,i',j'}\alpha_i^*\beta_j^*\alpha'_{i'}\beta'_{j'}\langle i|i'\rangle\langle j|j'\rangle$.

2. Since $\langle i|i'\rangle=\delta_{ii'}$ and $\langle j|j'\rangle=\delta_{jj'}$, this equals $\big(\sum_i\alpha_i^*\alpha'_i\big)\big(\sum_j\beta_j^*\beta'_j\big)=\langle\phi|\phi'\rangle\langle\psi|\psi'\rangle$.

3. For basis states, apply the formula $n$ times with $\langle x_k|y_k\rangle=\delta_{x_k,y_k}$.

:::

A register of $n$ qubits is not "$n$ qubits" in the sense of the vector space: a general register state needs $2^n$ amplitudes, a product of $n$ single-qubit states only $2n$ numbers. This is the difference between product states and entangled states.

## Entanglement

::: {#def-entanglement .definition name="Entangled state, EPR pair"}

A bipartite state $|\phi\rangle$ is *entangled* if it cannot be written as $|\phi_A\rangle\otimes|\phi_B\rangle$ with $|\phi_A\rangle$ in the first space and $|\phi_B\rangle$ in the second. The 2-qubit state

$$
\frac{1}{\sqrt2}\big(|00\rangle+|11\rangle\big)
$$

is called an *EPR pair* (after Einstein, Podolsky and Rosen).

:::

::: {#prp-epr-entangled .proposition name="The EPR pair is entangled"}

The EPR pair is entangled.

:::

::: {.proof}

1. Suppose $\frac1{\sqrt2}(|00\rangle+|11\rangle)=(a_0|0\rangle+a_1|1\rangle)\otimes(b_0|0\rangle+b_1|1\rangle)$. Comparing the amplitudes of $|ij\rangle$ gives $a_ib_j=\gamma_{ij}$ with $\gamma_{00}=\gamma_{11}=1/\sqrt2$ and $\gamma_{01}=\gamma_{10}=0$.

2. A product state always satisfies $\gamma_{00}\gamma_{11}=a_0b_0a_1b_1=\gamma_{01}\gamma_{10}$.

3. For the EPR pair the left side is $1/2$ and the right side is $0$, a contradiction.

:::

Measuring the first qubit of an EPR pair and seeing $0$ leaves the state $|00\rangle$, so the second qubit is fixed as well, however far apart the two qubits are; no information is sent this way (@sec-cs-quantum-foundations-teleportation uses the pair as a resource). The analogy with classical probability is statistical independence: a product distribution on two spaces of sizes $2^n$ and $2^m$ needs $2^n+2^m$ parameters, a general one $2^{n+m}$, and likewise for product and entangled states. What classical distributions lack are negative and complex amplitudes.
