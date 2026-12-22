---
title: "Shearer's Entropy Lemma"
sources: [mit18226-10]
requires: [math/probability/information-measures/entropy, math/combinatorics/probabilistic-method/first-moment-method]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 10, Sections 10.1 and 10.4, in our own wording; proofs written out in steps. The basic properties of entropy are in math/probability/information-measures/entropy (thm-entropy-properties); this note adds the combinatorial uses. -->

Throughout, $H$ is binary entropy and $H(X_1,\dots,X_n)$ the joint entropy. We use three facts from @thm-entropy-properties: the *uniform bound* $H(X)\le\log_2|\operatorname{supp}X|$ with equality for uniform $X$, the *chain rule* $H(X,Y)=H(X)+H(Y\mid X)$, and *dropping conditioning* $H(X\mid Y,Z)\le H(X\mid Z)$ (apply $H(X\mid Y)\le H(X)$ to the distribution given $Z=z$, then average over $z$). A set $S$ of objects is counted by choosing a uniform element $X\in S$, so $H(X)=\log_2|S|$, and then bounding the entropy from above.

::: {#thm-binomial-entropy .theorem name="Binomial sums by entropy"}

For $0<k\le n/2$, $\sum_{0\le i\le k}\binom ni\le2^{H(k/n)n}=\bigl(\frac nk\bigr)^k\bigl(\frac n{n-k}\bigr)^{n-k}$, where $H(p)$ is the entropy of a Bernoulli$(p)$ variable.

:::

::: {.proof}

1. Let $(X_1,\dots,X_n)\in\{0,1\}^n$ be uniform among vectors with $X_1+\dots+X_n\le k$. Then $\log_2\sum_{i\le k}\binom ni=H(X_1,\dots,X_n)\le\sum_iH(X_i)$ by subadditivity.

2. Conditioned on $\sum X_j=m$, $\Pr(X_i=1)=m/n$. Averaging over $m\le k\le n/2$ gives $\Pr(X_i=1)\le k/n\le\frac12$, so $H(X_i)\le H(k/n)$ ($H(p)$ increases on $[0,\frac12]$).

3. Hence $\log_2\sum_{i\le k}\binom ni\le nH(k/n)$. $\blacksquare$

:::

::: {#thm-shearer-special .theorem name="Shearer's lemma, special case"}

$2H(X,Y,Z)\le H(X,Y)+H(X,Z)+H(Y,Z)$.

:::

::: {.proof}

1. By the chain rule, $H(X,Y)=H(X)+H(Y\mid X)$.

2. $H(X,Z)=H(X)+H(Z\mid X)\ge H(X)+H(Z\mid X,Y)$ by dropping conditioning.

3. $H(Y,Z)=H(Y)+H(Z\mid Y)\ge H(Y\mid X)+H(Z\mid X,Y)$ by dropping conditioning twice.

4. Adding, the sum is at least $2H(X)+2H(Y\mid X)+2H(Z\mid X,Y)=2H(X,Y,Z)$. $\blacksquare$

:::

::: {#thm-shearer .theorem name="Shearer's lemma (Chung–Graham–Frankl–Shearer 1986)"}

Let $A_1,\dots,A_s\subseteq[n]$ be such that each $i\in[n]$ lies in at least $k$ of the sets $A_j$, and write $X_A=(X_i)_{i\in A}$. Then
$$
k\,H(X_1,\dots,X_n)\le\sum_{j=1}^sH(X_{A_j}).
$$

:::

::: {.proof}

1. By the chain rule, $H(X_{A_j})=\sum_{i\in A_j}H(X_i\mid X_{i'}:i'\in A_j,i'<i)$.

2. Dropping conditioning, $H(X_i\mid X_{i'}:i'\in A_j,i'<i)\ge H(X_i\mid X_1,\dots,X_{i-1})$.

3. Conditional entropies are $\ge0$. Summing over $j$, each $i$ occurs at least $k$ times, so $\sum_jH(X_{A_j})\ge k\sum_iH(X_i\mid X_1,\dots,X_{i-1})=kH(X_1,\dots,X_n)$. $\blacksquare$

:::

::: {#cor-projection-sizes .corollary name="Projections and families"}

1. If $S\subseteq\mathbb R^3$ is finite, then $|S|^2\le|\pi_{xy}(S)|\,|\pi_{xz}(S)|\,|\pi_{yz}(S)|$; for a body, $\operatorname{vol}(S)^2\le\prod\operatorname{area}(\pi(S))$ (approximating by cubes). In particular a body with all three coordinate projections of area at most $1$ has volume at most $1$.
2. (Loomis–Whitney) For finite $S\subseteq\mathbb R^n$ with $\pi_i$ the projection forgetting coordinate $i$, $|S|^{n-1}\le\prod_i|\pi_i(S)|$.
3. If $A_1,\dots,A_s\subseteq\Omega$ cover each point at least $k$ times, then every family $\mathcal F$ of subsets of $\Omega$ has $|\mathcal F|^k\le\prod_j|\mathcal F|_{A_j}|$, where $\mathcal F|_A=\{F\cap A:F\in\mathcal F\}$.

:::

::: {.proof}

1. Let $(X,Y,Z)$ be a uniform point of $S$. Then $2\log_2|S|=2H(X,Y,Z)\le H(X,Y)+H(X,Z)+H(Y,Z)\le\log_2|\pi_{xy}S|+\log_2|\pi_{xz}S|+\log_2|\pi_{yz}S|$ by @thm-shearer-special and the uniform bound.

2. Let $X$ be a uniform point of $S$. Apply @thm-shearer to the $n$ sets $[n]\setminus\{i\}$; each coordinate lies in $n-1$ of them. With the uniform bound, $(n-1)\log_2|S|\le\sum_i\log_2|\pi_i(S)|$.

3. Identify subsets of $\Omega$ with vectors in $\{0,1\}^\Omega$, take a uniform member $X$ of $\mathcal F$ and apply @thm-shearer: $k\log_2|\mathcal F|\le\sum_jH(X_{A_j})\le\sum_j\log_2|\mathcal F|_{A_j}|$. $\blacksquare$

:::

::: {#thm-triangle-intersecting .theorem name="Triangle-intersecting families (Chung–Graham–Frankl–Shearer)"}

A family $\mathcal G$ of graphs on the labelled vertex set $[n]$ such that $G\cap G'$ contains a triangle for all $G,G'\in\mathcal G$ has $|\mathcal G|<2^{\binom n2-2}$.

:::

::: {.proof}

1. Let $n\ge3$; for $n<3$ no graph contains a triangle, so $\mathcal G$ is empty. For $S\subseteq[n]$ with $|S|=\lfloor n/2\rfloor$ let $A_S=\binom S2\cup\binom{[n]\setminus S}2$, the edges of two disjoint cliques, and $r=|A_S|$. The other $\lfloor n/2\rfloor\lceil n/2\rceil=\lfloor n^2/4\rfloor>\frac{n(n-1)}4=\frac12\binom n2$ edges join the two sides, so $r<\frac12\binom n2$.

2. Every triangle has an edge in $A_S$ (two of its three vertices lie on the same side), so $\mathcal G|_{A_S}$ is an intersecting family of subsets of $A_S$. It has at most $2^{r-1}$ members.

3. Every edge of $K_n$ lies in at least $k=\frac r{\binom n2}\binom n{\lfloor n/2\rfloor}$ of the sets $A_S$, by symmetry. By @cor-projection-sizes(3), $|\mathcal G|^k\le(2^{r-1})^{\binom n{\lfloor n/2\rfloor}}$.

4. Hence $|\mathcal G|\le2^{(r-1)\binom n{\lfloor n/2\rfloor}/k}=2^{(r-1)\binom n2/r}=2^{\binom n2-\binom n2/r}<2^{\binom n2-2}$, since $\binom n2/r>2$ by step 1. $\blacksquare$

:::

::: {#rmk-shearers-lemma-1 .remark name="Tight bound"}

The tight bound $2^{\binom n2-3}$, attained by all graphs containing a fixed triangle, was conjectured by Simonovits–Sós and proved by Ellis–Filmus–Friedgut by Fourier analysis; Berger–Zhao did the $K_4$ case.

:::

::: {#fig-shearers-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,5} { \node[small vertex] (v\i) at ({90+60*\i}:1.3) {}; }
\draw[hl] (v0)--(v1)--(v2)--(v0);
\draw[hl] (v3)--(v4)--(v5)--(v3);
\draw[faint] (v0)--(v3); \draw[faint] (v1)--(v4); \draw[faint] (v2)--(v5); \draw[faint] (v0)--(v4); \draw[faint] (v1)--(v5);
\end{tikzpicture}
\end{center}
```

The edge set $A_S$: two disjoint cliques (highlighted) on $S$ and its complement. Every triangle of $K_6$ has an edge inside $A_S$.

:::
