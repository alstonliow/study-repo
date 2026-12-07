---
title: "The Polynomial Method"
sources: [dewolfqc-11]
requires: [cs/quantum-query-complexity/quantum-query-complexity, cs/quantum-algorithms/grover]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 11 (The polynomial method), in our own wording. The Ehlich–Zeller and Rivlin–Cheney theorem is cited, not proved. -->

After $T$ queries the amplitudes are polynomials of degree at most $T$ in the input bits. A function that has no low-degree approximating polynomial therefore needs many queries, whatever the unitaries between queries are.

::: {#def-multilinear-polynomial .definition name="Multilinear polynomial, degree, approximate degree"}

A multilinear polynomial is $p(x)=\sum_{S\subseteq\{0,\dots,N-1\}}a_S\prod_{i\in S}x_i$ with $a_S\in\mathbb C$, of degree $\max\{|S|:a_S\ne0\}$. Every $f:\{0,1\}^N\to\mathbb C$ has a unique such representation, whose degree is $\deg(f)$ (@prob-dewolfqc-11-q1). For example $\mathrm{AND}_2=x_0x_1$ and $\mathrm{PARITY}_2=x_0+x_1-2x_0x_1$ have degree $2$. A real polynomial $p$ *approximates* $f$ with error $\varepsilon$ if $|p(x)-f(x)|\le\varepsilon$ for all $x\in\{0,1\}^N$; the least degree of such a $p$ is the *approximate degree* $\widetilde{\deg}_\varepsilon(f)$. For instance $\frac13(x_0+x_1)$ approximates $\mathrm{AND}_2$ with error $1/3$ and degree $1$.

:::

::: {#lem-amplitudes-polynomials .lemma name="Amplitudes are polynomials"}

The final state $\sum_z\alpha_z(x)|z\rangle$ of a $T$-query algorithm has amplitudes $\alpha_z$ that are multilinear polynomials in $x$ of degree at most $T$.

:::

::: {.proof}

1. For $T=0$ the state $U_0|0\dots0\rangle$ does not depend on $x$, so the amplitudes are constants.

2. Suppose the claim holds after $T$ queries, with basis states $|i,b,w\rangle$ (query registers and workspace). The query $O_x$ swaps $|i,0,w\rangle$ and $|i,1,w\rangle$ when $x_i=1$ and does nothing otherwise, so the new amplitudes are
$$
(1-x_i)\alpha_{i,0,w}+x_i\alpha_{i,1,w},\qquad x_i\alpha_{i,0,w}+(1-x_i)\alpha_{i,1,w},
$$
polynomials of degree at most one more than before.

3. $U_{T+1}$ is a fixed linear map, so each new amplitude is a linear combination of old amplitudes and the degree does not grow.

4. Since $x_i^k=x_i$ for $x_i\in\{0,1\}$, higher powers are reduced and the polynomials become multilinear without raising the degree. $\square$

:::

::: {#thm-polynomial-method .theorem name="Polynomial method"}

If a $T$-query quantum algorithm computes $f$ with error at most $1/3$, then there is a real polynomial of degree at most $2T$ that approximates $f$ with error $1/3$. Hence $T\ge\widetilde{\deg}_{1/3}(f)/2$.

:::

::: {.proof}

1. If the output is the first qubit, $\Pr[\text{output }1]=\sum_{z\in\{1\}\times\{0,1\}^{m-1}}|\alpha_z(x)|^2=:p(x)$.

2. $|\alpha_z|^2=(\mathrm{Re}\,\alpha_z)^2+(\mathrm{Im}\,\alpha_z)^2$ is a real polynomial of degree at most $2T$ by @lem-amplitudes-polynomials.

3. If $f(x)=0$ then $p(x)\in[0,1/3]$; if $f(x)=1$ then $p(x)\in[2/3,1]$. So $p$ approximates $f$ with error $1/3$. $\square$

:::

The method applies even if the intermediate maps are arbitrary linear maps, not only unitary; this is its strength and its weakness.

::: {#lem-symmetrization .lemma name="Symmetrization"}

If $f$ is symmetric (it depends only on the Hamming weight $|x|$) and $p$ approximates $f$ with error $\varepsilon$, there is a univariate polynomial $r$ of degree at most $\deg(p)$ with $|r(k)-f_k|\le\varepsilon$ for all integers $k\in\{0,\dots,N\}$, where $f_k$ is the value of $f$ at weight $k$.

:::

::: {.proof}

1. Average over all permutations of the input bits: $q(x)=\frac1{N!}\sum_{\pi\in S_N}p(\pi(x))$. Each term is within $\varepsilon$ of $f(x)$ since $f(\pi(x))=f(x)$, so $q$ approximates $f$ too, with $\deg q\le\deg p$.

2. In $q$ all monomials of degree $i$ have the same coefficient $a_i$, so $q(x)=\sum_{i=0}^{d}a_i\binom{|x|}{i}$, because on weight $k$ exactly $\binom ki$ degree-$i$ monomials equal $1$.

3. $r(k)=\sum_ia_i\binom ki$ is a univariate polynomial of degree at most $d$ in $k$, and $q(x)=r(|x|)$. $\square$

:::

::: {#thm-or-lower-bound .theorem name="Lower bounds for OR"}

Bounded-error quantum algorithms for the $N$-bit $\mathrm{OR}$ need $\Omega(\sqrt N)$ queries, so Grover's algorithm is optimal. Exact algorithms need at least $N/2$ queries.

:::

::: {.proof}

1. By @thm-polynomial-method and @lem-symmetrization, a $T$-query bounded-error algorithm gives $r$ of degree $\le2T$ with $r(0)\in[0,1/3]$ and $r(k)\in[2/3,1]$ for $k=1,\dots,N$. Then $r$ jumps by at least $1/3$ between $0$ and $1$ but stays within $[0,1]$ on $\{1,\dots,N\}$.

2. A classical theorem of approximation theory (Ehlich–Zeller, Rivlin–Cheney, cited) says that such a polynomial has degree $\Omega(\sqrt N)$. Hence $T=\Omega(\sqrt N)$.

3. For an exact algorithm $r(0)=0$ and $r(k)=1$ for $k=1,\dots,N$. Then $r-1$ is a non-constant polynomial with $N$ roots, so $\deg r\ge N$ and $T\ge N/2$ (improved to $N$ in @prob-dewolfqc-11-q5). $\square$

:::

::: {#fig-polynomial-method-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->, faint] (-0.3,0) -- (7.2,0) node[lab, anchor=west] {$k$}; \draw[->, faint] (0,-0.2) -- (0,3) node[lab, anchor=south] {$r(k)$};
\draw[gridline] (-0.1,2.2) -- (7,2.2); \draw[gridline] (-0.1,0.8) -- (7,0.8);
\node[lab, anchor=east] at (-0.15,2.2) {$1$}; \node[lab, anchor=east] at (-0.15,0.8) {$\frac13$};
\node[hl dot] at (0,0.4) {}; \foreach \x in {1,2,3,4,5,6} { \node[dot] at (\x,2.45) {}; }
\draw[bold] plot[smooth] coordinates {(0,0.4) (0.5,1.5) (1,2.45) (3,2.6) (4,2.3) (5.5,2.55) (6.5,2.45)};
\node[lab, note, anchor=north] at (3.5,-0.3) {$r(0)\le\frac13$, $r(1..N)\ge\frac23$: a jump needs degree $\Omega(\sqrt N)$};
\end{tikzpicture}
\end{center}
```

A polynomial for OR must jump between $0$ and $1$ yet stay near $1$ on all of $1,\dots,N$; approximation theory forces degree $\Omega(\sqrt N)$.

:::

So Grover search cannot be made exact without losing the speed-up. Two more consequences of the method: for every symmetric $f$ defined on all inputs the quantum speed-up is at most quadratic, and for every $f$ defined on all $2^N$ inputs (no promise) it is at most of sixth power (@prob-dewolfqc-11-q11). The latter fails for promise problems such as Deutsch–Jozsa and Simon. A tight bound $\Omega(N^{2/3})$ for finding collisions also follows from the method but with a much harder proof (Aaronson–Shi, cited), matching @thm-quantum-collision-finding.
