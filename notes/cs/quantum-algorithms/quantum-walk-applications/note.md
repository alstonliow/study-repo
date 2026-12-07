---
title: "Quantum Walk Applications: Grover, Collisions and Triangles"
sources: [dewolfqc-8]
requires: [cs/quantum-algorithms/quantum-walk-search]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 8 (Applications), in our own wording. The spectral gap of the Johnson graph is cited, not proved. -->

Plugging a graph, a marking rule and the three costs $\mathsf S,\mathsf U,\mathsf C$ into @thm-quantum-walk-search gives a quantum algorithm; the whole art is choosing the graph. Complete graphs give back Grover, Johnson graphs give collision and triangle finding.

::: {#exm-walk-grover .example name="Grover search as a walk on the complete graph"}

Let $x\in\{0,1\}^N$ have weight $t\ge\varepsilon N$ and let $G=K_N$, marking $i$ iff $x_i=1$. Then $P=\frac1{N-1}(J-I)$ with $J$ the all-ones matrix. The eigenvalues are $\lambda_1=\frac{N}{N-1}-\frac1{N-1}=1$ and $-\frac1{N-1}$ for the others, so $\delta=1-\frac1{N-1}\approx1$. Counting queries, $\mathsf S=\mathsf U=0$ and $\mathsf C=1$, so @thm-quantum-walk-search gives $O(1/\sqrt\varepsilon)$ queries, that is $O(\sqrt N)$ in the worst case $\varepsilon=1/N$: Grover's algorithm again.

:::

::: {#def-johnson-graph .definition name="Johnson graph"}

The Johnson graph $J(n,r)$ has as vertices the $r$-subsets $R\subseteq\{0,\dots,n-1\}$, with $R\sim R'$ iff $|R\cap R'|=r-1$ (replace one element). It is $r(n-r)$-regular on $N=\binom nr$ vertices, and its spectral gap is $\delta=\frac n{r(n-r)}$ (cited), so $\delta\approx1/r$ for $r\ll n$. A vertex also carries data about the input read on its elements.

:::

::: {#fig-quantum-walk-applications-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (R) at (0,0) {$R=\{1,2,5\}$};
\node[box] (R2) at (5,0) {$R'=\{1,2,7\}$};
\draw[->, emph] (R) -- (R2) node[lab, midway, above] {remove $5$, add $7$};
\node[lab, note] at (0,-0.8) {$(R,x_R)$};
\node[lab, note] at (5,-0.8) {$(R',x_{R'})$};
\end{tikzpicture}
\end{center}
```

One edge of $J(7,3)$. Passing along it costs one query to add $x_7$ and one to remove (unquery) $x_5$.

:::

::: {#thm-quantum-collision-finding .theorem name="Finding collisions"}

Given $x_0,\dots,x_{n-1}$ (integers), a collision, that is $i\ne j$ with $x_i=x_j$, can be found, or its absence reported, with $O(n^{2/3})$ quantum queries.

:::

::: {.proof}

1. Use $J(n,r)$ with vertex name $(R,x_R)$, where $x_R=(x_i)_{i\in R}$. Mark a vertex iff $R$ contains a collision. In the worst case there is a single colliding pair $i,j$ (more collisions only help), and it lies in a random $R$ with probability $\varepsilon=\frac rn\cdot\frac{r-1}{n-1}\approx(r/n)^2$.

2. Costs in queries: $\mathsf S=r+1$ (build the superposition over edges $(R,R')$ and query all elements of $R\cup R'$); $\mathsf C=0$, since $x_R$ is stored; $\mathsf U=2$, since moving along an edge queries the added element $j$ in superposition and unqueries the removed element $i$.

3. By @thm-quantum-walk-search, with $\delta\approx1/r$,
$$
\mathsf S+\frac1{\sqrt\varepsilon}\Bigl(\mathsf C+\frac1{\sqrt\delta}\mathsf U\Bigr)=O\Bigl(r+\frac nr\sqrt r\Bigr)=O\Bigl(r+\frac n{\sqrt r}\Bigr),
$$
which is $O(n^{2/3})$ for $r=n^{2/3}$.

4. The final measurement gives a set $R$ containing a collision; as $R$ is small, the colliding pair is then found by inspecting $x_R$. $\square$

:::

This is optimal for finding collisions (Aaronson–Shi, cited). With a quantum-accessible classical memory the time complexity is $n^{2/3}(\log n)^{O(1)}$ (Ambainis, cited).

::: {#thm-quantum-triangle-finding .theorem name="Finding a triangle"}

Given query access to the adjacency matrix of a graph $H$ on $n$ vertices, a triangle can be found, if one exists, with $O(n^{13/10})$ quantum queries, whereas $\Omega(n^2)$ queries are needed classically.

:::

::: {.proof}

1. Classical bound: take two disjoint sets of $n/2$ vertices joined by all edges between them. This graph is triangle-free, and adding any single edge inside a part creates a triangle, so a classical algorithm has to look at $\Omega(n^2)$ potential edges.

2. Quantum walk on $J(n,r)$, where $R$ is annotated with all $\binom r2$ edge queries inside $R$. Mark $R$ iff it contains an edge of a triangle; then $\varepsilon\gtrsim(r/n)^2$. Here $\mathsf S=\binom{r+1}2$ and $\mathsf U=2r-2$ (forget $r-1$ edges at the removed vertex, query $r-1$ at the added one).

3. Checking $R$: decide for each vertex $u$ whether $R$ contains $v,w$ with $uvw$ a triangle, and search over the $n$ choices of $u$ with Grover. For fixed $u$ run an inner walk on $J(r,r')$ with $r'=r^{2/3}$ marking $R'$ iff it contains such $v,w$: $\delta'\approx1/r'$, $\varepsilon'\approx(r'/r)^2=r^{-2/3}$, setup $O(r')$, update $O(1)$, check $0$. By @thm-quantum-walk-search the inner walk costs $O(r'+\sqrt{r/r'}\,\sqrt{r'})=O(r^{2/3})$. With Grover over $u$, $\mathsf C=O(\sqrt n\,r^{2/3})$ (small error probabilities are ignored here).

4. The outer cost is
$$
O\Bigl(r^2+\frac nr\bigl(\sqrt n\,r^{2/3}+r^{3/2}\bigr)\Bigr)=O(n^{13/10})\quad\text{for }r=n^{3/5},
$$
since then $r^2=n^{6/5}$, $\frac nr\sqrt n\,r^{2/3}=n^{2/5+1/2+2/5}=n^{13/10}$ and $\frac nr\,r^{3/2}=n^{2/5+9/10}=n^{13/10}$ as well.

5. The final set $R$ contains two vertices of a triangle; a Grover search over the other vertices finds the third. $\square$

:::

The exponent has been improved to $5/4$ (Le Gall); the best known lower bound is only $\Omega(n)$, so the optimal query complexity is open.
