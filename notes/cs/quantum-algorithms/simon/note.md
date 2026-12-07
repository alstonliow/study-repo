---
title: "Simon's Algorithm"
sources: [dewolfqc-3]
requires: [cs/quantum-algorithms/bernstein-vazirani]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 3, in our own wording; the classical lower bound is proved for the decision version, as in the source. -->

Simon's problem is the first problem on which a quantum algorithm is exponentially faster in queries than every bounded-error classical algorithm, and it inspired Shor's algorithm. Its quantum structure (Hadamard, query, Hadamard) is that of Deutsch–Jozsa, but the output is a random linear equation rather than the answer.

::: {#def-simon-problem .definition name="Simon's problem"}

Let $N=2^n$. Given $x=(x_0,\dots,x_{N-1})$ with $x_i\in\{0,1\}^n$ and the promise that there is an unknown $s\in\{0,1\}^n\setminus\{0^n\}$ with $x_i=x_j$ iff $i=j$ or $i=j\oplus s$ ($\oplus$ is bitwise addition mod 2), find $s$. So $x$ is a 2-to-1 function whose collisions are determined by the mask $s$. A query is $|i,0^n\rangle\mapsto|i,x_i\rangle$ (standard form $|i,b\rangle\mapsto|i,b\oplus x_i\rangle$).

:::

## The quantum algorithm

::: {#thm-simon .theorem name="Simon's algorithm"}

The following subroutine uses one query and returns a uniformly random $j\in\{0,1\}^n$ with $j\cdot s=0\pmod2$.

1. Start with $|0^n\rangle|0^n\rangle$ and apply $H^{\otimes n}$ to the first register.
2. Query: the state becomes $\frac1{\sqrt{2^n}}\sum_i|i\rangle|x_i\rangle$.
3. Measure the second register (this is only for the analysis).
4. Apply $H^{\otimes n}$ to the first register and measure it, giving $j$.

Repeating $O(n)$ times gives $n-1$ linearly independent equations $j\cdot s=0$ with probability at least $2/3$, and $s$ is then the unique nonzero solution, found by Gaussian elimination in $O(n^3)$ classical operations.

:::

::: {#fig-simon-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0,0)}]
\draw (0.5,-0.0) -- (7.2,-0.0);
\node[lab, anchor=east] at (0.45,-0.0) {$|0^n\rangle$};
\node[lab, anchor=west] at (7.25,-0.0) {$j$};
\draw (0.5,-0.95) -- (7.2,-0.95);
\node[lab, anchor=east] at (0.45,-0.95) {$|0^n\rangle$};
\node[box] at (0.9,-0.0) {$H^{\otimes n}$};
\path[draw=ink, fill=primarySoft] (1.75,0.38) rectangle (2.75,-1.33);
\node at (2.25,-0.48) {$O_x$};
\node[box] at (3.6,-0.95) {\footnotesize meas.};
\node[box] at (4.95,-0.0) {$H^{\otimes n}$};
\node[box] at (6.3,-0.0) {\footnotesize meas.};

\end{scope}
\end{tikzpicture}
\end{center}
```

The subroutine of Simon's algorithm. Both wires carry $n$ qubits; the measurement of the second register is not needed for the algorithm, only for its analysis.

:::

::: {.proof}

1. *Step 3.* The measurement gives some value $x_i$ and collapses the first register onto the two indices with that value: $\frac1{\sqrt2}(|i\rangle+|i\oplus s\rangle)$.

2. *Step 4.* By @thm-hadamard-transform and $(i\oplus s)\cdot j=(i\cdot j)\oplus(s\cdot j)$, the Hadamard layer gives
$$
\frac1{\sqrt{2^{n+1}}}\sum_j\big((-1)^{i\cdot j}+(-1)^{(i\oplus s)\cdot j}\big)|j\rangle=\frac1{\sqrt{2^{n+1}}}\sum_j(-1)^{i\cdot j}\big(1+(-1)^{s\cdot j}\big)|j\rangle .
$$

3. The amplitude of $|j\rangle$ is $\pm\sqrt{2/2^{n}}$ if $s\cdot j=0$ and $0$ if $s\cdot j=1$. So $j$ is uniform on the $2^{n-1}$ strings of the subspace $s^\perp=\{j:j\cdot s=0\}$.

4. *Repetition.* If the $j$'s found so far span a subspace $V$ of dimension $k\le n-2$, then $V\subseteq s^\perp$ and the next $j$ lies outside $V$ with probability $(2^{n-1}-2^k)/2^{n-1}\ge1/2$.

5. Hence the expected number of runs until $n-1$ independent equations are obtained is at most $2(n-1)$, and by Markov's inequality $6(n-1)$ runs suffice with probability at least $2/3$. Independent equations $j_1\cdot s=\dots=j_{n-1}\cdot s=0$ leave exactly one nonzero solution $s$, because $s^\perp$ has dimension $n-1$.

:::

If $s=0^n$ (all $x_i$ distinct) the same analysis gives $j$ uniform on all of $\{0,1\}^n$. More generally, if $x_i=x_j$ iff $i\oplus j$ lies in an unknown subspace $V\subseteq\{0,1\}^n$, the same computation shows that the subroutine outputs a $j$ orthogonal to all of $V$ (an exercise). The algorithm is an instance of the hidden subgroup problem for $G=\mathbb Z_2^n$ and $H=\{0,s\}$ (@sec-cs-quantum-algorithms-hidden-subgroup-problem).

## Classical algorithms

::: {#prp-simon-classical-upper .proposition name="Birthday algorithm"}

Querying $T=\sqrt{2^{n+1}}\cdot c$ random distinct positions finds a collision $x_k=x_\ell$ with constant probability, and then $s=k\oplus\ell$. So $O(\sqrt{2^n})$ queries suffice.

:::

::: {.proof}

1. A fixed pair of distinct random indices collides iff their difference is $s$, which has probability $1/(2^n-1)$.

2. There are $\binom T2$ pairs, so the expected number of collisions is $\binom T2/(2^n-1)\approx T^2/2^{n+1}$.

3. With $T=c\sqrt{2^{n+1}}$ this is about $c^2$, and the probability of at least one collision is constant (a second-moment or direct birthday computation).

:::

::: {#thm-simon-classical-lower .theorem name="Classical lower bound"}

Every classical randomized algorithm that decides with probability at least $2/3$ whether $s=0^n$ or $s\ne0^n$ (the promise now allowing $s=0^n$) needs $\Omega(\sqrt{2^n})$ queries; hence finding $s$ needs the same.

:::

::: {.proof}

1. Let $\mu$ be the distribution: with probability $\frac12$, $x$ is a uniformly random permutation ($s=0^n$); with probability $\frac12$ choose $s\ne0^n$ uniformly and give each pair $\{i,i\oplus s\}$ its own random distinct value. A randomized $T$-query algorithm with success probability $\ge2/3$ under $\mu$ yields a deterministic one, so consider a deterministic algorithm that never repeats a query.

2. For $s=0^n$ the $T$ answers are distinct strings, every sequence equally likely. Call a query sequence *good* for $s\ne0^n$ if it contains a collision $x_{i_k}=x_{i_\ell}$ (then $s=i_k\oplus i_\ell$ is known), and *bad* otherwise. For a bad sequence every sequence of $T$ distinct answers is again equally likely, exactly as when $s=0^n$, so the algorithm cannot tell the two cases apart.

3. If the first $k-1$ queries are bad, at most $\binom{k-1}2$ values of $s$ are excluded and the rest are equally likely. The $k$-th query makes the sequence good only if $s\in\{i_k\oplus i_j:j<k\}$, a set of $k-1$ values out of at least $2^n-1-\binom{k-1}2$. So the probability of a good sequence after $T$ queries is at most $\sum_{k\le T}\frac{k-1}{2^n-1-\binom{k-1}2}=O(T^2/2^n)$.

4. For $T=o(\sqrt{2^n})$ the sequence is bad with probability $1-o(1)$, and then the algorithm has success probability at most $\frac12+o(1)<\frac23$.

:::

So quantum algorithms need $O(n)$ queries where bounded-error classical algorithms need $\Theta(\sqrt{2^n})$. As always in the query model this separates query counts, not running times in the circuit model.
