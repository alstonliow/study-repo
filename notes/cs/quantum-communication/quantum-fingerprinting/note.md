---
title: "Quantum Fingerprinting"
sources: [dewolfqc-16]
requires: [cs/quantum-communication/swap-test, cs/quantum-communication/classical-communication-complexity]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 16 (Example 4), in our own wording. The existence of good codes and the classical SMP bounds are cited. -->

Quantum communication gives an exponential saving even for the *total* function equality, in a restricted model with no shared resources: each party sends a short quantum fingerprint of its input to a referee.

::: {#def-smp-model .definition name="Simultaneous message passing (SMP)"}

Alice and Bob receive $x,y\in\{0,1\}^n$. They share no randomness or entanglement (only local randomness) and do not talk to each other; each sends one message to a *referee*, who outputs $f(x,y)$. The cost is the number of bits (qubits) sent to the referee.

:::

Classically, the bounded-error SMP complexity of equality is $\Theta(\sqrt n)$: the lower bound is due to Newman and Szegedy and the matching protocol with $O(\sqrt n)$-bit messages to Ambainis (both cited). Quantumly only $O(\log n)$ qubits are needed.

::: {#def-quantum-fingerprint .definition name="Quantum fingerprinting scheme"}

An *$(n,m,\varepsilon)$-quantum fingerprinting scheme* maps $x\in\{0,1\}^n$ to an $m$-qubit state $|\phi_x\rangle$ such that $|\langle\phi_x|\phi_y\rangle|\le\varepsilon$ for all distinct $x,y$.

:::

::: {#thm-quantum-fingerprint-construction .theorem name="Fingerprints from good codes"}

Let $C:\{0,1\}^n\to\{0,1\}^N$ be a code with $N=O(n)$ and $d(C(x),C(y))\in[0.49N,0.51N]$ for all $x\ne y$ (such codes exist, for instance random linear codes; cited). Then

$$
|\phi_x\rangle=\frac1{\sqrt N}\sum_{j=1}^N(-1)^{C(x)_j}|j\rangle
$$

is an $(n,\lceil\log N\rceil,0.02)$-quantum fingerprinting scheme, and $\lceil\log N\rceil=\log n+O(1)$.

:::

::: {.proof}

1. $|\phi_x\rangle$ is a unit vector in $N$ dimensions, so it fits in $\lceil\log N\rceil=\log n+O(1)$ qubits.

2. For $x\ne y$, the terms $(-1)^{C(x)_j+C(y)_j}$ equal $+1$ at the $N-d$ positions where the codewords agree and $-1$ at the $d=d(C(x),C(y))$ positions where they differ, so

$$
\langle\phi_x|\phi_y\rangle=\frac1N\sum_{j=1}^N(-1)^{C(x)_j+C(y)_j}=\frac{N-2d}{N}.
$$

3. With $d\in[0.49N,0.51N]$ this lies in $[-0.02,0.02]$.

:::

::: {#thm-fingerprint-equality .theorem name="Equality in the SMP model with $O(\log n)$ qubits"}

Alice and Bob send the fingerprints $|\phi_x\rangle$ and $|\phi_y\rangle$ to the referee, who runs the SWAP test (@def-swap-test) on them and outputs "different" iff the test shows $1$. This has one-sided error and, with a constant number of repetitions, bounded error, using $O(\log n)$ qubits.

:::

::: {.proof}

1. If $x=y$ the two states are identical and by @prp-swap-test the test shows $1$ with probability $0$, so the referee is never wrong on equal inputs.

2. If $x\ne y$ then $|\langle\phi_x|\phi_y\rangle|\le0.02$, so the test shows $1$ with probability at least $\frac12(1-0.0004)\approx0.4998$.

3. Each repetition uses fresh fingerprints, so after $k$ repetitions the probability of never seeing $1$ on unequal inputs is at most $0.5002^k$; already $k=2$ gives error below $0.26<\frac13$. The total communication is $2k\lceil\log N\rceil=O(\log n)$ qubits.

:::

::: {#fig-quantum-fingerprinting-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (A) at (0,2) {Alice: $x$};
\node[box] (B) at (6,2) {Bob: $y$};
\node[box] (R) at (3,0) {Referee: SWAP test};
\draw[->, emph] (A) -- node[lab, left] {$|\phi_x\rangle$} (R);
\draw[->, emph] (B) -- node[lab, right] {$|\phi_y\rangle$} (R);
\draw[->] (R) -- ++(0,-0.9) node[lab, below] {$x\overset?=y$};
\end{tikzpicture}
\end{center}
```

The SMP model: each party sends a $\log n+O(1)$-qubit fingerprint to the referee.

:::

A fingerprint is a small object that does not contain much information about $x$ (by @thm-holevo it cannot, in $O(\log n)$ qubits) but suffices to test equality with another fingerprinted object, much like a physical fingerprint.
