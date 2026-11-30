---
title: "Ramsey Numbers and Ramsey's Theorem"
sources: [mit18225-0.1]
requires: [math/discrete/graph/basic-definitions, math/combinatorics/foundations/combinations]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 0.1 (Zhao, Graph Theory and Additive Combinatorics), in our own wording; proofs written out in steps. Lower bounds by random colourings are in math/combinatorics/probabilistic-method/ramsey-lower-bounds. -->

::: {#def-ramsey-number .definition name="Ramsey number"}

For positive integers $s,t$, the *Ramsey number* $R(s,t)$ is the least $N$ such that every colouring of the edges of $K_N$ with red and blue contains a red $K_s$ or a blue $K_t$. More generally, $R_r(k)$ is the least $N$ such that every $r$-colouring of the edges of $K_N$ contains a monochromatic $K_k$. Thus $R_2(k)=R(k,k)$.

:::

::: {#exm-ramsey-r33 .example name="$R(3,3)=6$"}

Among six people either three know each other or three are strangers. By @thm-ramsey-binomial-bound below, $R(3,3)\le\binom42=6$. The $5$-cycle in red and its complement, a $5$-cycle in blue, colour $K_5$ with no monochromatic triangle, so $R(3,3)>5$.

:::

::: {#fig-ramsey-numbers-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \foreach \i in {0,...,4} { \node[small vertex] (v\i) at ({90+72*\i}:1.3) {}; }
  \foreach \i/\j in {0/1,1/2,2/3,3/4,4/0} { \draw[hl] (v\i)--(v\j); }
  \foreach \i/\j in {0/2,2/4,4/1,1/3,3/0} { \draw[dashed] (v\i)--(v\j); }
\end{tikzpicture}
\end{center}
```

A colouring of $K_5$ without a monochromatic triangle: the pentagon (solid) and the pentagram (dashed)

:::

::: {#lem-ramsey-recursion .lemma name="Recursion for Ramsey numbers"}

For $s,t\ge2$,
$$
R(s,t)\le R(s-1,t)+R(s,t-1),
$$
and $R(s,1)=R(1,t)=1$ (so $R(s,t)$ exists by induction).

:::

::: {.proof}

1. A graph on one vertex has a $K_1$ of either colour, so $R(s,1)=R(1,t)=1$.

2. Let $N=R(s-1,t)+R(s,t-1)$ and colour the edges of $K_N$. Fix a vertex $v$. It has $N-1=R(s-1,t)+R(s,t-1)-1$ incident edges.

3. Let $A$ be the set of vertices joined to $v$ by a red edge and $B$ the set joined by a blue edge. Then $|A|+|B|=N-1$, so $|A|\ge R(s-1,t)$ or $|B|\ge R(s,t-1)$.

4. Suppose $|A|\ge R(s-1,t)$. Inside $A$ there is a red $K_{s-1}$ or a blue $K_t$. A red $K_{s-1}$ together with $v$ is a red $K_s$.

5. The case $|B|\ge R(s,t-1)$ is symmetric (a blue $K_{t-1}$ together with $v$ is a blue $K_t$). $\blacksquare$

:::

::: {#thm-ramsey-binomial-bound .theorem name="Upper bound for Ramsey numbers"}

For all positive integers $s,t$,
$$
R(s,t)\le\binom{s+t-2}{s-1}.
$$
In particular every red–blue colouring of the edges of $K_N$ with $N=\binom{s+t-2}{s-1}$ has a red $K_s$ or a blue $K_t$, and $R(k,k)\le\binom{2k-2}{k-1}<4^{k}$.

:::

::: {.proof}

1. We use induction on $s+t$. If $s=1$ or $t=1$, then $R(s,t)=1$, and $\binom{s+t-2}{s-1}=1$.

2. For $s,t\ge2$, @lem-ramsey-recursion and the induction hypothesis give
$$
R(s,t)\le\binom{s+t-3}{s-2}+\binom{s+t-3}{s-1}=\binom{s+t-2}{s-1},
$$
by Pascal's rule.

3. Finally $\binom{2k-2}{k-1}\le 2^{2k-2}<4^k$. $\blacksquare$

:::

::: {#thm-multicolour-triangle-ramsey .theorem name="Ramsey's theorem for triangles, many colours"}

Define $N_1=3$ and $N_r=r(N_{r-1}-1)+2$ for $r\ge2$. Every colouring of the edges of $K_{N_r}$ with $r$ colours has a monochromatic triangle. Hence $R_r(3)\le N_r=1+r!\sum_{i=0}^{r}1/i!=\lceil r!\,e\rceil$.

:::

::: {.proof}

1. We use induction on $r$. For $r=1$, $K_3$ is a triangle of the single colour.

2. Let $r\ge2$ and colour $K_{N_r}$ with $r$ colours. Fix a vertex $v$. It has $N_r-1=r(N_{r-1}-1)+1$ incident edges, so by the pigeonhole principle at least $N_{r-1}$ of them have the same colour, say red. Let $V_0$ be the set of the other endpoints of these edges.

3. If some edge inside $V_0$ is red, it forms a red triangle with $v$.

4. Otherwise no edge inside $V_0$ is red, so $V_0$ is coloured with only $r-1$ colours and $|V_0|\ge N_{r-1}$. By induction $V_0$ contains a monochromatic triangle.

5. The closed form follows from $N_r-1=r(N_{r-1}-1)+1$: the sequence $a_r=(N_r-1)/r!$ satisfies $a_r=a_{r-1}+1/r!$ with $a_1=2$, so $a_r=\sum_{i=0}^r1/i!$. For $r\ge 1$, $r!\sum_{i>r}1/i!<1$, which gives $\lceil r!\,e\rceil$. $\blacksquare$

:::

::: {#exm-triangle-ramsey-values .example name="The first values of $N_r$"}

$N_1,N_2,N_3,N_4=3,6,17,66$. The first two give $R(3,3)\le 6$ again; the exact value $R_3(3)=17$ is known, while $R_4(3)$ lies between $51$ and $62$ (not reproved here).

:::

::: {#thm-ramsey .theorem name="Ramsey's theorem"}

For all positive integers $k,r$ there is $N=N(k,r)$ such that every $r$-colouring of the edges of $K_N$ contains a monochromatic $K_k$. That is, $R_r(k)$ exists.

:::

::: {.proof}

1. For $r=1$ take $N=k$. For $r=2$, $R(k,k)\le\binom{2k-2}{k-1}$ by @thm-ramsey-binomial-bound.

2. For $r\ge3$ assume $R_{r-1}(m)$ exists for every $m$. Put $m=R_2(k)$ and $N=R_{r-1}(m)$.

3. Given an $r$-colouring of $K_N$, merge colours $r-1$ and $r$ into a single colour. This is an $(r-1)$-colouring, so it has a monochromatic $K_m$.

4. If that colour is one of the colours $1,\dots,r-2$, we have a monochromatic $K_m\supseteq K_k$ in the original colouring.

5. Otherwise the $K_m$ uses only colours $r-1$ and $r$, a $2$-colouring, and since $m=R_2(k)$ it contains a $K_k$ monochromatic in one of them. $\blacksquare$

:::

::: {#thm-hypergraph-ramsey .theorem name="Hypergraph Ramsey theorem"}

For all $k,r,s$ there is $N=N(k,r,s)$ such that every $r$-colouring of the $s$-element subsets of an $N$-element set has a $k$-element subset all of whose $s$-subsets have the same colour.

:::

<!-- TODO: the lecture leaves the proof as an exercise; it is not written out here (induction on s). -->

::: {#prp-multicolour-triangle-lower-bound .proposition name="Exponential lower bound for many colours"}

For every $r\ge1$ there is an $r$-colouring of the edges of $K_{2^r}$ with no monochromatic triangle. Hence $R_r(3)>2^r$.

:::

::: {.proof}

1. Label the vertices by the words in $\{0,1\}^r$.

2. Give the edge $xy$ colour $i$, where $i$ is the first coordinate in which $x$ and $y$ differ.

3. Suppose $x,y,z$ form a triangle of colour $i$. Then the words agree before coordinate $i$ and the $i$-th coordinates of $x,y,z$ are pairwise different, but only two values $0,1$ are available. Contradiction. $\blacksquare$

:::

::: {#rmk-ramsey-numbers-1 .remark name="An open problem"}

Whether $R_r(3)\le C^r$ for some constant $C$ is open: the upper bound $\lceil r!\,e\rceil$ is superexponential, the lower bound above is exponential (Schur's construction in @thm-schur-lower-bound improves the base to $3$).

:::
