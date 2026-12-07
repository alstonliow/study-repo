---
title: "The HHL Algorithm for Linear Systems"
sources: [dewolfqc-10]
requires: [cs/quantum-algorithms/phase-estimation, cs/quantum-algorithms/block-encodings, math/linear-algebra/matrix-methods/matrix-norms]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 10, in our own wording. The Chebyshev truncation of the inverse polynomial (Childs et al.) and variable-time amplitude amplification are cited, not proved. -->

Harrow, Hassidim and Lloyd solve a large well-conditioned linear system $Ax=b$ in the weak sense of producing the *state* whose amplitudes are the solution, in time polylogarithmic in the dimension. The idea is to invert $A$ on its eigenvectors, using phase estimation to read the eigenvalues and an amplitude boost to undo the loss in norm.

::: {#def-qlsp .definition name="Quantum linear-system problem"}

Let $A$ be an invertible $N\times N$ matrix, $N=2^n$, and $b\ne0$. The *linear-system problem* asks for $x$ with $Ax=b$; then $x=A^{-1}b$. The *quantum linear-system problem* (QLSP) asks for an $n$-qubit state $|\tilde x\rangle$ and a phase $\theta$ with $\lVert|x\rangle-e^{i\theta}|\tilde x\rangle\rVert\le\varepsilon$, where $|x\rangle=\frac1{\lVert x\rVert}\sum_ix_i|i\rangle$ has the solution as its amplitudes. If $A$ is not invertible, replace $A^{-1}$ by the Moore–Penrose pseudoinverse.

:::

The output is not the vector $x$, so the problem is useful only when partial information about $x$ is wanted. We assume:

1. $|b\rangle=\frac1{\lVert b\rVert}\sum_ib_i|i\rangle$ can be prepared by a circuit of $B$ two-qubit gates, and $\lVert b\rVert=1$.
2. $A$ is Hermitian, $s$-sparse, with sparse access (@def-sparse-access). Hermiticity is no loss of generality: for general $A$ solve the Hermitian system $\begin{pmatrix}0&A\\A^\dagger&0\end{pmatrix}\binom uv=\binom b0$, whose solution is $u=0$, $v=A^{-1}b$ and whose matrix has the same singular values as $A$ (@prob-dewolfqc-10-q1).
3. $A$ is well-conditioned: its singular values lie in $[1/\kappa,1]$, so its eigenvalues lie in $[-1,-1/\kappa]\cup[1/\kappa,1]$. The ratio $\kappa$ of largest to smallest singular value is the *condition number*, and the algorithm knows an upper bound.

::: {#thm-basic-hhl .theorem name="Basic HHL algorithm"}

Under these assumptions the QLSP can be solved with roughly $\kappa^2s/\varepsilon$ queries to $A$ and roughly $\kappa(s\kappa n/\varepsilon+B)$ other two-qubit gates.

:::

::: {.proof}

1. Let $A=\sum_j\lambda_j|a_j\rangle\langle a_j|$ and $|b\rangle=\sum_j\beta_j|a_j\rangle$. Then $A^{-1}|b\rangle=\sum_j\beta_j\lambda_j^{-1}|a_j\rangle$, but $A^{-1}$ is not unitary.

2. $e^{iA}=\sum_je^{i\lambda_j}|a_j\rangle\langle a_j|$ is unitary with the same eigenvectors, and can be implemented, with powers, by Hamiltonian simulation (@thm-block-encoding-hamiltonian-simulation). Phase estimation (@thm-phase-estimation) on it maps $|a_j\rangle|0\rangle\mapsto|a_j\rangle|\tilde\lambda_j\rangle$ with $|\tilde\lambda_j-\lambda_j|\le\varepsilon/\kappa$. (For this sketch, eigenvalues in $[0,1)$ and exact estimates.)

3. Conditioned on $\tilde\lambda_j$, rotate an ancilla qubit to $\frac1{\kappa\lambda_j}|0\rangle+\sqrt{1-(\kappa\lambda_j)^{-2}}\,|1\rangle$, valid since $|\kappa\lambda_j|\ge1$. Undo the phase estimation. Applied to $|b\rangle|0\rangle$ this gives
$$
\sum_j\beta_j|a_j\rangle\Bigl(\tfrac1{\kappa\lambda_j}|0\rangle+\sqrt{1-(\kappa\lambda_j)^{-2}}|1\rangle\Bigr)=\frac1\kappa\underbrace{\sum_j\frac{\beta_j}{\lambda_j}|a_j\rangle}_{\propto|x\rangle}|0\rangle+|\phi\rangle|1\rangle .
$$

4. Since $|\lambda_j|\le1$, $\sum_j|\beta_j/\lambda_j|^2\ge\sum_j|\beta_j|^2=1$, so the amplitude of the part ending in $|0\rangle$ is at least $1/\kappa$. $O(\kappa)$ rounds of amplitude amplification (possible because $|b\rangle$ has a preparation unitary) bring it to essentially $1$.

5. Each round runs phase estimation to precision $\varepsilon/\kappa$, which needs Hamiltonian simulation for time $O(\kappa/\varepsilon)$, that is $O(\kappa s/\varepsilon+\log(\kappa/\varepsilon))$ queries (@prob-dewolfqc-10-q2). Times $O(\kappa)$ rounds this gives the bound. $\square$

:::

::: {#fig-hhl-algorithm-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (b) at (0,0) {$|b\rangle|0\rangle$};
\node[box] (pe) at (2.6,0) {phase est.};
\node[box] (rot) at (5.2,0) {rotate\\ancilla};
\node[box] (inv) at (7.8,0) {undo PE};
\node[box] (aa) at (10.4,0) {amplify};
\draw[->] (b) -- (pe); \draw[->] (pe) -- (rot); \draw[->] (rot) -- (inv); \draw[->] (inv) -- (aa);
\node[lab, note] at (5.2,-1.1) {$|a_j\rangle\mapsto|a_j\rangle\bigl(\tfrac1{\kappa\lambda_j}|0\rangle+\cdots|1\rangle\bigr)$};
\node[lab, note] at (10.4,-1.1) {$\to|x\rangle$};
\end{tikzpicture}
\end{center}
```

The basic HHL algorithm: eigenvalues are read by phase estimation, an ancilla qubit is rotated by $1/(\kappa\lambda_j)$, phase estimation is undone, and amplitude amplification boosts the $|0\rangle$ branch.

:::

To remove the polynomial dependence on $1/\varepsilon$, replace phase estimation by a polynomial transformation (@thm-singular-value-transformation) with a polynomial that approximates $1/x$.

::: {#lem-inverse-polynomial .lemma name="A polynomial approximating $1/x$"}

For $b\ge\kappa^2\ln(2\kappa/\varepsilon)$ the polynomial $q_b(x)=\frac{1-(1-x^2)^b}{x}$ has degree $2b-1$ and satisfies $|q_b(x)-1/x|\le\varepsilon/2$ for all $x\in E_\kappa=[-1,-1/\kappa]\cup[1/\kappa,1]$. Truncating its expansion in Chebyshev polynomials after degree $d=O(\kappa\log(\kappa/\varepsilon))$ costs a further $\varepsilon/2$ (cited), giving a polynomial $p$ of degree $d$ that $\varepsilon$-approximates $1/x$ on $E_\kappa$ and satisfies $|p|\le O(\kappa)$ there.

:::

::: {.proof}

1. The numerator $1-(1-x^2)^b$ has degree $2b$ and no constant term, so dividing by $x$ leaves a polynomial of degree $2b-1$.

2. For $x\in E_\kappa$, $|q_b(x)-1/x|=\frac{(1-x^2)^b}{|x|}\le\kappa\bigl(1-\kappa^{-2}\bigr)^b\le\kappa e^{-b/\kappa^2}\le\varepsilon/2$ when $b\ge\kappa^2\ln(2\kappa/\varepsilon)$. $\square$

:::

::: {#thm-improved-hhl .theorem name="HHL with polynomial transformation"}

Given a unitary preparing $|b\rangle$, the QLSP can be solved with $O(\kappa^2s\log(\kappa/\varepsilon))$ queries to $A$ and $O\bigl(\kappa s(\kappa n\log(\kappa/\varepsilon)+B)\bigr)$ other two-qubit gates.

:::

::: {.proof}

1. Let $P=p/(4(1+\varepsilon)\kappa)$ with $p$ from @lem-inverse-polynomial. It has degree $d=O(\kappa\log(\kappa/\varepsilon))$ and range inside $[-1/4,1/4]$ (a further trick, skipped, controls $x\approx0$).

2. A block-encoding of $A$ itself costs a factor $O(s)$ more than that of $A/s$ (@prp-sparse-block-encoding). By @thm-singular-value-transformation we get a block-encoding of $P(A)\approx\frac1{4\kappa}A^{-1}$ using $O(d)$ uses of the block-encoding of $A$, hence $O(d\,s)$ queries.

3. Applied to $|b\rangle|0\rangle$ it gives $\frac1{4\kappa}|0\rangle A^{-1}|b\rangle$ plus garbage. $O(\kappa)$ rounds of ordinary amplitude amplification remove the factor $1/(4\kappa)$. Oblivious amplitude amplification does not apply because $A^{-1}$ is far from unitary, so a preparation unitary for $|b\rangle$ is needed.

4. The total is $O(\kappa\cdot d\cdot s)=O(\kappa^2s\log(\kappa/\varepsilon))$ queries. $\square$

:::

Compared with @thm-basic-hhl the dependence on $1/\varepsilon$ is logarithmic. The dependence on $\kappa$ can be made linear by variable-time amplitude amplification (cited). If $s,\kappa,B\le\mathrm{polylog}(N)$ and $\varepsilon\ge2^{-\mathrm{polylog}(N)}$, an $N$-dimensional system is solved, in the quantum sense, with $\mathrm{polylog}(N)$ queries and gates, exponentially faster than classical solvers. Applications include approximately solving differential equations.
