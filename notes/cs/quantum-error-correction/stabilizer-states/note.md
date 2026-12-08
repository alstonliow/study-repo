---
title: "Pauli Group and Stabilizer States"
sources: [dewolfqc-20]
requires: [cs/quantum-foundations/unitary-gates]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 20 (Stabilizer states), in our own wording. -->

Stabilizer states form an important subset of all pure states: they appear in circuit design and in quantum error correction, and they can be described by only $n$ short Pauli strings instead of $2^n$ amplitudes.

::: {#def-pauli-group .definition name="The $n$-qubit Pauli group"}

The one-qubit Paulis $I,X,Y,Z$ are unitary and Hermitian, so self-inverse with eigenvalues $\pm1$; distinct non-identity ones anticommute ($XZ=-ZX$) and $Y=iXZ$. The *Pauli group* is

$$
\mathcal P_n=\{+1,-1,+i,-i\}\cdot\{I,X,Y,Z\}^{\otimes n},
$$

with $4^{n+1}$ elements; the phases make it a group under multiplication. Two elements either commute or anticommute.

:::

::: {#def-stabilizer-state .definition name="Stabilizer state"}

A state $|\psi\rangle$ is *stabilized* by $P\in\mathcal P_n\setminus\{\pm I\}$ if $P|\psi\rangle=|\psi\rangle$. A set $S\subseteq\mathcal P_n$ is *independent* if no element is a product of others times a phase in $\{\pm1,\pm i\}$. An $n$-qubit state is a *stabilizer state* if it is stabilized by $n$ independent elements $P^{(1)},\dots,P^{(n)}$ of $\mathcal P_n$.

:::

The reason is dimension counting. The condition $P|\psi\rangle=|\psi\rangle$ cuts the $2^n$-dimensional space to the $+1$-eigenspace of $P$, of dimension $2^{n-1}$ (a Pauli other than $\pm I$ has half its eigenvalues $+1$). A second independent stabilizer halves it again, and $n$ independent ones leave dimension $2^{n-n}=1$, so the state is determined up to a global phase.

::: {#exm-stabilizer-states .example name="Examples"}

1. $|0\rangle$ is stabilized by $Z$ and $|1\rangle$ by $-Z$; $|+\rangle$ by $X$ and $|-\rangle$ by $-X$. The basis state $|01\rangle$ is stabilized by $Z\otimes I$ and $-I\otimes Z$. Every computational basis state is a stabilizer state.

2. The EPR pair $\frac1{\sqrt2}(|00\rangle+|11\rangle)$ is stabilized by $X\otimes X$ and $Z\otimes Z$: indeed $X\otimes X$ swaps $|00\rangle\leftrightarrow|11\rangle$ and $Z\otimes Z$ gives $+1$ on both. So stabilizer states can be entangled, and so are tensor products of EPR pairs.

:::

::: {#prp-stabilizer-properties .proposition name="Properties of stabilizer sets"}

If $P^{(1)},\dots,P^{(n)}$ are independent stabilizers of $|\psi\rangle$, then

1. they pairwise commute, and $-I$ is not a product of some of them;
2. every $P\in\{I,X,Y,Z\}^{\otimes n}$ that commutes with all $P^{(j)}$ is, up to a phase, a product of some of the $P^{(j)}$, and hence $|\psi\rangle$ is an eigenstate of $P$ with eigenvalue $\pm1$.

:::

::: {.proof}

1. Two anticommuting matrices cannot share an eigenvector with eigenvalue $+1$: if $PQ=-QP$ and $P|\psi\rangle=Q|\psi\rangle=|\psi\rangle$ then $|\psi\rangle=PQ|\psi\rangle=-QP|\psi\rangle=-|\psi\rangle$. If $-I$ were a product of stabilizers, then $-|\psi\rangle=|\psi\rangle$.

2. The Paulis modulo phases form a vector space over $\mathbb F_2$ of dimension $2n$ (an $X$-part and a $Z$-part), and commutation is a symplectic form on it. $n$ independent commuting elements span a maximal isotropic subspace of dimension $n$, which equals its own symplectic complement; so anything commuting with all of them lies in their span. Then $P=\pm$ or $\pm i$ times a product $\prod_jP^{(j)}$ and $P|\psi\rangle=(\text{phase})|\psi\rangle$; if $P$ is Hermitian the phase is $\pm1$.

:::

The description by $n$ Paulis takes $n(2n+2)=O(n^2)$ bits, the $2n$ bits for $X/Z$ patterns and two for the sign, which is the data that the Gottesman–Knill algorithm (@sec-cs-quantum-error-correction-gottesman-knill) updates.
