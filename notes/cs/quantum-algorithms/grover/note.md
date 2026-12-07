---
title: "Grover's Search Algorithm"
sources: [dewolfqc-7]
requires: [cs/quantum-foundations/quantum-oracles]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 7 (The problem; Grover's algorithm), in our own wording. -->

Grover's algorithm finds a marked element among $N$ with $O(\sqrt N)$ queries, whereas a classical randomized algorithm needs $\Theta(N)$. Each iteration is a rotation of the state by a fixed angle towards the marked elements, and the number of iterations is chosen so that the rotation ends up on them.

::: {#def-quantum-search-problem .definition name="Search problem"}

Given $x\in\{0,1\}^N$ with $N=2^n$, find an index $i$ with $x_i=1$, or report that there is none. Let $t=|x|$ be the number of solutions.

:::

::: {#def-grover-iterate .definition name="Grover iterate"}

Let $O_{x,\pm}|i\rangle=(-1)^{x_i}|i\rangle$ be the phase query (@prp-phase-kickback) and $R_0$ the unitary that multiplies every basis state $|i\rangle$ with $i\ne0^n$ by $-1$ and fixes $|0^n\rangle$ (implementable with $O(n)$ gates). The *Grover iterate* is

$$
\mathcal G=H^{\otimes n}R_0H^{\otimes n}O_{x,\pm},
$$

one query and $O(\log N)$ other gates. *Grover's algorithm* starts in $H^{\otimes n}|0^n\rangle=|U\rangle=\frac1{\sqrt N}\sum_i|i\rangle$, applies $\mathcal G$ $k$ times and measures.

:::

::: {#fig-grover-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->, faint] (-0.3,0) -- (3.9,0) node[lab, anchor=west] {$|B\rangle$}; \draw[->, faint] (0,-1.5) -- (0,3.9) node[lab, anchor=south] {$|G\rangle$};
\draw[->, emph] (0,0) -- (3.01,1.09) node[lab, anchor=west] {$|U\rangle$};
\draw[->, faint] (0,0) -- (3.01,-1.09) node[lab, anchor=west] {$O_{x,\pm}|U\rangle$};
\draw[->, bold] (0,0) -- (1.6,2.77) node[lab, anchor=south west] {$\mathcal G|U\rangle$};
\draw (1,0) arc (0:20:1.0); \node[lab, note] at (1.33,0.18) {$\theta$};
\draw (1.6,0.58) arc (20:60:1.7); \node[lab, note] at (1.53,1.39) {$2\theta$};
\end{tikzpicture}
\end{center}
```

One Grover iteration in the plane of $|B\rangle,|G\rangle$: the reflection through $|B\rangle$ moves $|U\rangle$ from angle $\theta$ to $-\theta$, and the reflection through $|U\rangle$ moves it on to $3\theta$.

:::

Assume $0<t<N$. Define the good and bad states

$$
|G\rangle=\frac1{\sqrt t}\sum_{i:x_i=1}|i\rangle,\qquad|B\rangle=\frac1{\sqrt{N-t}}\sum_{i:x_i=0}|i\rangle,\qquad|U\rangle=\sin\theta\,|G\rangle+\cos\theta\,|B\rangle,\quad\theta=\arcsin\sqrt{t/N}.
$$

::: {#lem-grover-rotation .lemma name="The Grover iterate is a rotation"}

The plane spanned by $|B\rangle,|G\rangle$ is invariant under $\mathcal G$, and there $\mathcal G$ is the rotation by the angle $2\theta$ towards $|G\rangle$.

:::

::: {.proof}

1. $O_{x,\pm}$ fixes $|B\rangle$ and negates $|G\rangle$. In the basis $(|B\rangle,|G\rangle)$ its restriction is $\mathrm{diag}(1,-1)$, a reflection through $|B\rangle$.

2. $H^{\otimes n}R_0H^{\otimes n}=H^{\otimes n}(2|0^n\rangle\langle0^n|-I)H^{\otimes n}=2|U\rangle\langle U|-I$ is the reflection through $|U\rangle$. In the basis $(|B\rangle,|G\rangle)$, with $|U\rangle=(\cos\theta,\sin\theta)^T$, it is $\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$.

3. Their product is $\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}=\begin{pmatrix}\cos2\theta&-\sin2\theta\\\sin2\theta&\cos2\theta\end{pmatrix}$, a rotation by $2\theta$.

:::

::: {#thm-grover .theorem name="Grover's algorithm"}

After $k$ iterations the state is $\sin((2k+1)\theta)|G\rangle+\cos((2k+1)\theta)|B\rangle$, so a measurement returns a solution with probability $P_k=\sin^2((2k+1)\theta)$. Taking $k$ to be the integer nearest to $\tilde k=\frac\pi{4\theta}-\frac12$ gives failure probability $1-P_k\le t/N$, using $k\le\frac\pi4\sqrt{N/t}$ queries.

:::

::: {.proof}

1. The initial state is at angle $\theta$ from $|B\rangle$ (by the decomposition of $|U\rangle$ above), and each iterate adds $2\theta$ by @lem-grover-rotation; after $k$ steps the angle is $(2k+1)\theta$.

2. For $\tilde k=\frac\pi{4\theta}-\frac12$ the angle is $\frac\pi2$ and $P_{\tilde k}=1$. For $|k-\tilde k|\le\frac12$,
$$
1-P_k=\cos^2((2k+1)\theta)=\cos^2\big(\tfrac\pi2+2(k-\tilde k)\theta\big)=\sin^2(2(k-\tilde k)\theta)\le\sin^2\theta=\frac tN .
$$

3. Since $\theta\ge\sin\theta=\sqrt{t/N}$, we get $k\le\tilde k+\frac12=\frac\pi{4\theta}\le\frac\pi4\sqrt{N/t}$.

:::

For $t=N/4$ we have $\theta=\pi/6$ and $\tilde k=1$, so one iteration finds a solution with certainty. Algebraically the amplitudes $a_k$ of each solution and $b_k$ of each non-solution obey $a_{k+1}=\frac{N-2t}Na_k+\frac{2(N-t)}Nb_k$, $b_{k+1}=-\frac{2t}Na_k+\frac{N-2t}Nb_k$ (from $H^{\otimes n}R_0H^{\otimes n}=\frac2NJ-I$ with $J$ the all-ones matrix), with the closed form $a_k=\frac1{\sqrt t}\sin((2k+1)\theta)$ and $b_k=\frac1{\sqrt{N-t}}\cos((2k+1)\theta)$.

## Unknown number of solutions

The choice of $k$ needs $t$. If $t$ is unknown, one tries exponentially growing guesses.

::: {#lem-random-iterations .lemma name="Random number of iterations"}

If $M\ge1/\sin2\theta$ and $k$ is uniform in $\{0,\dots,M-1\}$, then $\mathbb E[P_k]\ge\frac14$.

:::

::: {.proof}

1. Summing the trigonometric series, $\frac1M\sum_{k=0}^{M-1}\sin^2((2k+1)\theta)=\frac12-\frac{\sin(4M\theta)}{4M\sin2\theta}$.

2. For $M\ge1/\sin2\theta$ the subtracted term is at most $\frac14$ in absolute value.

:::

So start with $M=1$, run Grover with a uniformly random $k<M$, test the output with one query, and multiply $M$ by a constant $\lambda\in(1,\frac43)$ after each failure (up to $M\approx\sqrt N$). This finds a solution after an expected $O(\sqrt{N/t})$ queries, and if after $O(\sqrt N)$ queries nothing was found the algorithm outputs "no solution" (Boyer, Brassard, Høyer and Tapp; the expected-cost analysis is not repeated here). With a final check of the output, the error can be made as small as desired by $O(\log(1/\varepsilon))$ repetitions.

Classically $\Theta(N)$ queries are needed, and a lower bound of $\Omega(\sqrt N)$ for the quantum case, showing Grover's algorithm optimal, is proved in a later chapter of the source.
