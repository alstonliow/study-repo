---
title: "Classical and Quantum Complexity Classes"
sources: [dewolfqc-13]
requires: [cs/space-complexity/space-complexity, cs/quantum-algorithms/grover]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 13 (Classical and quantum complexity classes), in our own wording. -->

A complexity class is a set of languages of similar difficulty. The quantum classes of Bernstein and Vazirani sit between $\mathbf P$ and $\mathbf{PSPACE}$, and the question is how they relate to $\mathbf{NP}$.

::: {#def-classical-classes .definition name="Classical classes"}

A language $L\subseteq\{0,1\}^*$ is the same as a sequence of Boolean functions $f_n:\{0,1\}^n\to\{0,1\}$ with $f_n(x)=1$ iff $x\in L$.

- $\mathbf P$: solvable by a classical deterministic computer in polynomial time.
- $\mathbf{BPP}$: solvable by a classical randomised polynomial-time computer with error probability at most $1/3$ on every input.
- $\mathbf{NP}$: $x\in L$ iff there is a witness $y$ of polynomial length with $A(x,y)=1$ for a deterministic polynomial-time $A$. A language is $\mathbf{NP}$-complete if every $\mathbf{NP}$ language reduces to it by a polynomial-time map; satisfiability is the standard example.
- $\mathbf{PSPACE}$: solvable by a classical deterministic computer in polynomial space.
- $\mathbf{PP}$: like $\mathbf{BPP}$ but with success probability only required to be greater than $1/2$, so possibly exponentially close to $1/2$.

:::

::: {#def-quantum-classes .definition name="Quantum classes"}

A polynomial-time quantum algorithm is a *family* of circuits $\{C_n\}$, with at most $p(n)$ gates for inputs of length $n$, that is *uniform*: a classical Turing machine given $n$ and $j$ outputs in time $\mathrm{poly}(n)$ the $j$-th gate of $C_n$ with its wires. (Without uniformity $C_n$ could encode, for instance, which Turing machines halt.)

- $\mathbf{EQP}$: solvable exactly by quantum computers in polynomial time. This depends on the gate set and is not very interesting.
- $\mathbf{BQP}$: solvable in polynomial time with error probability at most $1/3$ on every input; the accepted formalisation of "efficiently solvable by quantum computers" (@def-quantum-circuit).
- $\mathbf{QMA}$ (quantum Merlin–Arthur): the quantum analogue of $\mathbf{NP}$, in which a prover supplies a quantum witness of polynomially many qubits; defined in @sec-cs-quantum-complexity-qma. Exact quantum $\mathbf{NP}$ again depends on the gate set.
- $\mathbf{QPSPACE}$: solvable by quantum computers in polynomial space with error at most $1/3$.

:::

In all these classes the error $1/3$ can be reduced to any constant $\varepsilon>0$ by repeating $O(\log(1/\varepsilon))$ times and taking the majority.

::: {#prp-bpp-in-bqp .proposition name="BPP ⊆ BQP"}

$\mathbf{BPP}\subseteq\mathbf{BQP}$.

:::

::: {.proof}

1. On inputs of a fixed length $n$ a $\mathbf{BPP}$ machine is a polynomial-size reversible circuit of Toffoli gates acting on the input, workspace and random bits.

2. A quantum computer produces each random bit as $H|0\rangle$ followed by measurement (or by leaving it as a superposition), runs the same Toffoli circuit, and measures the answer bit. $\square$

:::

::: {#fig-quantum-complexity-classes-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (P) at (0,0) {$\mathbf P$}; \node[box] (BPP) at (2,0) {$\mathbf{BPP}$}; \node[box] (BQP) at (4,0) {$\mathbf{BQP}$};
\node[box] (PP) at (6,0) {$\mathbf{PP}$}; \node[box] (PS) at (8,0) {$\mathbf{PSPACE}$};
\foreach \a/\b in {P/BPP,BPP/BQP,BQP/PP,PP/PS} { \draw[->] (\a) -- (\b); }
\node[box] (NP) at (2,-1.6) {$\mathbf{NP}$}; \draw[->] (P) -- (NP); \draw[->] (NP) -- (PP);
\end{tikzpicture}
\end{center}
```

Known inclusions between the classes; $\mathbf{BQP}\subseteq\mathbf{PP}$ is @prob-dewolfqc-13-q4 and $\mathbf{NP}\subseteq\mathbf{PP}$ is standard. $\mathbf{NP}$ and $\mathbf{BQP}$ are not known to be comparable.

:::

Hence $\mathbf P\subseteq\mathbf{BPP}\subseteq\mathbf{BQP}\subseteq\mathbf{PSPACE}$, the last inclusion proved in @thm-bqp-in-pspace. It is generally believed that $\mathbf P=\mathbf{BPP}$ and that the other inclusions are strict. Factoring (as a decision problem) is in $\mathbf{BQP}$ by Shor's algorithm and is believed not to be in $\mathbf{BPP}$. A proof that $\mathbf{BQP}\ne\mathbf{BPP}$ would imply $\mathbf P\ne\mathbf{PSPACE}$, a major open problem, so it will be hard.

$\mathbf{NP}$-complete problems are believed not to be in $\mathbf{BQP}$; the evidence is the $\Omega(\sqrt N)$ lower bound for search (@thm-or-lower-bound), which shows that brute-force quantum search gains only a square root, and nobody knows better than brute force for general satisfiability. There may also be problems in $\mathbf{BQP}$ outside $\mathbf{NP}$, so the two classes may be incomparable. Also $\mathbf{QPSPACE}=\mathbf{PSPACE}$.

The decision version of factoring (@prob-dewolfqc-13-q1) asks whether $N$ has a prime factor in $\{k,\dots,N-1\}$; an efficient solution of it would give the prime factors themselves.
