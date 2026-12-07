---
title: "The Deutsch–Jozsa Algorithm"
sources: [dewolfqc-2]
requires: [cs/quantum-foundations/quantum-oracles]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 2 (The early algorithms: Deutsch-Jozsa), in our own wording. The one-query version is due to Cleve, Ekert, Macchiavello and Mosca; the original used two queries. -->

Deutsch and Jozsa gave the first problem where a quantum algorithm with one query is exponentially better than every deterministic classical algorithm. Superposition puts all addresses in one query, and a second Hadamard layer turns the global property "constant or balanced" into a single measurable amplitude.

::: {#def-deutsch-jozsa-problem .definition name="Deutsch–Jozsa problem"}

Given $x\in\{0,1\}^N$ with $N=2^n$, promised to be either *constant* ($x_i$ the same for all $i$) or *balanced* ($N/2$ of the $x_i$ are $0$ and $N/2$ are $1$), decide which.

:::

::: {#thm-deutsch-jozsa .theorem name="Deutsch–Jozsa algorithm"}

The circuit $H^{\otimes n}\,O_{x,\pm}\,H^{\otimes n}$ applied to $|0^n\rangle$, followed by a measurement in the computational basis, outputs $0^n$ with certainty if $x$ is constant and a string $\neq0^n$ with certainty if $x$ is balanced. It uses one query and $O(n)$ other gates.

:::

::: {#fig-deutsch-jozsa-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0,0)}]
\draw (0.5,-0.0) -- (5.85,-0.0);
\node[lab, anchor=east] at (0.45,-0.0) {$|0\rangle$};
\draw (0.5,-0.95) -- (5.85,-0.95);
\node[lab, anchor=east] at (0.45,-0.95) {$|0\rangle$};
\draw (0.5,-1.9) -- (5.85,-1.9);
\node[lab, anchor=east] at (0.45,-1.9) {$|0\rangle$};
\node[box] at (0.9,-0.0) {$H$};
\node[box] at (0.9,-0.95) {$H$};
\node[box] at (0.9,-1.9) {$H$};
\path[draw=ink, fill=primarySoft] (1.75,0.38) rectangle (2.75,-2.28);
\node at (2.25,-0.95) {$O_{x,\pm}$};
\node[box] at (3.6,-0.0) {$H$};
\node[box] at (3.6,-0.95) {$H$};
\node[box] at (3.6,-1.9) {$H$};
\node[box] at (4.95,-0.0) {\footnotesize meas.};
\node[box] at (4.95,-0.95) {\footnotesize meas.};
\node[box] at (4.95,-1.9) {\footnotesize meas.};

\end{scope}
\end{tikzpicture}
\end{center}
```

The Deutsch–Jozsa algorithm for $n=3$.

:::

::: {.proof}

1. After the first Hadamard layer the state is $\frac1{\sqrt{2^n}}\sum_{i\in\{0,1\}^n}|i\rangle$ by @thm-hadamard-transform.

2. The phase query (@prp-phase-kickback; the target qubit $|-\rangle$ is not shown) gives $\frac1{\sqrt{2^n}}\sum_i(-1)^{x_i}|i\rangle$.

3. The second Hadamard layer gives
$$
\frac1{2^n}\sum_{j\in\{0,1\}^n}\Big(\sum_{i\in\{0,1\}^n}(-1)^{x_i+i\cdot j}\Big)|j\rangle .
$$

4. Since $i\cdot0^n=0$, the amplitude of $|0^n\rangle$ is
$$
\frac1{2^n}\sum_i(-1)^{x_i}=\begin{cases}1&\text{if }x_i=0\text{ for all }i,\\-1&\text{if }x_i=1\text{ for all }i,\\0&\text{if }x\text{ is balanced,}\end{cases}
$$
because a balanced $x$ has as many $+1$ as $-1$ terms.

5. So the final state is $\pm|0^n\rangle$ (outcome $0^n$ with probability $1$) for constant $x$, and has amplitude $0$ on $|0^n\rangle$ (outcome $\ne0^n$ with probability $1$) for balanced $x$.

:::

If $O_x$ is used instead of $O_{x,\pm}$, one more wire is needed at the bottom, initialised to $|1\rangle$ and then Hadamard-transformed to $|-\rangle$.

## Classical comparison

::: {#prp-dj-classical .proposition name="Classical cost"}

Every deterministic classical algorithm for the Deutsch–Jozsa problem needs $N/2+1$ queries. A randomized algorithm with error probability at most $1/3$ needs only $O(1)$ queries.

:::

::: {.proof}

1. Deterministic: after $N/2$ queries that all returned the same bit, $x$ can still be constant or balanced (the unqueried half could be all equal or all different), so a further query is needed.

2. Randomized: query $k$ uniformly random positions and output "constant" iff all answers agree. A constant input is always answered correctly. A balanced input is misclassified only if all $k$ answers agree, which has probability at most $2^{-(k-1)}$. Taking $k=3$ gives error at most $1/4<1/3$.

:::

Hence the separation holds only against deterministic algorithms, or randomized ones with no error. Both limits are removed by the problems of the next notes: @sec-cs-quantum-algorithms-bernstein-vazirani separates quantum from randomized algorithms polynomially, @sec-cs-quantum-algorithms-simon exponentially.
