---
title: "The SWAP Test"
sources: [dewolfqc-16]
requires: [cs/quantum-foundations/measurement, cs/quantum-foundations/unitary-gates]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 16 (Example 4), in our own wording; the calculation is written out. -->

Given two unknown pure states, how can one tell whether they are equal or nearly orthogonal? The SWAP test estimates their overlap with a single-qubit measurement.

::: {#def-swap-test .definition name="The SWAP test"}

On input registers in states $|\phi\rangle|\psi\rangle$ the test does the following.

1. Prepare a control qubit in $|0\rangle$ and apply a Hadamard gate to it.
2. Apply a controlled SWAP: if the control is $|1\rangle$, exchange the two registers, $|\phi\rangle|\psi\rangle\mapsto|\psi\rangle|\phi\rangle$.
3. Apply a Hadamard gate to the control qubit and measure it in the computational basis.

:::

::: {#fig-swap-test-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw (-0.6,1.6) -- (5.6,1.6); \node[lab, anchor=east] at (-0.6,1.6) {$|0\rangle$};
\draw (-0.6,0.6) -- (5.6,0.6); \node[lab, anchor=east] at (-0.6,0.6) {$|\phi\rangle$};
\draw (-0.6,-0.4) -- (5.6,-0.4); \node[lab, anchor=east] at (-0.6,-0.4) {$|\psi\rangle$};
\node[box, fill=white] at (0.8,1.6) {$H$};
\fill (2.6,1.6) circle (0.08); \draw (2.6,1.6) -- (2.6,-0.4);
\draw (2.35,0.35) -- (2.85,0.85); \draw (2.35,0.85) -- (2.85,0.35);
\draw (2.35,-0.65) -- (2.85,-0.15); \draw (2.35,-0.15) -- (2.85,-0.65);
\node[box, fill=white] at (4.4,1.6) {$H$};
\node[lab, anchor=west] at (5.6,1.6) {measure};
\end{tikzpicture}
\end{center}
```

The SWAP-test circuit: Hadamard, controlled swap of the two registers, Hadamard, measure the top qubit.

:::

::: {#prp-swap-test .proposition name="Outcome of the SWAP test"}

The measured control qubit equals $1$ with probability $\frac12\big(1-|\langle\phi|\psi\rangle|^2\big)$.

:::

::: {.proof}

1. After the first Hadamard the state is $\frac1{\sqrt2}(|0\rangle+|1\rangle)|\phi\rangle|\psi\rangle$, and after the controlled SWAP

$$
\tfrac1{\sqrt2}\big(|0\rangle|\phi\rangle|\psi\rangle+|1\rangle|\psi\rangle|\phi\rangle\big).
$$

2. The second Hadamard maps $|0\rangle\mapsto\frac1{\sqrt2}(|0\rangle+|1\rangle)$ and $|1\rangle\mapsto\frac1{\sqrt2}(|0\rangle-|1\rangle)$, giving

$$
\tfrac12|0\rangle\big(|\phi\rangle|\psi\rangle+|\psi\rangle|\phi\rangle\big)+\tfrac12|1\rangle\big(|\phi\rangle|\psi\rangle-|\psi\rangle|\phi\rangle\big).
$$

3. So the probability of outcome $1$ is $\frac14\big\lVert|\phi\rangle|\psi\rangle-|\psi\rangle|\phi\rangle\big\rVert^2$.

4. Expand the squared norm. Both product vectors are unit vectors, and $\langle\phi\psi|\psi\phi\rangle=\langle\phi|\psi\rangle\langle\psi|\phi\rangle=|\langle\phi|\psi\rangle|^2$ is real, so

$$
\big\lVert|\phi\rangle|\psi\rangle-|\psi\rangle|\phi\rangle\big\rVert^2=2-2|\langle\phi|\psi\rangle|^2 .
$$

5. Hence $\Pr[1]=\frac14\big(2-2|\langle\phi|\psi\rangle|^2\big)=\frac12\big(1-|\langle\phi|\psi\rangle|^2\big)$.

:::

If $|\phi\rangle=|\psi\rangle$ the test never outputs $1$; if $|\langle\phi|\psi\rangle|$ is near $0$ it outputs $1$ with probability close to $\frac12$. Repeating the test on several copies drives the error down: seeing a $1$ at least once proves the states differ, and $k$ independent tests miss a difference of overlap $0$ with probability $2^{-k}$.

For states of overlap $0.02$ in absolute value, the probability of outcome $1$ is $\frac12(1-0.0004)=0.4998$.
