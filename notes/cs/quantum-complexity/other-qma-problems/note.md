---
title: "Other Problems in QMA"
sources: [dewolfqc-14]
requires: [cs/quantum-complexity/local-hamiltonian-qma-complete]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 14 (Other interesting problems in QMA), in our own wording. Hardness proofs are not given, as in the source. -->

$\mathbf{NP}$-completeness is prominent because very many practical problems are $\mathbf{NP}$-complete (satisfiability, travelling salesman, scheduling, integer linear programming, protein folding). There is a growing, if shorter, list of $\mathbf{QMA}$-complete problems, often from physics or chemistry. That each is in $\mathbf{QMA}$ is usually easy to show.

::: {#exm-qma-complete-problems .example name="QMA-complete problems"}

- *Local Hamiltonians of physical systems:* the $2$-local Ising model with $1$-local transverse field and tunable $2$-local transverse coupling, the $2$D Heisenberg and $2$D Hubbard Hamiltonians with local magnetic fields, the Bose–Hubbard model.
- *Non-identity check.* Given a polynomial-size circuit $U$ on $n$ qubits, decide between (1) $\lVert U-e^{i\varphi}I\rVert\ge b$ for all $\varphi\in[0,2\pi)$ and (0) $\lVert U-e^{i\varphi}I\rVert\le a$ for some $\varphi$, with $b-a\ge1/\mathrm{poly}(n)$.
- *$k$-local density matrix consistency.* Given density matrices $\rho_1,\dots,\rho_m$ on subsets $C_i\subseteq[n]$ of at most $k$ qubits, decide between (1) some $n$-qubit $\rho$ has $\mathrm{Tr}_{[n]\setminus C_i}\rho=\rho_i$ for all $i$, and (0) every $\rho$ has some $i$ with trace distance $\lVert\mathrm{Tr}_{[n]\setminus C_i}\rho-\rho_i\rVert_{tr}\ge b$, with $b\ge1/\mathrm{poly}(n)$.

:::

::: {#fig-other-qma-problems-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (NP) at (0,0) {$\mathbf{NP}$}; \node[box] (MA) at (2.2,0) {$\mathbf{MA}$}; \node[box] (QC) at (4.4,0) {$\mathbf{QCMA}$}; \node[box] (QM) at (6.8,0) {$\mathbf{QMA}$};
\foreach \a/\b in {NP/MA,MA/QC,QC/QM} { \draw[->] (\a) -- (\b); }
\node[lab, note, align=center] at (6.8,-1.0) {local Hamiltonian, non-identity check,\\ density matrix consistency (complete)};
\node[lab, note] at (6.8,1.0) {group non-membership (in, not known complete)};
\end{tikzpicture}
\end{center}
```

The hierarchy of one-message proof classes and where the problems of this section sit.

:::

::: {#exm-group-non-membership .example name="Group non-membership"}

Given a finite group $G$ (say by generators and multiplication tables), a subgroup $H\le G$ and $g\in G$, decide between (1) $g\notin H$ and (0) $g\in H$. The problem is in $\mathbf{QMA}$, is not known to be $\mathbf{QMA}$-complete, and is not known to be in $\mathbf{NP}$, in contrast to group *membership*, which is in $\mathbf{NP}$. The witness for case (1) is the uniform superposition over $H$ (@prob-dewolfqc-14-q9 asks for completeness; soundness is harder).

:::
