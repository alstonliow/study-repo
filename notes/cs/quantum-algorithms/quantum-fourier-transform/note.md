---
title: "The Quantum Fourier Transform"
sources: [dewolfqc-4]
requires: [cs/algorithm-topics/fast-fourier-transform, cs/quantum-foundations/unitary-gates]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 4 (The quantum Fourier transform; An efficient quantum circuit), in our own wording. The classical DFT, the FFT and polynomial multiplication of the same chapter are covered by @def-dft, @thm-fft and @cor-fast-polynomial-multiplication; the matrix of @def-fourier-matrix is $\sqrt N$ times the matrix used here. -->

The classical FFT computes the $N$ numbers $F_Nv$ in time $O(N\log N)$. The quantum Fourier transform applies the same unitary to the $N$ amplitudes of a state on only $n=\log N$ qubits, and does so with $O(n^2)$ gates, exponentially less than the vector length.

::: {#def-qft .definition name="Quantum Fourier transform"}

Let $\omega_N=e^{2\pi i/N}$. The *quantum Fourier transform* is the $N\times N$ matrix $F_N$ with entries $(F_N)_{jk}=\frac1{\sqrt N}\omega_N^{jk}$, acting on $\mathbb C^N$ by

$$
F_N:|k\rangle\mapsto\frac1{\sqrt N}\sum_{j=0}^{N-1}\omega_N^{jk}|j\rangle,\qquad\text{equivalently}\quad\sum_k\alpha_k|k\rangle\mapsto\sum_j\beta_j|j\rangle,\ \ \beta_j=\frac1{\sqrt N}\sum_k\omega_N^{jk}\alpha_k .
$$

:::

$F_N$ is symmetric and unitary: its columns are orthogonal with squared norm $N\cdot\frac1N=1$ by @thm-fourier-matrix-orthogonal, and the inverse is $F_N^{-1}=F_N^*$ with entries $\frac1{\sqrt N}\omega_N^{-jk}$. In terms of the characters $\chi_k(j)=\omega_N^{jk}$ of $\mathbb Z_N$ the transform maps the computational basis to the orthonormal "character basis" $|\chi_k\rangle=\frac1{\sqrt N}\sum_j\chi_k(j)|j\rangle$. For $N=2$ it is the Hadamard gate, and $H^{\otimes n}$ is the corresponding transform for the group $\mathbb Z_2^n$ (@thm-hadamard-transform).

## An efficient circuit

Let $N=2^n$ and write $j=j_1j_2\dots j_n$ with $j_1$ the most significant bit, $0.j_a\dots j_b$ for the binary fraction $\sum_{t\ge a}j_t2^{-(t-a+1)}$. Let $R_s=\begin{pmatrix}1&0\\0&e^{2\pi i/2^s}\end{pmatrix}$, a phase gate of @def-pauli-phase-gates.

::: {#prp-qft-product .proposition name="Product form of the QFT"}

For $N=2^n$ and $j\in\{0,\dots,N-1\}$,

$$
F_N|j\rangle=\bigotimes_{\ell=1}^n\frac1{\sqrt2}\Big(|0\rangle+e^{2\pi i\,j/2^\ell}|1\rangle\Big),\qquad e^{2\pi i\,j/2^\ell}=e^{2\pi i\,0.j_{n-\ell+1}\dots j_n}.
$$

So $F_N|j\rangle$ is a product state: the $\ell$-th output qubit depends only on the last $\ell$ bits of $j$.

:::

::: {.proof}

1. Write $k=k_1\dots k_n$, so $k/2^n=\sum_{\ell=1}^nk_\ell2^{-\ell}$. Then $\omega_N^{jk}=\prod_{\ell}e^{2\pi ijk_\ell/2^\ell}$.

2. Hence $F_N|j\rangle=\frac1{\sqrt{2^n}}\sum_{k_1,\dots,k_n}\prod_\ell e^{2\pi ijk_\ell/2^\ell}|k_1\dots k_n\rangle=\bigotimes_\ell\frac1{\sqrt2}\sum_{k_\ell\in\{0,1\}}e^{2\pi ijk_\ell/2^\ell}|k_\ell\rangle$.

3. The factor $e^{2\pi ij/2^\ell}$ only depends on $j\bmod2^\ell$, i.e. on the last $\ell$ bits of $j$, and $j/2^\ell\equiv0.j_{n-\ell+1}\dots j_n\pmod1$.

:::

::: {#thm-qft-circuit .theorem name="QFT circuit"}

For $N=2^n$, $F_N$ is implemented by the following circuit of $n$ Hadamard gates, $n(n-1)/2$ controlled phase gates and $\lfloor n/2\rfloor$ swaps, i.e. $O(n^2)$ gates. For $\ell=1,\dots,n$ in turn:

1. apply $H$ to qubit $\ell$;
2. for each $m=\ell+1,\dots,n$, apply a controlled-$R_{m-\ell+1}$ with control qubit $m$ and target qubit $\ell$;

and finally reverse the order of the $n$ qubits by swaps.

:::

::: {#fig-quantum-fourier-transform-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0,0)}]
\draw (0.5,-0.0) -- (9.9,-0.0);
\node[lab, anchor=east] at (0.45,-0.0) {$|j_1\rangle$};
\draw (0.5,-0.95) -- (9.9,-0.95);
\node[lab, anchor=east] at (0.45,-0.95) {$|j_2\rangle$};
\draw (0.5,-1.9) -- (9.9,-1.9);
\node[lab, anchor=east] at (0.45,-1.9) {$|j_3\rangle$};
\node[box] at (0.9,-0.0) {$H$};
\draw (2.25,-0.95) -- (2.25,-0.0);
\node[dot] at (2.25,-0.95) {};
\node[box] at (2.25,-0.0) {$R_2$};
\draw (3.6,-1.9) -- (3.6,-0.0);
\node[dot] at (3.6,-1.9) {};
\node[box] at (3.6,-0.0) {$R_3$};
\node[box] at (4.95,-0.95) {$H$};
\draw (6.3,-1.9) -- (6.3,-0.95);
\node[dot] at (6.3,-1.9) {};
\node[box] at (6.3,-0.95) {$R_2$};
\node[box] at (7.65,-1.9) {$H$};
\draw (9,-0.0) -- (9,-1.9);
\draw (8.85,-0.15) -- (9.15,0.15); \draw (8.85,0.15) -- (9.15,-0.15);
\draw (8.85,-2.05) -- (9.15,-1.75); \draw (8.85,-1.75) -- (9.15,-2.05);

\end{scope}
\end{tikzpicture}
\end{center}
```

The circuit for $F_8$. The phase gate $R_s$ multiplies $|1\rangle$ by $e^{2\pi i/2^s}$; the final swap reverses the qubit order.

:::

::: {.proof}

1. Consider qubit $\ell$ holding $|j_\ell\rangle$. $H$ turns it into $\frac1{\sqrt2}(|0\rangle+e^{2\pi i\,0.j_\ell}|1\rangle)$, because $e^{2\pi i0.j_\ell}=(-1)^{j_\ell}$.

2. The controlled-$R_{m-\ell+1}$ with control $j_m$ multiplies the $|1\rangle$-amplitude by $e^{2\pi ij_m/2^{m-\ell+1}}$. After all controls $m=\ell+1,\dots,n$ the phase is $e^{2\pi i(0.j_\ell+j_{\ell+1}/2^2+\dots+j_n/2^{n-\ell+1})}=e^{2\pi i\,0.j_\ell j_{\ell+1}\dots j_n}$.

3. The gates acting on qubit $\ell$ are controlled by the later qubits $m>\ell$, which have not yet been modified when qubit $\ell$ is processed, and qubit $\ell$ is never used as a control afterwards; so each qubit is processed as claimed.

4. Qubit $\ell$ then holds $\frac1{\sqrt2}(|0\rangle+e^{2\pi i0.j_\ell\dots j_n}|1\rangle)$, which by @prp-qft-product is the output qubit number $n-\ell+1$. A final reversal of the qubit order puts every factor in its place.

:::

The inverse $F_N^{-1}$ is the same circuit run backwards with every phase gate inverted, with the same size. For comparison, the classical FFT on a vector of length $N$ uses $\Theta(N\log N)=\Theta(2^nn)$ operations. The quantum circuit does not output the vector $F_Nv$: only measurements of the state are possible, so the QFT is useful as a subroutine whose outcome distribution carries the information (Simon, phase estimation, Shor).

## Approximate circuits

Gates $R_s$ with $s>\log n$ are very close to the identity, so they can be dropped. By the exercises on operator-norm distance, dropping $T$ gates $U_j$ changes the circuit by at most $\sum_j\lVert I-U_j\rVert$ in operator norm, and an operator-norm error $\varepsilon$ changes the output distribution of any measurement by at most $\varepsilon$ in total variation. This gives a circuit with $O(n\log n)$ gates within distance $1/n$ of $F_{2^n}$, which suffices for all uses below.
