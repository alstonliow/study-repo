---
title: "The Quantum Adversary Method"
sources: [dewolfqc-11]
requires: [cs/quantum-query-complexity/quantum-query-complexity]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 11 (The quantum adversary method), in our own wording. Ambainis's bound on the progress per query is cited; Chapter 12 proves a stronger version. -->

The polynomial method ignores unitarity. Ambainis's adversary method uses it: the unitaries between queries cannot change the inner products between the states for different inputs, so only queries can pull the final states of a hard pair of inputs apart.

::: {#lem-final-states-far .lemma name="Final states of different outputs are far apart"}

If a measurement accepts $|\phi\rangle$ with probability at most $1/3$ and $|\psi\rangle$ with probability at least $2/3$, then $|\langle\phi|\psi\rangle|\le17/18$.

:::

::: {.proof}

1. Multiply $|\psi\rangle$ by a phase so that $\langle\phi|\psi\rangle\ge0$; this changes no measurement statistics.

2. The two output distributions have total variation distance at least $1/3$, and it is at most $\lVert\phi-\psi\rVert=:\eta$ (@prob-dewolfqc-4-q3). So $\eta\ge1/3$.

3. $\eta^2=2-2\langle\phi|\psi\rangle$, hence $\langle\phi|\psi\rangle=1-\eta^2/2\le1-1/18=17/18$. $\square$

:::

::: {#def-adversary-relation .definition name="Adversary relation and progress measure"}

Let $f:\{0,1\}^N\to\{0,1\}$ be computed with error $1/3$ by a $T$-query algorithm, with states $|\psi_x^t\rangle$ after $U_t$ on input $x$. Choose a relation $R\subseteq f^{-1}(0)\times f^{-1}(1)$ of hard-to-distinguish pairs and put $S_t=\sum_{(x,y)\in R}|\langle\psi^t_x|\psi^t_y\rangle|$.

:::

::: {#fig-adversary-method-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[lab] at (0,2.4) {$f^{-1}(0)$}; \node[lab] at (4,2.4) {$f^{-1}(1)$};
\node[box] (x) at (0,1) {$0^N$};
\foreach \i/\y in {1/1.9,2/1.0,3/0.1,4/-0.8} { \node[box] (y\i) at (4,\y) {$e_{\i}$}; \draw[emph] (x) -- (y\i); }
\node[lab, note] at (2,-1.6) {$R$ for OR: $m_0=N$, $m_1=\ell_0=\ell_1=1$};
\end{tikzpicture}
\end{center}
```

The adversary relation $R$ for OR: the all-zero input is paired with every weight-one input.

:::

Initially $S_0=|R|$ because $|\psi^0_x\rangle=U_0|0\dots0\rangle$ for all $x$. By @lem-final-states-far, $S_T\le\frac{17}{18}|R|$. The unitaries $U_t$ do not change $S_t$; only queries do. If each query changes $S_t$ by at most $\Delta$, then $T\ge|R|/(18\Delta)$.

::: {#thm-ambainis-adversary .theorem name="Ambainis's adversary bound"}

Suppose that

- every $x\in f^{-1}(0)$ occurring in $R$ occurs in at least $m_0$ pairs of $R$;
- every $y\in f^{-1}(1)$ occurring in $R$ occurs in at least $m_1$ pairs;
- for each $x\in f^{-1}(0)$ and index $i$, at most $\ell_0$ pairs $(x,y)\in R$ have $x_i\ne y_i$;
- for each $y\in f^{-1}(1)$ and $i$, at most $\ell_1$ pairs $(x,y)\in R$ have $x_i\ne y_i$.

Then $|S_{t+1}-S_t|=O\bigl(\sqrt{\tfrac{\ell_0\ell_1}{m_0m_1}}\,|R|\bigr)$ for all $t$ (cited), and therefore every bounded-error quantum algorithm for $f$ uses

$$
T=\Omega\Bigl(\sqrt{\frac{m_0}{\ell_0}\cdot\frac{m_1}{\ell_1}}\Bigr)
$$

queries.

:::

The art is to choose $R$ with $m_0,m_1$ large and $\ell_0,\ell_1$ small: a query then has little power to distinguish.

::: {#exm-adversary-or .example name="OR"}

Take $R=\{(0^N,y):|y|=1\}$. Then $m_0=N$ and $m_1=\ell_0=\ell_1=1$ (for $x=0^N$ and an index $i$ the only $y$ with $y_i\ne0$ is $e_i$), so $T=\Omega(\sqrt N)$, again optimal.

:::

::: {#exm-adversary-and-or .example name="The two-level AND-OR tree"}

Let $f$ be the AND of $k$ ORs of $k$ bits each, $N=k^2$. Two nested Grover searches compute it with $O(\sqrt k\cdot\sqrt k)=O(\sqrt N)$ queries. A matching lower bound for the polynomial method (approximate degree) was a long-standing open problem, solved only in 2013 by Sherstov and by Bun–Thaler. The adversary method gives it directly: let $R$ be the pairs $(x,y)$ where $x$ has one block equal to $0^k$ and all other blocks of Hamming weight $1$ (so $f(x)=0$), and $y$ arises from $x$ by changing one bit of the $0^k$ block to $1$ (so $f(y)=1$). Each $x$ lies in $k$ pairs (choose the bit) and each $y$ in $k$ pairs (choose which block was zeroed), so $m_0=m_1=k$, while changing a single bit $i$ determines the partner, so $\ell_0=\ell_1=1$. Hence $T=\Omega(k)=\Omega(\sqrt N)$.

:::

The strengthened adversary method also gives a lower bound for inverting a permutation (@prob-dewolfqc-11-q9).
