---
title: "Linear Combination of Unitaries"
sources: [dewolfqc-9]
requires: [cs/quantum-algorithms/hamiltonian-simulation, cs/quantum-algorithms/amplitude-amplification]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 9 (Method 2), in our own wording. Oblivious amplitude amplification is an exercise in the source; its proof here is ours, and the fact that |Ψ⊥⟩ avoids 0^a is cited (Berry et al.). -->

Trotter methods pay polynomially in $1/\varepsilon$ and quadratically in $t$. Writing a matrix as a sum of unitaries and using the Taylor series of $e^{iHt}$ gives cost linear in $t$ and only logarithmic in $1/\varepsilon$.

::: {#def-lcu .definition name="Linear combination of unitaries"}

Let $M=\sum_{j=0}^{m-1}\alpha_jV_j$ with $\alpha_j\ge0$ (phases absorbed in $V_j$), $V_j$ unitary, and $\lVert\alpha\rVert_1=\sum_j\alpha_j$. Let $W$ be a unitary on $\lceil\log m\rceil$ qubits with $W|0\rangle=\frac1{\sqrt{\lVert\alpha\rVert_1}}\sum_j\sqrt{\alpha_j}\,|j\rangle$, and let $V=\sum_j|j\rangle\langle j|\otimes V_j$ be the controlled ("select") unitary. The *LCU algorithm* maps $|0\rangle|\psi\rangle$ by $W$ on the first register, then $V$, then $W^{-1}$ on the first register.

:::

::: {#fig-linear-combination-of-unitaries-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw (0,0.8) -- (7,0.8); \draw (0,-0.4) -- (7,-0.4);
\node[lab, anchor=east] at (0,0.8) {$|0\rangle$}; \node[lab, anchor=east] at (0,-0.4) {$|\psi\rangle$};
\node[box] at (1.2,0.8) {$W$};
\node[box] at (3.5,-0.4) {select $V$};
\node[box] at (5.8,0.8) {$W^{-1}$};
\node[lab, note] at (7.8,0.8) {$\Rightarrow|0\rangle M|\psi\rangle/\lVert\alpha\rVert_1$};
\end{tikzpicture}
\end{center}
```

The LCU circuit: prepare the weights with $W$, select $V_j$ by the first register, and undo $W$; the part with first register $|0\rangle$ carries $M|\psi\rangle$.

:::

Every $M$ is such a combination, since the $4^n$ Pauli matrices form a basis of the $2^n\times2^n$ matrices. The cost of $V$ is roughly the sum of the costs of the $V_j$.

::: {#prp-lcu-state .proposition name="State after LCU"}

The LCU algorithm produces

$$
\frac1{\lVert\alpha\rVert_1}\,|0\rangle M|\psi\rangle+\sqrt{1-\frac{\lVert M|\psi\rangle\rVert^2}{\lVert\alpha\rVert_1^2}}\,|\phi\rangle,
$$

where $|\phi\rangle$ is normalised and has no support on basis states whose first register is $|0\rangle$.

:::

::: {.proof}

1. After $W$ the state is $\sum_j\sqrt{\alpha_j/\lVert\alpha\rVert_1}\,|j\rangle|\psi\rangle$, and after $V$ it is $\sum_j\sqrt{\alpha_j/\lVert\alpha\rVert_1}\,|j\rangle V_j|\psi\rangle$.

2. The component with first register $|0\rangle$ after $W^{-1}$ is obtained by applying $\langle0|W^{-1}=(W|0\rangle)^\dagger$ to the first register: it multiplies $|j\rangle$ by $\sqrt{\alpha_j/\lVert\alpha\rVert_1}$ and so gives $\sum_j\frac{\alpha_j}{\lVert\alpha\rVert_1}V_j|\psi\rangle=\frac1{\lVert\alpha\rVert_1}M|\psi\rangle$.

3. The rest of the state is orthogonal to $|0\rangle$ in the first register; its norm is fixed by normalisation. $\square$

:::

Measuring the first register gives $0$ with probability $p=\lVert M|\psi\rangle\rVert^2/\lVert\alpha\rVert_1^2$ and then the second register holds the normalised $M|\psi\rangle$; amplitude amplification would need $O(1/\sqrt p)$ rounds, but it requires a unitary preparing $|\psi\rangle$, and in simulation only one copy of $|\psi\rangle$ is available. The oblivious variant works from a single copy when $M$ is (proportional to) a unitary.

::: {#thm-oblivious-amplitude-amplification .theorem name="Oblivious amplitude amplification"}

Let $M$ be an $n$-qubit unitary and $U$ an $(a+n)$-qubit unitary with $U|0^a\rangle|\psi\rangle=\sin\theta\,|0^a\rangle M|\psi\rangle+\cos\theta\,|\Phi^\perp\rangle$ for all $|\psi\rangle$, where $\theta$ does not depend on $|\psi\rangle$ and $|\Phi^\perp\rangle$ has no support on $0^a$ in the first register. With $R=(I-2|0^a\rangle\langle0^a|)\otimes I$,

$$
(-URU^{-1}R)^k\,U|0^a\rangle|\psi\rangle=\sin((2k+1)\theta)\,|0^a\rangle M|\psi\rangle+\cos((2k+1)\theta)\,|\Phi^\perp\rangle,
$$

so $k\approx\pi/(4\theta)=O(1/\theta)$ rounds give $|0^a\rangle M|\psi\rangle$ with probability close to $1$.

:::

::: {.proof}

1. Write $|\Psi\rangle=|0^a\rangle|\psi\rangle$, $|\Phi\rangle=|0^a\rangle M|\psi\rangle$ and let $\mathcal S=\mathrm{span}\{|\Phi\rangle,|\Phi^\perp\rangle\}$. $R$ negates $|\Phi\rangle$ and fixes $|\Phi^\perp\rangle$, so on $\mathcal S$ it is the reflection through $|\Phi^\perp\rangle$.

2. Let $|\Psi^\perp\rangle=U^{-1}(\cos\theta|\Phi\rangle-\sin\theta|\Phi^\perp\rangle)$. Then $U|\Psi\rangle$ and $U|\Psi^\perp\rangle$ are orthogonal, and they span $\mathcal S$. It is known (cited) that $|\Psi^\perp\rangle$ has no support on $0^a$.

3. $-URU^{-1}$ maps $U|\Psi\rangle\mapsto-UR|\Psi\rangle=U|\Psi\rangle$ (as $R|\Psi\rangle=-|\Psi\rangle$) and $U|\Psi^\perp\rangle\mapsto-UR|\Psi^\perp\rangle=-U|\Psi^\perp\rangle$. So on $\mathcal S$ it is the reflection through $U|\Psi\rangle$.

4. The product of the reflection through $|\Phi^\perp\rangle$ and then through $U|\Psi\rangle$, which makes angle $\theta$ with $|\Phi^\perp\rangle$ (as for Grover, @lem-grover-rotation), rotates by $2\theta$ towards $|\Phi\rangle$. Induction on $k$ gives the formula. $\square$

:::

::: {#thm-lcu-hamiltonian-simulation .theorem name="Hamiltonian simulation by LCU"}

Let $H=\sum_{j=1}^m\alpha_jV_j$ with $V_j$ unitary, $\alpha_j\ge0$ and $\lVert H\rVert\le1$. Then $e^{iHt}$ can be $\varepsilon$-approximated using $O\bigl(t\lVert\alpha\rVert_1\log(t\lVert\alpha\rVert_1/\varepsilon)\bigr)$ applications of the controlled unitary $V$ and its inverse, plus few other gates. For a $2$-local Hamiltonian with $m$ terms, $\lVert\alpha\rVert_1=O(m)$ (each term is a sum of at most $16$ Paulis), so the cost is $O(mt\log(mt/\varepsilon))$.

:::

::: {.proof}

1. Truncated Taylor series. Since $\lVert H\rVert\le1$ and $t^k/k!\le(et/k)^k\le2^{-k}$ for $k\ge2et$, the tail from $K=\lceil\max(2et,\log_2(2/\varepsilon))\rceil$ on has norm at most $\sum_{k\ge K}2^{-k}\le\varepsilon$, so $K=O(t+\log(1/\varepsilon))$ terms suffice.

2. Expand $\sum_{k<K}\frac{(it)^k}{k!}\bigl(\sum_j\alpha_jV_j\bigr)^k=\sum_k\sum_{j_1..j_k}\beta_{j_1\dots j_k}\,i^kV_{j_1}\cdots V_{j_k}$ with $\beta_{j_1\dots j_k}=\frac{t^k}{k!}\alpha_{j_1}\cdots\alpha_{j_k}$. This is an LCU with $\lVert\beta\rVert_1\le\sum_k\frac{(t\lVert\alpha\rVert_1)^k}{k!}\le e^{t\lVert\alpha\rVert_1}$, whose select unitary uses $K$ copies of the basic controlled $V$.

3. For large $t$ this is exponentially expensive. So split $t$ into $b=t\lVert\alpha\rVert_1$ pieces of length $\tau=1/\lVert\alpha\rVert_1$, simulate each with error $\varepsilon/b$ and concatenate. For one piece $\lVert\beta\rVert_1\le e$, $M\approx e^{iH\tau}$ is close to unitary, so $O(1)$ rounds of oblivious amplitude amplification (@thm-oblivious-amplitude-amplification) boost the factor $1/\lVert\beta\rVert_1$ to about $1$, each round with $K=O(\log(b/\varepsilon))$ uses of $V$.

4. Multiplying by $b$ pieces gives $O(b\log(b/\varepsilon))$ uses of $V$ and $V^{-1}$. $\square$

:::
