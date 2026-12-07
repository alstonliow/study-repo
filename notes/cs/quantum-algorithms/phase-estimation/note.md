---
title: "Phase Estimation"
sources: [dewolfqc-4]
requires: [cs/quantum-algorithms/quantum-fourier-transform]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 4 (Application: phase estimation), in our own wording. The source omits the error analysis of the general case; the bound below is our own computation. -->

Phase estimation, due to Kitaev, reads off an eigenvalue of a unitary that one can apply controlled on a qubit register: the eigenvalue's phase becomes a phase pattern on the control register, which the inverse QFT converts to a bit string.

::: {#def-phase-estimation-problem .definition name="Phase estimation problem"}

Given a circuit for a unitary $U$ (in a form that allows controlled powers $U^{2^t}$) and an eigenvector $|\psi\rangle$ with $U|\psi\rangle=e^{2\pi i\varphi}|\psi\rangle$, $\varphi\in[0,1)$ unknown, find an $n$-bit approximation of $\varphi$.

:::

::: {#thm-phase-estimation .theorem name="Phase estimation algorithm"}

Let $N=2^n$.

1. Start with $|0^n\rangle|\psi\rangle$ and apply $H^{\otimes n}$ (or $F_N$) to the first register: $\frac1{\sqrt N}\sum_{j=0}^{N-1}|j\rangle|\psi\rangle$.
2. Apply $|j\rangle|\psi\rangle\mapsto|j\rangle U^j|\psi\rangle$, giving $\frac1{\sqrt N}\sum_je^{2\pi i\varphi j}|j\rangle|\psi\rangle$.
3. Apply $F_N^{-1}$ to the first register and measure it, giving $k\in\{0,\dots,N-1\}$.

If $\varphi=k_0/N$ for an integer $k_0$ (that is, $\varphi$ has an exact $n$-bit expansion) the outcome is $k=k_0$ with certainty. In general, with probability at least $4/\pi^2$ the outcome satisfies $|\varphi-k/N|\le\frac1{2N}$, the best $n$-bit approximation.

:::

::: {#fig-phase-estimation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0,0)}]
\draw (0.5,-0.0) -- (8.55,-0.0);
\node[lab, anchor=east] at (0.45,-0.0) {$|0\rangle$};
\draw (0.5,-0.95) -- (8.55,-0.95);
\node[lab, anchor=east] at (0.45,-0.95) {$|0\rangle$};
\draw (0.5,-1.9) -- (8.55,-1.9);
\node[lab, anchor=east] at (0.45,-1.9) {$|0\rangle$};
\draw (0.5,-2.85) -- (8.55,-2.85);
\node[lab, anchor=east] at (0.45,-2.85) {$|\psi\rangle$};
\node[lab, anchor=west] at (8.6,-2.85) {$|\psi\rangle$};
\node[box] at (0.9,-0.0) {$H$};
\node[box] at (0.9,-0.95) {$H$};
\node[box] at (0.9,-1.9) {$H$};
\draw (2.25,-2.85) -- (2.25,-0.0);
\node[dot] at (2.25,-0.0) {};
\node[box] at (2.25,-2.85) {$U^4$};
\draw (3.6,-2.85) -- (3.6,-0.95);
\node[dot] at (3.6,-0.95) {};
\node[box] at (3.6,-2.85) {$U^2$};
\draw (4.95,-2.85) -- (4.95,-1.9);
\node[dot] at (4.95,-1.9) {};
\node[box] at (4.95,-2.85) {$U$};
\path[draw=ink, fill=primarySoft] (5.8,0.38) rectangle (6.8,-2.28);
\node at (6.3,-0.95) {$F_8^{-1}$};
\node[box] at (7.65,-0.0) {\footnotesize meas.};
\node[box] at (7.65,-0.95) {\footnotesize meas.};
\node[box] at (7.65,-1.9) {\footnotesize meas.};

\end{scope}
\end{tikzpicture}
\end{center}
```

Phase estimation with $n=3$ control qubits: controlled powers $U^{4},U^2,U$ write $e^{2\pi i\varphi j}$ into the control register, which the inverse QFT converts into an estimate of $\varphi$.

:::

::: {.proof}

1. *Step 2 as a circuit.* With $j=j_1\dots j_n$ we have $U^j=\prod_tU^{j_t2^{n-t}}$, so step 2 is a sequence of controlled applications of $U^{2^{n-1}},\dots,U^2,U$, controlled on $j_1,\dots,j_n$. This uses $2^n-1$ applications of $U$ in total; $|\psi\rangle$ is unchanged because it is an eigenvector, and the eigenvalue phase is "kicked back" onto $|j\rangle$.

2. *Exact case.* After step 2 the first register is $\frac1{\sqrt N}\sum_je^{2\pi ik_0j/N}|j\rangle=F_N|k_0\rangle$, so $F_N^{-1}$ gives $|k_0\rangle$.

3. *General case.* The amplitude of $|k\rangle$ after $F_N^{-1}$ is $\frac1N\sum_{j=0}^{N-1}e^{2\pi i\delta j}$ with $\delta=\varphi-k/N$. For $\delta\notin\mathbb Z$ the geometric sum has absolute value
$$
\Big|\frac1N\,\frac{1-e^{2\pi iN\delta}}{1-e^{2\pi i\delta}}\Big|=\frac{|\sin(\pi N\delta)|}{N|\sin(\pi\delta)|}.
$$

4. Take $k$ the nearest integer to $N\varphi$, so $|\delta|\le\frac1{2N}$ and $\pi N|\delta|\le\frac\pi2$. Use $\sin x\ge\frac{2x}\pi$ on $[0,\frac\pi2]$ for the numerator and $\sin x\le x$ for the denominator: the amplitude is at least $\frac{2N|\delta|}{N\pi|\delta|}=\frac2\pi$.

5. Hence the probability of this $k$ is at least $\frac4{\pi^2}$. If $\delta=0$ the amplitude is $1$.

:::

To reach additive error $\varepsilon$ with constant success probability one takes $n=\lceil\log(1/\varepsilon)\rceil+O(1)$ and pays $O(1/\varepsilon)$ applications of $U$, the dominant cost; the success probability can be boosted by repeating and taking a majority or median. If $|\psi\rangle$ is not an eigenvector but a superposition of eigenvectors, the algorithm samples one eigenphase with probability equal to the squared overlap, which is the form in which phase estimation is used later.
