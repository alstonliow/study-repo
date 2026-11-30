---
title: "The Brégman–Minc Inequality and Hamilton Paths in Tournaments"
sources: [mit18226-10]
requires: [math/combinatorics/concentration-and-entropy/shearers-lemma, math/combinatorics/probabilistic-method/hamilton-paths-in-tournaments]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 10, Section 10.2, in our own wording; proofs written out in steps. -->

The *permanent* of an $n\times n$ matrix is $\operatorname{per}A=\sum_{\sigma\in S_n}\prod_ia_{i\sigma(i)}$ (the determinant without signs). For a $\{0,1\}$-matrix, the permanent of a bipartite adjacency matrix is the number of perfect matchings.

::: {#thm-bregman-minc .theorem name="Brégman–Minc inequality"}

If $A\in\{0,1\}^{n\times n}$ has row sums $d_1,\dots,d_n$, then $\operatorname{per}A\le\prod_{i=1}^n(d_i!)^{1/d_i}$.

:::

Equality holds when $A$ is a block-diagonal matrix of all-ones blocks, that is for the bipartite graph $K_{d_1,d_1}\sqcup\dots\sqcup K_{d_t,d_t}$.

::: {.proof}

*(Radhakrishnan 1997.)*

1. Let $\sigma$ be a uniformly random permutation with $a_{i\sigma(i)}=1$ for all $i$, so $\log_2\operatorname{per}A=H(\sigma)$. Writing $H(\sigma)=\sum_iH(\sigma_i\mid\sigma_1,\dots,\sigma_{i-1})\le\sum_i\log_2d_i$ is too lossy.

2. Instead reveal the rows in a uniformly random order $\tau$. For every $\tau$ the chain rule gives $H(\sigma)=\sum_iH(\sigma_i\mid\sigma_j:j\text{ before }i)$.

3. Let $N_i=N_i(\sigma,\tau)$ be the number of ones of row $i$ whose column is not used by an earlier row $j$, that is, the number of choices for $\sigma_i$ that are still available. By the uniform bound $H(\sigma_i\mid\sigma_j:j\text{ before }i)\le E_\sigma\log_2N_i$.

4. Let $\tau$ vary. For fixed $\sigma$, the number $N_i$ is uniformly distributed on $\{1,\dots,d_i\}$ over $\tau$: consider the $d_i$ rows whose $\sigma$-entries lie in the $d_i$ ones of row $i$ (including $i$ itself); $N_i$ is $d_i$ minus the number of those rows before $i$, and $i$ is equally likely to have any position among them.

5. Hence $E_\tau\log_2N_i=\frac{\log_2(1\cdot2\cdots d_i)}{d_i}=\frac{\log_2d_i!}{d_i}$, and $\log_2\operatorname{per}A=H(\sigma)\le\sum_iE_{\sigma,\tau}\log_2N_i\le\sum_i\frac{\log_2d_i!}{d_i}$. $\blacksquare$

:::

::: {#cor-kahn-lovasz .corollary name="Kahn–Lovász"}

The number of perfect matchings of a graph $G$ satisfies $\operatorname{pm}(G)\le\prod_v(d_v!)^{1/(2d_v)}$.

:::

::: {.proof}

For bipartite $G$ with biadjacency matrix $A$, $\operatorname{pm}(G)=\operatorname{per}A$; apply @thm-bregman-minc to the rows, giving $\prod_{v\in X}(d_v!)^{1/d_v}$, and to the columns, giving $\prod_{v\in Y}(d_v!)^{1/d_v}$, and take the geometric mean of the two bounds. Alon–Friedland (2008) deduce the general case from $\operatorname{pm}(G\sqcup G)\le\operatorname{pm}(G\times K_2)$, a combinatorial argument that we do not reproduce. $\blacksquare$

:::

::: {#thm-alon-hamilton-cycles .theorem name="Hamilton cycles in tournaments (Alon 1990)"}

Every $n$-vertex tournament has at most $O(\sqrt n\cdot n!/2^n)$ Hamilton cycles.

:::

::: {.proof}

1. Let $A$ be the $0/1$ matrix with $a_{ij}=1$ iff $i\to j$. Then $\operatorname{per}A$ counts the spanning collections of disjoint directed cycles, so the number of Hamilton cycles is at most $\operatorname{per}A\le\prod_i(d_i!)^{1/d_i}$ with $\sum d_i=\binom n2$.

2. The function $g(x)=(x!)^{1/x}$ is log-concave in the sense $g(m)g(m+2)\ge g(m+1)^2$ (checked directly, omitted). By a smoothing argument the product is largest when all $d_i$ are within $1$ of each other, and Stirling's formula then gives $O(\sqrt n\,n!/2^n)$. $\blacksquare$

:::

::: {#lem-tournament-cycle-from-path .lemma name="From paths to cycles"}

If an $n$-vertex tournament has $P$ Hamilton paths, one can add a vertex to get an $(n+1)$-vertex tournament with at least $P/4$ Hamilton cycles.

:::

::: {.proof}

Orient the edges at the new vertex $w$ uniformly at random. A fixed Hamilton path $v_1\to\dots\to v_n$ closes into a Hamilton cycle through $w$ exactly when $v_n\to w$ and $w\to v_1$, which has probability $\frac14$. By linearity of expectation some choice gives at least $P/4$ cycles. $\blacksquare$

:::

::: {#cor-alon-hamilton-paths .corollary name="Hamilton paths in tournaments"}

Every $n$-vertex tournament has at most $O(n^{3/2}\,n!/2^n)$ Hamilton paths. Together with Szele's lower bound $n!/2^{n-1}$ (@thm-szele-hamilton-paths) this determines the maximum up to a factor $n^{O(1)}$.

:::

::: {.proof}

Let $P$ be the number of Hamilton paths in an $n$-vertex tournament. By @lem-tournament-cycle-from-path and @thm-alon-hamilton-cycles for $n+1$ vertices, $P/4\le O(\sqrt{n+1}\,(n+1)!/2^{n+1})$, so $P=O(n^{3/2}n!/2^n)$. $\blacksquare$

:::

::: {#rmk-bregman-minc-1 .remark name="Improvements"}

Friedgut–Kahn improved the upper bound to $O(n^{3/2-\gamma}n!/2^n)$ for some $\gamma>0$, and the lower bound $n!/2^{n-1}$ was improved by a constant factor (Adler–Alon–Ross, Wormald). Closing the polynomial gap is open.

:::

::: {#fig-bregman-minc-permanent-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[hl cell] at (0,0) {1};
\node[hl cell] at (1,0) {1};
\node[cell frame] at (2,0) {0};
\node[cell frame] at (3,0) {0};
\node[hl cell] at (0,-1) {1};
\node[hl cell] at (1,-1) {1};
\node[cell frame] at (2,-1) {0};
\node[cell frame] at (3,-1) {0};
\node[cell frame] at (0,-2) {0};
\node[cell frame] at (1,-2) {0};
\node[hl cell] at (2,-2) {1};
\node[hl cell] at (3,-2) {1};
\node[cell frame] at (0,-3) {0};
\node[cell frame] at (1,-3) {0};
\node[hl cell] at (2,-3) {1};
\node[hl cell] at (3,-3) {1};
\end{tikzpicture}
\end{center}
```

The extremal matrix for the Brégman–Minc inequality: two diagonal blocks of ones, i.e. the bipartite graph $K_{2,2}\sqcup K_{2,2}$, with $\operatorname{per}=2!\cdot2!=4=\prod(d_i!)^{1/d_i}$.

:::
