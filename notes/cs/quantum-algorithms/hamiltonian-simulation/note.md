---
title: "Hamiltonians and the Hamiltonian Simulation Problem"
sources: [dewolfqc-9]
requires: [cs/quantum-foundations/quantum-circuits]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 9 (Hamiltonians), in our own wording. -->

Feynman proposed quantum computers as controllable quantum systems that simulate other quantum systems. A physical system evolves by the unitary $e^{-iHt}$ determined by its energy observable $H$, and the task is to reproduce that unitary with a short circuit.

::: {#def-quantum-hamiltonian .definition name="Hamiltonian and Schrödinger evolution"}

The *Hamiltonian* $H$ of a system is the Hermitian operator for its total energy; $\langle\psi|H|\psi\rangle$ is the energy of the state $|\psi\rangle$. The state evolves by the Schrödinger equation (units with $\hbar=1$)

$$
i\frac{d}{dt}|\psi(t)\rangle=H|\psi(t)\rangle,\qquad\text{so}\qquad|\psi(t)\rangle=e^{-iHt}|\psi(0)\rangle .
$$

For a Hermitian $H=\sum_j\lambda_j|a_j\rangle\langle a_j|$ and a function $f$, $f(H)=\sum_jf(\lambda_j)|a_j\rangle\langle a_j|$; in particular $e^{-iHt}$ maps $|a_j\rangle\mapsto e^{-i\lambda_jt}|a_j\rangle$ and is unitary. We drop the minus sign and simulate $e^{iHt}$.

:::

The time $t$ need not be an integer: the evolution is continuous, unlike the discrete gates of the circuit model. Scaling $H$ by a factor $k$ makes the same unitary arise in time $t/k$, which is why complexity statements normalise $\lVert H\rVert\le1$.

::: {#def-local-sparse-hamiltonian .definition name="Local and sparse Hamiltonians"}

An $n$-qubit Hamiltonian is a $2^n\times2^n$ matrix. It is *$k$-local* if $H=\sum_{j=1}^mH_j$ with each $H_j$ acting non-trivially on at most $k$ qubits, so that $H$ is described by $m$ small matrices. It is *$s$-sparse* if every row and column has at most $s$ non-zero entries, accessed through oracles. A $2$-local Hamiltonian with $m$ terms is $4m$-sparse.

:::

::: {#def-hamiltonian-simulation .definition name="Hamiltonian simulation"}

Given $H$, a time $t$ and $\varepsilon>0$, find a small quantum circuit $\widetilde U$ with $\lVert U-\widetilde U\rVert\le\varepsilon$ for $U=e^{iHt}$, where the operator norm is $\lVert A\rVert=\max_\psi\lVert A|\psi\rangle\rVert$. If $\widetilde U$ uses $a$ auxiliary qubits that must return to $|0^a\rangle$, the error is measured as $\max_\psi\lVert(U|\psi\rangle)|0^a\rangle-\widetilde U(|\psi\rangle|0^a\rangle)\rVert$.

:::

::: {#fig-hamiltonian-simulation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (H) at (0,0) {$H,\ t,\ \varepsilon$};
\node[box] (U) at (4.2,0.9) {ideal $U=e^{iHt}$};
\node[box] (V) at (4.2,-0.9) {circuit $\widetilde U$};
\draw[->] (H) -- (U); \draw[->] (H) -- (V);
\draw[<->, emph] (U) -- node[lab, right] {$\lVert U-\widetilde U\rVert\le\varepsilon$} (V);
\end{tikzpicture}
\end{center}
```

The simulation problem: from a description of $H$, a time $t$ and an error $\varepsilon$ to a small circuit $\widetilde U$ close to $e^{iHt}$ in operator norm.

:::

Both ways of measuring the error satisfy the triangle inequality for products: if $\lVert U_i-\widetilde U_i\rVert\le\varepsilon_i$ for unitaries, then $\lVert U_k\cdots U_1-\widetilde U_k\cdots\widetilde U_1\rVert\le\sum_i\varepsilon_i$, so errors add at most linearly. The problem is hard for classical computers because $H$ has exponentially many amplitudes, and by Shor's algorithm (@sec-cs-quantum-algorithms-shor-period-finding) it cannot be simulated in polynomial time classically unless factoring is easy; in @sec-cs-quantum-complexity-bqp-in-pspace we see that polynomial space suffices.

Finding the lowest energy of a $2$-local Hamiltonian is harder still: it is $\mathbf{QMA}$-hard (@sec-cs-quantum-complexity-local-hamiltonian-qma-complete). Three methods for simulation follow: Trotter decompositions (@sec-cs-quantum-algorithms-trotter-decomposition), linear combinations of unitaries (@sec-cs-quantum-algorithms-linear-combination-of-unitaries), and transformations of block-encoded matrices (@sec-cs-quantum-algorithms-block-encodings). The Hilbert space of a physical system with positions or other continuous labels is first encoded, approximately, in qubits; this encoding is the subject of quantum chemistry and is not studied here.
