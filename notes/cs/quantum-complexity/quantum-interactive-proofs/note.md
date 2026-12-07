---
title: "Quantum Interactive Proofs"
sources: [dewolfqc-14]
requires: [cs/quantum-complexity/qma]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 14 (Quantum interactive proofs), in our own wording. The results are cited, not proved, as in the source. -->

In $\mathbf{NP}$, $\mathbf{MA}$ and $\mathbf{QMA}$ the prover sends a single message, like a proof submitted to a journal. Allowing several rounds of questions and answers formalises a mathematician defending a proof in front of a colleague.

::: {#def-interactive-proofs .definition name="Interactive proofs: IP and QIP"}

$\mathbf{IP}$ is the class of languages decided by a polynomial-length interaction between an all-powerful prover and a classical polynomial-time verifier: if $x\in L_1$ the prover makes the verifier accept with probability at least $2/3$, and if $x\in L_0$ no prover makes the verifier accept with probability more than $1/3$. $\mathbf{QIP}$ is the analogue with a quantum verifier and quantum messages.

:::

The classical theorem $\mathbf{IP}=\mathbf{PSPACE}$ (Lund–Fortnow–Karloff–Nisan, Shamir) is the analogue of $\mathbf{NP}$'s relation to $\mathbf P$ for interaction.

::: {#thm-qip .theorem name="Main results on QIP (cited)"}

1. Every $\mathbf{QIP}$ protocol can be turned into one with only $3$ messages, the prover starting (Kitaev–Watrous; Watrous). The $3$-message protocol uses its messages to check one randomly chosen message among the polynomially many of the original protocol, which gives only a $1/\mathrm{poly}(n)$ gap between completeness and soundness; repeating in parallel amplifies the gap to a constant without adding messages. Classically, $\mathbf{IP}$ restricted to $3$ messages is believed to be much smaller than $\mathbf{IP}$.
2. $\mathbf{QIP}=\mathbf{IP}$ (Jain–Ji–Upadhyay–Watrous). The acceptance probability of the prover's optimal strategy is described by an exponential-size semidefinite program, whose value (at least $2/3$ or at most $1/3$) can be approximated by an exponential-size circuit of polynomial depth; such circuits are simulated in $\mathbf{PSPACE}$, and $\mathbf{IP}=\mathbf{PSPACE}$.

:::

::: {#fig-quantum-interactive-proofs-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw (0,0) -- (0,-3); \draw (5,0) -- (5,-3);
\node[lab] at (0,0.3) {Prover}; \node[lab] at (5,0.3) {Verifier};
\draw[->, emph] (0,-0.7) -- node[lab, above, note] {message 1} (5,-1.0);
\draw[<-, emph] (0,-1.5) -- node[lab, above, note] {message 2 (challenge)} (5,-1.8);
\draw[->, emph] (0,-2.3) -- node[lab, above, note] {message 3} (5,-2.6);
\end{tikzpicture}
\end{center}
```

A three-message quantum interactive proof: by the theorem every $\mathbf{QIP}$ protocol can be put in this shape.

:::

So adding quantum to the interaction does not change the class of decidable languages ($\mathbf{QIP}=\mathbf{IP}=\mathbf{PSPACE}$), but it reduces the number of messages from polynomial to constant.
