---
title: "Quantum Merlin–Arthur (QMA)"
sources: [dewolfqc-14]
requires: [cs/quantum-complexity/quantum-complexity-classes]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 14 (Quantum Merlin-Arthur), in our own wording. The Marriott–Watrous witness-preserving error reduction is cited. -->

$\mathbf{NP}$ formalises efficiently verifiable proofs. Allowing the verifier randomness and a small error gives Merlin–Arthur ($\mathbf{MA}$), with an all-powerful prover Merlin and a randomised polynomial-time verifier Arthur; allowing also quantum verification and quantum witnesses gives $\mathbf{QMA}$, the proper quantum analogue of $\mathbf{NP}$.

::: {#def-promise-problem .definition name="Promise problem"}

A promise problem $L=(L_1,L_0,L_*)$ partitions $\{0,1\}^*$ into yes-instances $L_1$, no-instances $L_0$ and instances $L_*$ that the algorithm is promised never to receive. Languages are the case $L_*=\emptyset$.

:::

::: {#def-qma .definition name="QMA"}

A promise problem $L$ is in $\mathbf{QMA}$ if there are a uniform family $\{C_n\}$ of polynomial-size quantum circuits, with two input registers and one output qubit, and a polynomial $w$ such that for every input $x$ of length $n$:

- *Completeness.* If $x\in L_1$, there is a $w(n)$-qubit witness state $|\psi\rangle$ for which $C_n$ run on $x,|\psi\rangle$ outputs $1$ with probability at least $2/3$.
- *Soundness.* If $x\in L_0$, then for every $w(n)$-qubit state $|\psi\rangle$ the circuit outputs $1$ with probability at most $1/3$.

:::

::: {#fig-qma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (M) at (0,0) {Merlin\\(prover)}; \node[box] (A) at (6.6,0) {Arthur\\(circuit $C_n$)};
\draw[->, emph] (M) -- node[lab, above] {witness $|\psi\rangle$} (A);
\node[box] (out) at (9.4,0) {accept?}; \draw[->] (A) -- (out);
\end{tikzpicture}
\end{center}
```

One-message verification: Merlin sends a quantum witness, Arthur runs a polynomial-size circuit on $x,|\psi\rangle$ and accepts or rejects.

:::

If the witness is forced to be classical the class is $\mathbf{QCMA}$; if additionally the verifier is classical, $\mathbf{MA}$; if additionally the success probability $2/3$ is replaced by $1$ (perfect completeness and soundness), $\mathbf{NP}$. Requiring probability $1$ in $\mathbf{QMA}$ itself leads, as for $\mathbf{EQP}$, to a class that depends on the gate set. So

$$
\mathbf{NP}\subseteq\mathbf{MA}\subseteq\mathbf{QCMA}\subseteq\mathbf{QMA}.
$$

It is believed that $\mathbf{MA}=\mathbf{NP}$, for the same reasons as $\mathbf{BPP}=\mathbf P$, whereas $\mathbf{QMA}$ is strongly believed to be larger: quantum proofs prove more than classical ones. Important $\mathbf{QMA}$-complete problems are not in $\mathbf{NP}$ unless $\mathbf{NP}=\mathbf{QMA}$.

The error $1/3$ is arbitrary. Repeating the protocol $O(\log(1/\delta))$ times with a fresh witness for each run and taking the majority gives error $\delta$ at the price of a witness longer by a factor $O(\log(1/\delta))$. Soundness needs care, since the prover may send one large entangled state instead of a product of witnesses; it can be shown that this does not help. Marriott and Watrous (cited) give the same error reduction with the *same* witness size $w(n)$, still with runtime longer by a factor $O(\log(1/\delta))$.
