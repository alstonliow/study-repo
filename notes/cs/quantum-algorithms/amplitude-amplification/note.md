---
title: "Amplitude Amplification and Satisfiability"
sources: [dewolfqc-7]
requires: [cs/quantum-algorithms/grover]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 7 (Amplitude amplification; Application: faster solution for satisfiability), in our own wording. -->

The analysis of Grover's algorithm uses nothing about search except a starting state and a way to recognise the good part. Replacing the Hadamard layer by an arbitrary algorithm $A$ gives a quadratic speed-up for any procedure that succeeds with some probability $p$ and whose success can be recognised.

::: {#def-amplitude-amplification .definition name="Amplitude amplification"}

Let $A$ be a unitary circuit (without measurements) on $m$ qubits with

$$
A|0^m\rangle=\sqrt p\,|\psi_1\rangle+\sqrt{1-p}\,|\psi_0\rangle,
$$

where $|\psi_1\rangle$ (*good*) and $|\psi_0\rangle$ (*bad*) are orthogonal unit vectors. Suppose $R_G$ is a circuit that negates $|\psi_1\rangle$ and fixes $|\psi_0\rangle$ (for example a $Z$ gate on the last qubit if that qubit is $1$ in $|\psi_1\rangle$ and $0$ in $|\psi_0\rangle$), and let $R_0=2|0^m\rangle\langle0^m|-I$. The *amplification iterate* is

$$
\mathcal Q=A\,R_0\,A^{-1}\,R_G .
$$

*Amplitude amplification* starts with $|U\rangle=A|0^m\rangle$, applies $\mathcal Q$ $k=O(1/\sqrt p)$ times and measures.

:::

::: {#fig-amplitude-amplification-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0,0)}]
\draw (0.5,-0.0) -- (5.85,-0.0);
\node[lab, anchor=east] at (0.45,-0.0) {$|\psi\rangle$};
\node[lab, anchor=west] at (5.9,-0.0) {$\mathcal Q|\psi\rangle$};
\node[box] at (0.9,-0.0) {$R_G$};
\node[box] at (2.25,-0.0) {$A^{-1}$};
\node[box] at (3.6,-0.0) {$R_0$};
\node[box] at (4.95,-0.0) {$A$};

\end{scope}
\end{tikzpicture}
\end{center}
```

One iterate $\mathcal Q=AR_0A^{-1}R_G$ (time runs from left to right, so $R_G$ acts first). The wire stands for $m$ qubits.

:::

::: {#thm-amplitude-amplification .theorem name="Amplitude amplification"}

Let $\theta=\arcsin\sqrt p$. On the plane spanned by $|\psi_0\rangle,|\psi_1\rangle$, $\mathcal Q$ is the rotation by $2\theta$ towards $|\psi_1\rangle$, so $\mathcal Q^k|U\rangle=\sin((2k+1)\theta)|\psi_1\rangle+\cos((2k+1)\theta)|\psi_0\rangle$. With $k$ the integer nearest to $\frac\pi{4\theta}-\frac12$ the failure probability is at most $p$, and $k=O(1/\sqrt p)$.

:::

::: {.proof}

1. $R_G$ is the reflection through $|\psi_0\rangle$ in the plane. $AR_0A^{-1}=2A|0^m\rangle\langle0^m|A^{-1}-I$ fixes $|U\rangle=A|0^m\rangle$ and negates every vector orthogonal to it, so it is the reflection through $|U\rangle$; this uses that $A$ is a unitary without measurements, so that $A^{-1}$ exists.

2. $|U\rangle$ makes the angle $\theta$ with $|\psi_0\rangle$ because $\sin\theta=\sqrt p$. The two reflections compose to a rotation by twice the angle between their axes, $2\theta$, exactly as in @lem-grover-rotation.

3. The rest is the computation of @thm-grover with $p$ in place of $t/N$.

:::

Grover's algorithm is the special case $m=n$, $A=A^{-1}=H^{\otimes n}$, $p=t/N$ and $R_G=O_{x,\pm}$. Any unitary algorithm $A$ with success probability $p$ that has an efficiently recognisable solution can be amplified to constant success probability using $O(1/\sqrt p)$ runs of $A$ and $A^{-1}$, whereas classical repetition needs $O(1/p)$ runs. If $p$ is unknown, exponentially decreasing guesses are tried as for Grover with an unknown number of solutions.

## Satisfiability

::: {#prp-grover-sat .proposition name="Quadratic speed-up for brute-force search problems"}

Let $\varphi(i_1,\dots,i_n)$ be a Boolean formula computable by a classical circuit of size $s$. Then a satisfying assignment (if any exists) can be found with high probability by a quantum circuit with $O(\sqrt{2^n}\,(n+s))$ elementary gates.

:::

::: {.proof}

1. Put $x_i=\varphi(i)$ for $i\in\{0,1\}^n$, an $N=2^n$-bit input.

2. By @prp-toffoli-classical there is a Toffoli circuit $U_\varphi:|i,0,0\rangle\mapsto|i,\varphi(i),w_i\rangle$ with classical workspace $w_i$, of size $O(s)$.

3. Define $O$ as: apply $U_\varphi$, apply $Z$ to the second register, apply $U_\varphi^{-1}$. This gives $|i\rangle\mapsto(-1)^{\varphi(i)}|i\rangle$ and returns the workspace to $|0\rangle$. Leaving workspace entangled with $|i\rangle$ would destroy the interference (see @sec-cs-quantum-foundations-quantum-oracles), which is why the clean-up is needed.

4. Run Grover with this oracle ($O(\sqrt{2^n})$ iterations, each of cost $O(s+n)$) and test the output.

:::

If brute-force search is essentially the best classical algorithm for an NP-hard problem, this speeds it up quadratically but not exponentially. For problems where classical algorithms are much faster than brute force, as for the travelling salesman problem, Grover gives no such gain.
