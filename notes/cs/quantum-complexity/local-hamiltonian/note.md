---
title: "The Local Hamiltonian Problem"
sources: [dewolfqc-14]
requires: [cs/quantum-complexity/qma, cs/quantum-algorithms/hamiltonian-simulation, cs/time-complexity/np-complete-reductions]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 14 (The local Hamiltonian problem), in our own wording. The NP-hardness of MAX-2-SAT gap problems (Håstad) is cited. -->

Satisfiability asks whether some assignment violates no clause; the quantum analogue asks whether some state has a low energy. A $k$-SAT formula becomes a diagonal $k$-local Hamiltonian by giving a unit penalty to every violated clause, and allowing arbitrary local terms leads to the central $\mathbf{QMA}$-complete problem.

::: {#exm-sat-hamiltonian .example name="A SAT formula as a diagonal Hamiltonian"}

For a clause $C=x_1\vee\neg x_2\vee x_3$ the only non-satisfying assignment is $x_1x_2x_3=010$. Let $H_C$ be the diagonal matrix with a $1$ at the index $010$ and $0$ elsewhere (tensored with the identity on the other qubits), so $\langle x|H_C|x\rangle=0$ if $x$ satisfies $C$ and $1$ otherwise. For $\phi=C_1\wedge\dots\wedge C_m$ put $H_\phi=\sum_jH_{C_j}$. Then $H_\phi$ is $3$-local, its eigenvalues lie in $[0,m]$, and $\langle x|H_\phi|x\rangle$ is the number of clauses that $x$ violates. Hence $\lambda_{\min}(H_\phi)=m-(\text{maximal number of satisfiable clauses})$, and $\phi$ is satisfiable iff $\lambda_{\min}=0$. The same works for $k$-SAT with $k$-local terms.

:::

::: {#exm-3sat-instance .example name="A 3-SAT instance"}

The formula $(x_1\vee\neg x_2\vee x_3)\wedge(\neg x_1\vee x_2\vee x_5)\wedge(\neg x_2\vee\neg x_3\vee\neg x_5)\wedge(x_3\vee x_4\vee\neg x_5)$ is a $3$-SAT instance with $m=4$ clauses on $n=5$ variables. Here $n$ counts variables, not the input length. $k$-SAT is $\mathbf{NP}$-complete for $k\ge3$, while $2$-SAT is in $\mathbf P$.

:::

::: {#def-local-hamiltonian-problem .definition name="The $k$-local Hamiltonian problem"}

Given a classical description of an $n$-qubit Hamiltonian $H=\sum_{j=1}^mH_j$ where each $H_j$ is $k$-local with $0\preceq H_j\preceq I$, and numbers $a,b\in[0,m]$ with $b-a\ge1/\mathrm{poly}(n)$, promised that the minimal eigenvalue (the *ground state energy*) satisfies $\lambda_{\min}\le a$ or $\lambda_{\min}\ge b$, decide which.

:::

::: {#fig-local-hamiltonian-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->, faint] (-0.3,0) -- (7.2,0) node[lab, anchor=west] {$x$}; \draw[->, faint] (0,-0.2) -- (0,3.2) node[lab, anchor=south] {$\langle x|H_\phi|x\rangle$};
\foreach \x/\h in {0.7/2,1.5/1,2.3/3,3.1/1,3.9/0,4.7/2,5.5/1,6.3/3} { \fill[bar] (\x-0.2,0) rectangle (\x+0.2,\h*0.8); }
\node[lab, note, anchor=north] at (3.9,0) {satisfying};
\node[lab, anchor=west] at (7.6,0) {$\lambda_{\min}=0$ iff $\phi$ satisfiable};
\end{tikzpicture}
\end{center}
```

The energy of an assignment under $H_\phi$ counts its violated clauses; the ground-state energy is $0$ exactly when the formula is satisfiable.

:::

The description lists each term as a $2^k\times2^k$ matrix and the $k$ qubits it acts on, so the input length is polynomial when $m=\mathrm{poly}(n)$, $k=O(\log n)$ and the entries have $\mathrm{poly}(n)$ bits. The condition $0\preceq H_j$ is not essential: from $-I\preceq H_j\preceq I$ put $H_j'=(H_j+I)/2$, which gives $\lambda'_{\min}=(\lambda_{\min}+m)/2$ and so models negative energies. Distinguishing $\lambda_{\min}\le a$ from $\lambda_{\min}\ge b$ is essentially equivalent to approximating $\lambda_{\min}$ within $O(b-a)$ (@prob-dewolfqc-14-q3). Ground states matter for the low-temperature properties of materials and for chemical reaction rates, and natural Hamiltonians are $k$-local for small $k$ because particles mostly interact with their neighbours.

::: {#prp-local-hamiltonian-np-hard .proposition name="NP-hardness"}

The $2$-local Hamiltonian problem is $\mathbf{NP}$-hard, already when $b-a=\Omega(m)$.

:::

::: {.proof}

1. A $2$-SAT instance $\phi$ gives a $2$-local $H_\phi$ with $\lambda_{\min}=m-{}$the maximal number of satisfiable clauses (@exm-sat-hamiltonian).

2. Deciding whether this number is large or smaller by $\Omega(m)$ is the MAX-2-SAT gap problem, which is $\mathbf{NP}$-hard (Håstad, cited). $\square$

:::

Since $\mathbf{NP}\not\subseteq\mathbf{BQP}$ is believed, a quantum computer is unlikely to solve it efficiently. For $1$-local Hamiltonians the problem is easy (@prob-dewolfqc-14-q2). By contrast with $2$-SAT, which is in $\mathbf P$, the $2$-local Hamiltonian problem with a polynomially small gap is complete for $\mathbf{QMA}$ (@sec-cs-quantum-complexity-local-hamiltonian-qma-complete).

::: {#prp-local-hamiltonian-in-qma .proposition name="Membership in QMA"}

The $k$-local Hamiltonian problem is in $\mathbf{QMA}$, for $k=O(\log n)$.

:::

The witness is a ground state. Two verification methods work (@prob-dewolfqc-14-q4): measure the observable $H_j$ for a uniformly random $j$ on a few fresh copies of the witness and estimate the average energy $\frac1m\langle H\rangle$; or apply phase estimation to $e^{iH/m}$, implemented by Hamiltonian simulation, to the witness. In both cases accept iff the estimate is below the midpoint between $a$ and $b$.
