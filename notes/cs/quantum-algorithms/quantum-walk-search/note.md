---
title: "Quantum Walk Search"
sources: [dewolfqc-8]
requires: [cs/quantum-algorithms/amplitude-amplification, cs/quantum-algorithms/phase-estimation, math/probability/markov-chains/finite-markov-chains]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 8 (Classical random walks; Quantum walks), in our own wording. The eigenvalues of W(P) are cited, not proved, as in the source. -->

A random walk finds a marked vertex of a graph using only $O(\log N)$ space; a quantum walk, in the framework of Magniez, Nayak, Roland and Santha, takes the square root of both the number of rounds and the mixing time. It is Grover's algorithm with the second reflection implemented by phase estimation on a walk operator.

::: {#def-walk-matrix .definition name="Random walk matrix and spectral gap"}

Let $G$ be a connected, non-bipartite, $d$-regular graph on $N$ vertices without self-loops. Its *random walk matrix* is the symmetric matrix $P$ with $P_{xy}=1/d$ if $\{x,y\}$ is an edge and $0$ otherwise. If $v$ is a probability distribution on the vertices, $P^kv$ is the distribution after $k$ steps. The eigenvalues $1=\lambda_1>\lambda_2\ge\dots\ge\lambda_N>-1$ of $P$ lie in $(-1,1)$ apart from $\lambda_1$, with eigenvector $v_1=\sqrt N\,u$ for the uniform distribution $u=(1/N,\dots,1/N)$. The *spectral gap* is

$$
\delta=1-\max_{i\ge2}|\lambda_i|>0 .
$$

:::

::: {#thm-random-walk-convergence .theorem name="Convergence of the random walk"}

For every starting distribution $v$ and $k\ge0$, $\lVert P^kv-u\rVert\le(1-\delta)^k$. Hence $k=\ln(1/\eta)/\delta$ steps give $\lVert P^kv-u\rVert\le\eta$.

:::

::: {.proof}

1. By the spectral theorem write $v=\sum_i\alpha_iv_i$ with orthonormal eigenvectors $v_i$. For $i\ge2$ the vector $v_i$ is orthogonal to $v_1$, so its entries sum to $0$, while the entries of $v$ sum to $1$; hence $\alpha_1v_1=u$.

2. Then $P^kv-u=\sum_{i\ge2}\alpha_i\lambda_i^kv_i$, so
$$
\lVert P^kv-u\rVert^2=\sum_{i\ge2}|\alpha_i|^2|\lambda_i|^{2k}\le(1-\delta)^{2k}\lVert v\rVert^2\le(1-\delta)^{2k},
$$
since $\lVert v\rVert^2\le\sum_xv_x=1$.

3. Finally $(1-\delta)^k\le e^{-\delta k}\le\eta$ for $k=\ln(1/\eta)/\delta$.

:::

Suppose an $\varepsilon$-fraction of the vertices is *marked*. Let $\mathsf S$ be the cost of preparing the starting distribution, $\mathsf U$ the cost of one walk step and $\mathsf C$ the cost of checking whether a vertex is marked.

::: {#prp-classical-walk-search .proposition name="Classical walk search"}

Repeatedly checking the current vertex and, if it is not marked, running the walk for $O(1/\delta)$ steps finds a marked vertex at expected cost

$$
\mathsf S+\frac1\varepsilon\Bigl(\mathsf C+\frac1\delta\,\mathsf U\Bigr).
$$

:::

After the walk the vertex is close to uniform by @thm-random-walk-convergence, so each round succeeds with probability about $\varepsilon$.

::: {#def-quantum-walk-operator .definition name="Quantum walk operator"}

A basis state $|x\rangle|y\rangle$ of the quantum walk is an edge of $G$ (current and previous vertex). Let $|p_x\rangle=\sum_y\sqrt{P_{xy}}\,|y\rangle$ be the uniform superposition over the neighbours of $x$, and let $\mathcal A=\mathrm{span}\{|x\rangle|p_x\rangle\}$ and $\mathcal B=\mathrm{span}\{|p_y\rangle|y\rangle\}$. The *walk operator* is the product of the two reflections

$$
W(P)=\mathrm{ref}(\mathcal B)\,\mathrm{ref}(\mathcal A).
$$

:::

Given the maps $|x\rangle|0\rangle\mapsto|x\rangle|p_x\rangle$ and $|0\rangle|y\rangle\mapsto|p_y\rangle|y\rangle$ (a classical step in superposition), $\mathrm{ref}(\mathcal A)$ is: apply the inverse of the first map, negate every state whose second register is not $|0\rangle$, apply the first map; $\mathrm{ref}(\mathcal B)$ is the same with the second map. So $W(P)$ costs four walk steps. Its eigenvalues are related to those of $P$ (cited without proof): if $|\lambda_j|=\cos\theta_j$ with $\theta_j\in[0,\pi/2]$, the eigenvalues of $W(P)$ are $e^{\pm2i\theta_j}$, and $|U\rangle$ below has eigenvalue $1$ ($\theta_1=0$). Because $\cos\theta_j\le1-\delta$ and $\cos\theta\ge1-\theta^2/2$, every other eigenvalue has $\theta_j\ge\sqrt{2\delta}$.

::: {#fig-quantum-walk-search-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->, faint] (0,0) -- (3.4,0) node[lab, anchor=west] {$|B\rangle$};
\draw[->, faint] (0,0) -- (0,3.0) node[lab, anchor=south] {$|G\rangle$};
\draw[->, emph] (0,0) -- (3.0,0.95) node[lab, anchor=west] {$|U\rangle$};
\draw[->, bold] (0,0) -- (1.5,2.55) node[lab, anchor=south west] {$W$-search step};
\draw (1.2,0) arc (0:18:1.2); \node[lab, note] at (1.55,0.2) {$\theta$};
\draw (0.9,0.28) arc (18:60:0.95); \node[lab, note] at (1.05,0.78) {$2\theta$};
\end{tikzpicture}
\end{center}
```

Each round of the search, reflection through $|B\rangle$ and then through $|U\rangle$, rotates the state by $2\theta$ in the plane of $|B\rangle,|G\rangle$, as in Grover's algorithm.

:::

::: {#def-walk-search-states .definition name="Good, bad and uniform edge states"}

Let $M$ be the set of marked vertices, $\varepsilon=|M|/N$ and $\theta=\arcsin\sqrt\varepsilon$. Put

$$
|G\rangle=\frac1{\sqrt{|M|}}\sum_{x\in M}|x\rangle|p_x\rangle,\quad|B\rangle=\frac1{\sqrt{N-|M|}}\sum_{x\notin M}|x\rangle|p_x\rangle,\quad|U\rangle=\frac1{\sqrt N}\sum_x|x\rangle|p_x\rangle=\sin\theta\,|G\rangle+\cos\theta\,|B\rangle .
$$

:::

::: {#thm-quantum-walk-search .theorem name="Quantum walk search"}

Starting from $|U\rangle$, repeat $O(1/\sqrt\varepsilon)$ times: (a) reflect through $|B\rangle$, (b) reflect through $|U\rangle$; then measure the first register. This returns a marked vertex with high probability, at cost

$$
\mathsf S+\frac1{\sqrt\varepsilon}\Bigl(\mathsf C+\frac1{\sqrt\delta}\,\mathsf U\Bigr),
$$

where $\mathsf S$ is the cost of preparing $|U\rangle$, $\mathsf C$ the cost of the map $|x\rangle|y\rangle\mapsto(-1)^{[x\in M]}|x\rangle|y\rangle$, and $\mathsf U$ the cost of one application of $W(P)$.

:::

::: {.proof}

1. The analysis happens in the plane of $|G\rangle,|B\rangle$, exactly as for Grover (@lem-grover-rotation): (a) and (b) together rotate by $2\theta$, so after $k$ rounds the state is $\sin((2k+1)\theta)|G\rangle+\cos((2k+1)\theta)|B\rangle$. For $k\approx\pi/(4\theta)=O(1/\sqrt\varepsilon)$ the weight on $|G\rangle$ is close to $1$.

2. Reflection (a) negates the states whose first register is marked, which is the checking map and costs $\mathsf C$. In the plane it acts as the reflection through $|B\rangle$.

3. For (b) let $R(P)$ negate every eigenvector of $W(P)$ whose eigenvalue is not $1$. Run phase estimation (@thm-phase-estimation) on $W(P)$ with precision $\sqrt\delta/2$ into $O(\log(1/\delta))$ ancilla qubits, negate if the estimate of $\theta_j$ is not near $0$, and undo the estimation. Since non-trivial $\theta_j\ge\sqrt{2\delta}$, this precision separates $\theta_j=0$ from the rest. The cost is $O(1/\sqrt\delta)$ applications of $W(P)$. On the plane, $R(P)$ is the reflection through $|U\rangle$.

4. Summing the costs of the $O(1/\sqrt\varepsilon)$ rounds gives the bound. The errors of phase estimation (small amplitude on wrong estimates) are controlled by standard error reduction and are not worked out here. $\square$

:::

Compared with @prp-classical-walk-search, both $\varepsilon$ and $\delta$ are square-rooted. If $\varepsilon$ is unknown, one runs the algorithm with guesses $\varepsilon=1/2,1/4,\dots$ as for Grover. Applications are in @sec-cs-quantum-algorithms-quantum-walk-applications.
