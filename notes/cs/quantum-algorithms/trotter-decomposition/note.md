---
title: "Lie–Suzuki–Trotter Decomposition"
sources: [dewolfqc-9]
requires: [cs/quantum-algorithms/hamiltonian-simulation]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 9 (Method 1), in our own wording. The source leaves the error bound E=O(‖A‖‖B‖) to a hint; the Duhamel proof below is ours. -->

If $H=\sum_jH_j$ with few small local terms, each $e^{iH_jt}$ is a few-qubit gate. The exponential of a sum is not the product of exponentials unless the terms commute, but it is close to it when the terms are small, and cutting the evolution into many short steps makes them small.

::: {#lem-trotter-error .lemma name="One Trotter step"}

If $X,Y$ are anti-Hermitian, then $\lVert e^{X+Y}-e^Xe^Y\rVert\le\lVert X\rVert\lVert Y\rVert$.

:::

::: {.proof}

1. Put $G(s)=e^{sX}e^{sY}$. Since $e^{sX}Y=Ye^{sX}+[e^{sX},Y]$, we get $G'(s)=(X+Y)G(s)+[e^{sX},Y]e^{sY}$, and $G(0)=I$.

2. Duhamel's formula (variation of constants) gives
$$
G(1)=e^{X+Y}+\int_0^1e^{(1-s)(X+Y)}\,[e^{sX},Y]\,e^{sY}\,ds .
$$

3. The factors $e^{(1-s)(X+Y)}$ and $e^{sY}$ are unitary, so $\lVert e^Xe^Y-e^{X+Y}\rVert\le\int_0^1\lVert[e^{sX},Y]\rVert ds$.

4. Write $[e^{sX},Y]=[e^{sX}-I,Y]$, so $\lVert[e^{sX},Y]\rVert\le2\lVert Y\rVert\lVert e^{sX}-I\rVert\le2\lVert Y\rVert s\lVert X\rVert$, using $\lVert e^{sX}-I\rVert\le\int_0^s\lVert Xe^{uX}\rVert du\le s\lVert X\rVert$. Integrating, $\int_0^12s\,ds=1$. $\square$

:::

::: {#thm-trotter .theorem name="First-order Lie–Suzuki–Trotter simulation"}

Let $H=\sum_{j=1}^mH_j$ be Hermitian with $\lVert H_j\rVert\le1$. For $r\ge1$ let $\widetilde U=\bigl(e^{iH_1t/r}\cdots e^{iH_mt/r}\bigr)^r$. Then $\lVert e^{iHt}-\widetilde U\rVert\le m^2t^2/(2r)$. In particular $r=\lceil m^2t^2/(2\varepsilon)\rceil$ gives error at most $\varepsilon$ with $mr=O(m^3t^2/\varepsilon)$ gates of the form $e^{iH_jt/r}$.

:::

::: {.proof}

1. Let $\delta=t/r$ and $X_j=i\delta H_j$, so $\lVert X_j\rVert\le\delta$. Applying @lem-trotter-error to $X_1$ and $X_2+\dots+X_m$, then (with the unitary $e^{X_1}$ in front) inductively to the rest, gives
$$
\Bigl\lVert e^{\sum_jX_j}-e^{X_1}\cdots e^{X_m}\Bigr\rVert\le\sum_{j<m}\lVert X_j\rVert\Bigl\lVert\sum_{k>j}X_k\Bigr\rVert\le\delta^2\sum_{j=1}^{m-1}(m-j)=\delta^2\frac{m(m-1)}2 .
$$

2. Since $e^{iHt}=(e^{iH\delta})^r$ and $\widetilde U=(e^{iH_1\delta}\cdots e^{iH_m\delta})^r$, the errors of the $r$ equal factors add up (unitaries): $\lVert e^{iHt}-\widetilde U\rVert\le r\,\delta^2\frac{m(m-1)}2\le\frac{m^2t^2}{2r}$. $\square$

:::

::: {#fig-trotter-decomposition-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i/\j in {0/1,1/2,2/3} { \node[box] (a\i) at (\i*3.2,0) {$e^{iH_{1}t/r}$}; \node[box] (b\i) at (\i*3.2+1.5,0) {$e^{iH_{2}t/r}$}; }
\node[lab] at (9.6,0) {$\cdots$};
\draw[decorate, decoration={brace, amplitude=5pt, mirror}] (-0.6,-0.6) -- (10.5,-0.6) node[lab, midway, below=6pt] {$r$ rounds, each a product of the $m$ short evolutions};
\end{tikzpicture}
\end{center}
```

The first-order Trotter circuit for $m=2$: the evolution is cut into $r$ short pieces, and each piece applies the terms one after the other.

:::

For $2$-local terms each $e^{iH_j\delta}$ is a $2$-qubit gate. This is Lloyd's first-order method; its gate count is quadratic in $t$ and polynomial in $1/\varepsilon$, with no auxiliary qubits. Symmetric (higher-order) decompositions such as $e^{i\eta(A+B)}=e^{i\eta A/2}e^{i\eta B}e^{i\eta A/2}+O(\eta^3)$ reduce the cost to $O(t^{3/2}/\sqrt\varepsilon)$ for two terms (@prob-dewolfqc-9-q4) and, with higher orders, to nearly linear in $t$.

::: {#exm-trotter-noncommuting .example name="Non-commuting terms"}

For $X,Z$ the Pauli matrices, $e^{i\frac\pi2Z}=iZ$ and $e^{i\frac\pi2X}=iX$, so $e^{i\frac\pi2X}e^{i\frac\pi2Z}=-XZ=-\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. But $e^{i\frac\pi2(X+Z)}=\cos\frac{\pi}{\sqrt2}\,I+i\sin\frac{\pi}{\sqrt2}\,\frac{X+Z}{\sqrt2}$ is a different matrix, so $e^{A+B}\ne e^Ae^B$ in general.

:::
