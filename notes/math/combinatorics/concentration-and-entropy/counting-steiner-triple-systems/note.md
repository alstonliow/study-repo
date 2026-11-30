---
title: "Counting Steiner Triple Systems by Entropy"
sources: [mit18226-10]
requires: [math/combinatorics/concentration-and-entropy/shearers-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 10, Section 10.2, in our own wording; proofs written out in steps. -->

A *Steiner triple system* (STS) of order $n$ is a $3$-uniform hypergraph on $n$ vertices in which every pair of vertices lies in exactly one triple; equivalently a decomposition of $K_n$ into edge-disjoint triangles. The Fano plane is an STS of order $7$. An STS of order $n$ exists iff $n\equiv1,3\pmod6$ (necessity: $\binom n2$ must be divisible by $3$ and $n-1$ by $2$); Keevash (2014) proved existence for far more general designs.

::: {#thm-linial-luria .theorem name="Upper bound on the number of Steiner triple systems (Linial–Luria 2013)"}

The number of Steiner triple systems on the vertex set $[n]$ is at most $\bigl(\frac n{e^2}+o(1)\bigr)^{n^2/6}$.

:::

::: {.proof}

1. Let $X$ be a uniformly random STS on $[n]$ and encode it as $(X_{ij})_{i<j}$ where $X_{ij}$ is the third vertex of the triple containing the pair $ij$. We bound $H(X)=\log_2(\text{number of STS})$.

2. Fix $y=(y_{ij})\in[0,1]^{\binom n2}$ and order the pairs by decreasing $y$; write $kl\prec ij$ if $y_{kl}>y_{ij}$. By the chain rule $H(X)=\sum_{ij}H(X_{ij}\mid X_{kl}:kl\prec ij)$. Let $N_{ij}$ be the number of values still possible for $X_{ij}$ after revealing the $X_{kl}$, $kl\prec ij$. By the uniform bound $H(X)\le\sum_{ij}E_X\log_2N_{ij}$.

3. Averaging over a uniformly random $y$ (as in the proof of the Brégman inequality): $H(X)\le\sum_{ij}E_XE_y\log_2N_{ij}$.

4. Fix $X$ and the pair $ij$ with $k=X_{ij}$. Say $ij$ is *first in its triple* if $y_{ij}>y_{ik},y_{jk}$; this has probability $y_{ij}^2$ over the other coordinates. Otherwise the value $k$ is already forced, $N_{ij}=1$ and $\log_2N_{ij}=0$. So $E_{y_{-ij}}\log_2N_{ij}=y_{ij}^2E[\log_2N_{ij}\mid\text{first}]\le y_{ij}^2\log_2E[N_{ij}\mid\text{first}]$ by Jensen.

5. A vertex $s\notin\{i,j,k\}$ can be a possible value of $X_{ij}$ only if the triple $\{i,j,s\}$ does not contradict what is already revealed: the two triples $\{i,s,X_{is}\}$ and $\{j,s,X_{js}\}$ of the system contain six pairs $is,\,sX_{is},\,iX_{is},\,js,\,sX_{js},\,jX_{js}$, and none of them may be revealed before $ij$. These six distinct pairs all come after $ij$ with probability $y_{ij}^6$. So $E[N_{ij}\mid\text{first}]\le1+(n-3)y_{ij}^6$.

6. Therefore $E_y\log_2N_{ij}\le\int_0^1t^2\log_2\bigl(1+(n-3)t^6\bigr)\,dt=\frac13\int_0^1\log_2\bigl(1+(n-3)s^2\bigr)\,ds$ ($s=t^3$), and as $n\to\infty$, $\int_0^1\log_2\bigl(\frac1{n-3}+s^2\bigr)ds\to\int_0^1\log_2s^2\,ds=-2\log_2e$. Hence $E_y\log_2N_{ij}\le\frac{\log_2(n/e^2)+o(1)}3$.

7. Summing over the $\binom n2$ pairs, $H(X)\le\frac{n^2}6\bigl(\log_2(n/e^2)+o(1)\bigr)$, that is, at most $(n/e^2+o(1))^{n^2/6}$ systems. $\blacksquare$

:::

::: {#rmk-counting-steiner-1 .remark name="Matching lower bound; a heuristic"}

Keevash (2018) proved a matching lower bound for $n\equiv1,3\pmod6$. A heuristic for the exponent: remove triangles from $K_n$ one at a time; after $m$ removals $\binom n2-3m$ edges remain, and if these were randomly distributed there would be about $\binom n3\bigl(1-3m/\binom n2\bigr)^3$ triangles to choose from. Multiplying over $0\le m<\frac13\binom n2$ and dividing by $\bigl(\frac13\binom n2\bigr)!$ for the order of removal gives $(n/e^2)^{n^2/6}$ up to $1+o(1)$ in the exponent. Keevash's proof makes this rigorous.

:::

::: {#fig-counting-steiner-triple-systems-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,6} { \node[small vertex] (v\i) at ({90+360/7*\i}:1.5) {}; }
\draw[hl] (v0)--(v1)--(v3)--(v0);
\draw[faint] (v1)--(v2)--(v4)--(v1);
\draw[faint] (v2)--(v3); \draw[faint] (v4)--(v5)--(v0);
\end{tikzpicture}
\end{center}
```

A partial decomposition of $K_7$ into triangles (the Fano plane has seven). The proof reveals the pair-to-third-vertex map in a random order; each pair has few choices left by the time it is revealed.

:::
