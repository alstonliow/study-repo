---
title: "Variational Algorithms and Quantum Speed-Ups for Optimization"
sources: [dewolfqc-19]
requires: [cs/quantum-complexity/local-hamiltonian]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 19 (Optimization), in our own wording; a survey, nothing is proved. -->

Real-world data are usually classical and cannot cheaply be put in superposition. If quantum computers help there, it is in the optimisation that finds a model fitting the data.

::: {#def-variational-algorithm .definition name="Variational quantum algorithm"}

Take a circuit $U(\theta)$ with parameters $\theta$ (for instance fixed CNOTs and rotation gates with tunable angles), apply it to a fixed state to get $|\psi(\theta)\rangle=U(\theta)|0\rangle$, and minimise the expected value of an observable $M$,

$$
f(\theta)=\langle\psi(\theta)|M|\psi(\theta)\rangle .
$$

:::

$f(\theta)$ can be estimated for a given $\theta$ by repeatedly preparing $|\psi(\theta)\rangle$ and measuring $M$ (@def-observable). If the circuit is shallow and $M$ is a sum of few Pauli terms, a small quantum computer suffices. The algorithm is *hybrid*: a classical outer loop, for instance approximate gradient descent, updates $\theta$, much like training the weights of a neural network; hence the names "quantum neural network". For combinatorial optimisation a structured version is the Quantum Approximate Optimization Algorithm (QAOA).

::: {#exm-vqe .example name="Variational quantum eigensolver"}

To estimate the ground-state energy of a Hamiltonian $H$ (for instance of a chemical system), choose an *Ansatz* $|\psi(\theta)\rangle$ expected to be close to the ground state and minimise $\langle\psi(\theta)|H|\psi(\theta)\rangle$ over $\theta$. This is the variational quantum eigensolver (VQE). In general the problem is QMA-hard even for $2$-local $H$ (@sec-cs-quantum-complexity-local-hamiltonian), so success depends on the Ansatz fitting the problem.

:::

Variational methods are heuristic. Provable speed-ups, usually polynomial and under assumptions on how the input is given, include:

- *Graph optimisation.* Grover search, minimum finding, amplitude amplification and amplitude estimation speed up shortest paths and approximate minimum cuts or sparsification.

- *Quantum linear algebra.* Phase estimation, block-encodings (@sec-cs-quantum-algorithms-block-encodings) and HHL (@sec-cs-quantum-algorithms-hhl-algorithm) accelerate linear-algebra subroutines, but often need the input as a quantum state or give the output as one, which limits their use (as with HHL and quantum PCA). An application with classical input and output is the Kerenidis–Prakash recommendation system, whose supposed exponential speed-up was *dequantized* by Tang with a classical algorithm under similar access assumptions.

- *Convex optimisation.* Gradients can sometimes be computed faster quantumly (Jordan's gradient algorithm, an exercise); Hessian-based second-order methods can use quantum linear solvers. Quantum algorithms exist for linear and semidefinite programs, support vector machines, $\ell_1$-regularised least squares and PCA with classical output.
