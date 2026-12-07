---
title: "Universal Sets of Quantum Gates"
sources: [dewolfqc-2]
requires: [cs/quantum-foundations/quantum-circuits]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 2 (Universality of various sets of elementary gates), in our own wording. The universality theorems are quoted from the literature, not proved here; only the one-qubit decomposition is proved. -->

Which gates should a quantum circuit be allowed to use? Several small sets are equivalent in power, which is why algorithms can be described with whatever gates are convenient.

::: {#def-universal-gate-set .definition name="Universal gate set"}

A set of gates is *universal* if every unitary on any number of qubits can be written as a circuit of these gates, and *universal in the sense of approximation* if every unitary can be approximated to any desired accuracy $\varepsilon$ (in operator norm) by such circuits.

:::

::: {#thm-universal-sets .theorem name="Standard universal gate sets"}

1. All one-qubit gates together with CNOT form a universal set.

2. CNOT, the Hadamard gate $H$ and the $T$-gate $R_{\pi/4}$ form a set that is universal in the sense of approximation.

3. The Hadamard and Toffoli gates are universal in the sense of approximation for all unitaries with real entries.

:::

These are quoted results; (1) is due to Barenco et al. and the others follow it up with finite one-qubit gate sets. The first set contains infinitely many gates, which no experiment realises exactly, so the finite sets matter in practice. The *Solovay–Kitaev theorem* says that the approximation in (2) is cheap: any gate on one or two qubits can be approximated to error $\varepsilon$ by a circuit of only $\mathrm{polylog}(1/\varepsilon)$ gates of the set. In particular an arbitrary two-qubit gate up to an exponentially small error costs only polynomially many gates.

## One-qubit gates

::: {#prp-one-qubit-decomposition .proposition name="Decomposition of one-qubit unitaries"}

For every $2\times2$ unitary $U$ there are angles $\alpha,\beta,\gamma\in[0,2\pi)$ and $\theta\in[0,\pi/2]$ with

$$
U=e^{i\alpha}\begin{pmatrix}1&0\\0&e^{i\beta}\end{pmatrix}\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}\begin{pmatrix}1&0\\0&e^{i\gamma}\end{pmatrix}.
$$

If $U$ has real entries, this holds with $\alpha\in\{0,\pi\}$, $\beta,\gamma\in\{0,\pi\}$: a rotation, possibly preceded and followed by $Z$ gates, up to a sign.

:::

::: {.proof}

1. Write the first column of $U$ as $(e^{i\alpha}\cos\theta,\ e^{i(\alpha+\beta)}\sin\theta)^T$ with $\theta\in[0,\pi/2]$, which is possible because the column has norm $1$.

2. The second column is a unit vector orthogonal to the first, so it equals $e^{i\delta}\big(-\overline{u_{10}},\ \overline{u_{00}}\big)^T=e^{i\delta}\big(-e^{-i(\alpha+\beta)}\sin\theta,\ e^{-i\alpha}\cos\theta\big)^T$ for some $\delta$.

3. The product on the right equals $e^{i\alpha}\begin{pmatrix}\cos\theta&-e^{i\gamma}\sin\theta\\e^{i\beta}\sin\theta&e^{i(\beta+\gamma)}\cos\theta\end{pmatrix}$. Its first column matches by step 1. Its second column matches when $e^{i(\alpha+\gamma)}=e^{i(\delta-\alpha-\beta)}$, that is $\gamma=\delta-2\alpha-\beta$; the entry in the lower right then agrees as well.

4. For real $U$ the same argument with all phases equal to $\pm1$ gives the real version (an exercise).

:::

::: {#fig-universal-gate-sets-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0,0)}]
\draw (0.5,-0.0) -- (4.5,-0.0);
\node[lab, anchor=east] at (0.45,-0.0) {$|\phi\rangle$};
\node[lab, anchor=west] at (4.55,-0.0) {$e^{-i\alpha}U|\phi\rangle$};
\node[box] at (0.9,-0.0) {$R_\gamma$};
\node[box] at (2.25,-0.0) {$U_\theta$};
\node[box] at (3.6,-0.0) {$R_\beta$};

\end{scope}
\end{tikzpicture}
\end{center}
```

A one-qubit unitary as a circuit: the phase gate $R_\gamma=\mathrm{diag}(1,e^{i\gamma})$, the rotation $U_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ and the phase gate $R_\beta$, up to the global phase $e^{i\alpha}$.

:::

Since a global phase $e^{i\alpha}$ is unobservable, every one-qubit gate is, up to phase, a rotation conjugated by two phase gates; this is the reason a single rotation gate (and, in practice, finitely many of them) is enough for the first universal set.
