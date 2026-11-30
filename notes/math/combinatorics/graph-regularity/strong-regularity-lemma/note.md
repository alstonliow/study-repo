---
title: "The Strong Regularity Lemma"
sources: [mit18225-2.8]
requires: [math/combinatorics/graph-regularity/regularity-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 2.8, in our own wording; proofs written out in steps. In the final theorem the lecture notes prove the version with i<j and only indicate how to get i<=j; the same is done here. -->

::: {#thm-regularity-refinement .theorem name="Regularity from an initial partition"}

For all $\varepsilon>0$ and $k$ there is $M_0=M_0(k,\varepsilon)$ such that for every graph $G$ and every partition $\mathcal P_0$ of $V(G)$ into at most $k$ parts there is an $\varepsilon$-regular refinement $\mathcal P'$ of $\mathcal P_0$ in which each part of $\mathcal P_0$ is cut into at most $M_0$ parts.

:::

<!-- Same proof as @thm-regularity-lemma, starting the energy-increment iteration from P_0 instead of the trivial partition; stated without separate proof, as in the lecture notes. -->

::: {#thm-strong-regularity .theorem name="Strong regularity lemma"}

For every sequence $\varepsilon_0\ge\varepsilon_1\ge\varepsilon_2\ge\dots>0$ there is $M$ such that every graph has vertex partitions $\mathcal P,\mathcal Q$ with

- (a) $\mathcal Q$ refines $\mathcal P$;
- (b) $\mathcal P$ is $\varepsilon_0$-regular and $\mathcal Q$ is $\varepsilon_{|\mathcal P|}$-regular;
- (c) $q(\mathcal Q)\le q(\mathcal P)+\varepsilon_0$;
- (d) $|\mathcal Q|\le M$.

:::

::: {.proof}

1. Let $\mathcal P_1$ be an $\varepsilon_0$-regular partition of $V(G)$ (@thm-regularity-lemma). For $i\ge1$ let $\mathcal P_{i+1}$ be an $\varepsilon_{|\mathcal P_i|}$-regular refinement of $\mathcal P_i$ with each part cut into at most $M_0(|\mathcal P_i|,\varepsilon_{|\mathcal P_i|})$ pieces (@thm-regularity-refinement).

2. The energies $q(\mathcal P_i)$ are non-decreasing (@lem-energy-refinement) and lie in $[0,1]$. So there is some $i$ with $1\le i\le\varepsilon_0^{-1}$ and $q(\mathcal P_{i+1})\le q(\mathcal P_i)+\varepsilon_0$.

3. Take $\mathcal P=\mathcal P_i$ and $\mathcal Q=\mathcal P_{i+1}$. Then $\mathcal Q$ is $\varepsilon_{|\mathcal P|}$-regular, and $\mathcal P$ is $\varepsilon_0$-regular because it is $\varepsilon_{|\mathcal P_{i-1}|}$-regular with $\varepsilon_{|\mathcal P_{i-1}|}\le\varepsilon_0$ (or equal to $\mathcal P_1$).

4. The number of parts is bounded in terms of the sequence, because there are at most $\varepsilon_0^{-1}+1$ steps, each with a bounded number of parts. $\blacksquare$

:::

::: {#rmk-wowzer .remark name="Wowzer bounds"}

For $\varepsilon_i=\varepsilon_0/\mathrm{poly}(i)$ the bound is a tower function iterated $1/\varepsilon_0$ times, the *wowzer* function, one step above tower in the Ackermann hierarchy. One can also make the parts nearly equal in size (equitability, as in the equitable regularity lemma).

:::

::: {#lem-energy-approximation .lemma name="Energy and approximation"}

Let $\mathcal Q$ refine $\mathcal P$ and write $V_x\in\mathcal P$, $W_x\in\mathcal Q$ for the parts containing a vertex $x$. If $q(\mathcal Q)\le q(\mathcal P)+\varepsilon^3$, then $|d(V_x,V_y)-d(W_x,W_y)|\le\varepsilon$ for all but at most $\varepsilon n^2$ pairs $(x,y)\in V(G)^2$.

:::

::: {.proof}

1. Choose $x,y$ uniformly and independently; let $Z_{\mathcal P}=d(V_x,V_y)$ and $Z_{\mathcal Q}=d(W_x,W_y)$. As in @lem-energy-refinement, $q(\mathcal P)=\mathbb EZ_{\mathcal P}^2$ and $q(\mathcal Q)=\mathbb EZ_{\mathcal Q}^2$.

2. Given $(V_x,V_y)$ the variable $Z_{\mathcal P}$ is constant and $\mathbb E[Z_{\mathcal Q}\mid V_x,V_y]=Z_{\mathcal P}$, so $\mathbb E[Z_{\mathcal P}(Z_{\mathcal Q}-Z_{\mathcal P})]=0$. Hence $\mathbb E[(Z_{\mathcal Q}-Z_{\mathcal P})^2]=\mathbb EZ_{\mathcal Q}^2-\mathbb EZ_{\mathcal P}^2\le\varepsilon^3$ (Pythagoras).

3. By Markov's inequality, $\Pr[|Z_{\mathcal Q}-Z_{\mathcal P}|>\varepsilon]=\Pr[(Z_{\mathcal Q}-Z_{\mathcal P})^2>\varepsilon^2]\le\varepsilon^3/\varepsilon^2=\varepsilon$. $\blacksquare$

:::

::: {#thm-strong-regularity-subsets .theorem name="Strong regularity with regular subsets"}

For every sequence $\varepsilon_0\ge\varepsilon_1\ge\dots>0$ there is $\delta>0$ such that every $n$-vertex graph has an equitable partition $V_1\cup\dots\cup V_k$ and subsets $W_i\subseteq V_i$ with

- (a) $|W_i|\ge\delta n$;
- (b) $(W_i,W_j)$ is $\varepsilon_k$-regular for all $1\le i\le j\le k$;
- (c) $|d(V_i,V_j)-d(W_i,W_j)|\le\varepsilon_0$ for all but fewer than $\varepsilon_0k^2$ pairs $(i,j)\in[k]^2$.

:::

::: {.proof}

*Proof of the version with $i<j$ in (b).*

1. Shrinking the $\varepsilon_i$ only strengthens the conclusion, so assume $\varepsilon_i\le1/(10i^2)$ and $\varepsilon_i\le\varepsilon_0/4$. Apply @thm-strong-regularity (equitable, and for simplicity exactly equitable) with $\varepsilon_0^3/8$ in (c) to get $\mathcal P=\{V_1,\dots,V_k\}$ and a refinement $\mathcal Q$ that is $\varepsilon_k$-regular, with $|\mathcal Q|\le M$.

2. In each $V_i$ choose a part $W_i$ of $\mathcal Q$ uniformly at random. Parts of $\mathcal Q$ have size at least $\delta n$ for some $\delta=\delta(\varepsilon_0,\varepsilon_1,\dots)>0$, giving (a).

3. All but an $\varepsilon_k$-fraction of the pairs of parts of $\mathcal Q$ are $\varepsilon_k$-regular, so the expected number of pairs $i<j$ with $(W_i,W_j)$ irregular is at most $\varepsilon_kk^2\le1/10$. So (b) holds with probability at least $9/10$.

4. Let $X$ be the number of $(i,j)$ with $|d(V_i,V_j)-d(W_i,W_j)|>\varepsilon_0$. By @lem-energy-approximation (with $\varepsilon_0/2$) and linearity of expectation, $\mathbb EX\le(\varepsilon_0/2)k^2$, so $X\le\varepsilon_0k^2$ with probability at least $1/2$ by Markov. So (c) holds with probability at least $1/2$.

5. Since $1/10+1/2<1$, some choice satisfies both. $\blacksquare$

:::

<!-- TODO: the stronger conclusion with i<=j (each W_i regular with itself) uses the ideas of the epsilon-regular-subset exercise; it is not written out in the lecture notes, and not here. -->

::: {#fig-strong-regularity-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \foreach \i [count=\k] in {0,1,2} {
    \draw[regionA] (\i*2.6,0) rectangle (\i*2.6+2.2,2.2);
    \draw[hl] (\i*2.6+0.5,0.5) rectangle (\i*2.6+1.7,1.7);
    \node[lab] at (\i*2.6+1.1,2.45) {$V_\k$};
    \node[lab] at (\i*2.6+1.1,1.1) {$W_\k$};
  }
\end{tikzpicture}
\end{center}
```

Strong regularity: inside each part $V_i$ of a coarse regular partition, a part $W_i$ of a much finer, extremely regular partition is chosen; all pairs $(W_i,W_j)$ are regular, and their densities nearly match those of the $V_i$

:::
