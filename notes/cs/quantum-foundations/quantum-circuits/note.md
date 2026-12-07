---
title: "Quantum Circuits"
sources: [dewolfqc-2]
requires: [cs/quantum-foundations/unitary-gates, cs/quantum-foundations/measurement, cs/advanced-complexity/probabilistic-computation]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 2 (Quantum computation), in our own wording. The quantum Turing machine model is not covered. -->

A quantum circuit replaces the AND, OR and NOT gates of a Boolean circuit by quantum gates; this is the model in which quantum algorithms are analysed.

## Classical circuits

A *Boolean circuit* is a directed acyclic graph of input nodes, AND/OR/NOT gates and output nodes; it *computes* $f:\{0,1\}^n\to\{0,1\}^m$ if the outputs equal $f(x)$ for all $x$. A *circuit family* $\{C_n\}$ decides a language $L$ if $C_n$ outputs $1$ exactly on the $n$-bit strings in $L$; it is *uniformly polynomial* if a log-space machine outputs $C_n$ from $n$. Such families decide exactly the languages in $\mathrm{P}$. A *randomized circuit* also receives random bits and must be correct with probability at least $2/3$ on every input; these decide exactly $\mathrm{BPP}$ (@def-bpp), and the constant $2/3$ may be replaced by any constant in $(\frac12,1)$ by amplification (@lem-amplification).

## Reversible classical computation

::: {#def-toffoli .definition name="Toffoli gate"}

The *Toffoli* gate (CCNOT) is the 3-qubit gate $|a,b,c\rangle\mapsto|a,b,c\oplus ab\rangle$: it negates the third bit iff both of the first two are $1$.

:::

::: {#prp-toffoli-classical .proposition name="Toffoli computes every classical function reversibly"}

Every Boolean circuit of size $s$ can be simulated by a circuit of $O(s)$ Toffoli gates, using auxiliary bits with fixed values; in particular for every $f:\{0,1\}^n\to\{0,1\}^m$ computed by a classical circuit there is a Toffoli circuit mapping $|z\rangle|0\rangle\mapsto|z\rangle|f(z)\rangle$.

:::

::: {.proof}

1. With the third input fixed to $0$, Toffoli outputs $ab$ on the third wire: this is AND. With the first two inputs fixed to $1$ it outputs $\neg c$: this is NOT.

2. AND and NOT suffice for any Boolean circuit, so replacing each gate by a Toffoli with auxiliary wires gives a reversible simulation that keeps the inputs and the intermediate bits.

3. Copying the output to a fresh register with CNOTs and running the circuit backwards (the inverse of a Toffoli is itself) restores the workspace to $0$, leaving $|z\rangle|f(z)\rangle$.

:::

## Quantum circuits and BQP

::: {#def-quantum-circuit .definition name="Quantum circuit, BQP"}

A *quantum circuit* acts on $n$ input qubits, possibly extra workspace qubits initialised to $|0\rangle$, and consists of a sequence of gates, each unitary on at most two or three qubits, followed by measurement of some or all qubits in the computational basis. It is drawn with one horizontal wire per qubit and time running from left to right; a control is a dot joined to the gate it controls. Its *size* is the number of gates. Gates in parallel multiply as tensor products, gates in sequence as matrix products. The class $\mathrm{BQP}$ consists of the languages decided with success probability at least $2/3$ by a uniformly generated family of quantum circuits of polynomial size.

:::

::: {#fig-quantum-circuits-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0,0)}]
\draw (0.5,-0.0) -- (3.15,-0.0);
\node[lab, anchor=east] at (0.45,-0.0) {$|0\rangle$};
\draw (0.5,-0.95) -- (3.15,-0.95);
\node[lab, anchor=east] at (0.45,-0.95) {$|0\rangle$};
\node[box] at (0.9,-0.0) {$H$};
\draw (2.25,-0.95) -- (2.25,-0.0);
\node[dot] at (2.25,-0.0) {};
\draw[fill=white] (2.25,-0.95) circle (0.2); \draw (2.05,-0.95) -- (2.45,-0.95); \draw (2.25,-1.15) -- (2.25,-0.75);

\end{scope}
\begin{scope}[shift={(5.2,0)}]
\draw (0.5,-0.0) -- (1.8,-0.0);
\node[lab, anchor=east] at (0.45,-0.0) {$a$};
\node[lab, anchor=west] at (1.85,-0.0) {$a$};
\draw (0.5,-0.95) -- (1.8,-0.95);
\node[lab, anchor=east] at (0.45,-0.95) {$b$};
\node[lab, anchor=west] at (1.85,-0.95) {$b$};
\draw (0.5,-1.9) -- (1.8,-1.9);
\node[lab, anchor=east] at (0.45,-1.9) {$0$};
\node[lab, anchor=west] at (1.85,-1.9) {$ab$};
\draw (0.9,-1.9) -- (0.9,-0.0);
\node[dot] at (0.9,-0.0) {};
\node[dot] at (0.9,-0.95) {};
\draw[fill=white] (0.9,-1.9) circle (0.2); \draw (0.7,-1.9) -- (1.1,-1.9); \draw (0.9,-2.1) -- (0.9,-1.7);

\end{scope}
\node[lab, note] at (2,-2.1) {EPR pair: $\frac1{\sqrt2}(|00\rangle+|11\rangle)$};
\node[lab, note] at (6.5,-2.35) {Toffoli computes AND};
\end{tikzpicture}
\end{center}
```

Left: a Hadamard followed by a CNOT turns $|00\rangle$ into an EPR pair. Right: a Toffoli gate with the third wire set to $0$ computes the AND of the first two bits.

:::

For example, the circuit of a Hadamard on the first qubit followed by a CNOT maps $|00\rangle$ to the EPR pair $\frac1{\sqrt2}(|00\rangle+|11\rangle)$ (left), and a Toffoli gate with third input $0$ computes AND (right). Since each gate is unitary, the circuit for $U=U_1U_2U_3$ has the inverse $U^{-1}=U_3^{-1}U_2^{-1}U_1^{-1}$ of the same size: reverse the gate order and invert each gate.

::: {#prp-measurement-by-gates .proposition name="General measurements by gates"}

A projective measurement with projectors $P_0,P_1$ of rank $2^n/2$ each on $n$ qubits can be implemented by a unitary followed by a computational-basis measurement of the first qubit.

:::

::: {.proof}

1. Choose orthonormal bases of the two ranges and let $U$ map the $j$-th basis vector of range$(P_0)$ to $|0\rangle|j\rangle$ and that of range$(P_1)$ to $|1\rangle|j\rangle$; this is unitary because the ranges are orthogonal and span the space.

2. Measuring the first qubit of $U|\phi\rangle$ gives outcome $b$ with probability $\lVert P_b|\phi\rangle\rVert^2$, as required. Applying $U^{-1}$ afterwards also recovers the post-measurement state.

:::

The size of $U$ may be large if the measurement is complicated; this is as it should be. The same idea shows that intermediate measurements can be postponed to the end: a one-qubit measurement in the middle of a circuit is a CNOT copying that qubit onto a fresh workspace qubit (exercise), after which the original qubit is never measured.
