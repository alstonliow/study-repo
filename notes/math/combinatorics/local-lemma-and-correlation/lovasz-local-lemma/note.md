---
title: "The Lovász Local Lemma"
sources: [mit18226-6]
requires: [math/combinatorics/probabilistic-method/ramsey-lower-bounds]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 6, Sections 6.1 and 1.1, in our own wording; proofs written out in steps. -->

To avoid a family of bad events there are two easy cases: the union bound, when the total probability is below $1$, and independence, when all events are independent with probability below $1$. The Lovász local lemma covers the intermediate case in which each event depends on only a few others.

::: {#def-event-independent-of-set .definition name="Independence from a set of events"}

An event $A_0$ is *independent* of events $A_1,\dots,A_m$ if $\Pr(A_0\cap B_1\cap\dots\cap B_m)=\Pr(A_0)\Pr(B_1\cap\dots\cap B_m)$ for every choice of $B_i\in\{A_i,\overline{A_i}\}$.

:::

::: {#def-dependency-graph .definition name="Dependency graph"}

Let $A_1,\dots,A_n$ be events. A graph (or digraph) $G$ on $[n]$ is a *dependency graph* if each $A_i$ is independent of $\{A_j:j\notin N(i)\cup\{i\}\}$, where $N(i)$ is the set of (out-)neighbours of $i$.

:::

::: {#rmk-lovasz-local-lemma-1 .remark name="Independence is not pairwise independence"}

A dependency graph is not built by joining $i\sim j$ whenever $A_i,A_j$ are dependent. Take independent uniform $x_1,x_2,x_3\in\mathbb Z/2$ and let $A_i$ be the event $x_{i+1}+x_{i+2}=0$ (indices mod $3$). These events are pairwise independent, but not independent, so the empty graph is not a dependency graph. In practice dependency graphs come from the *random variable model*: if $A_i$ depends only on the independent variables indexed by $B_i$, then $i\sim j$ whenever $B_i\cap B_j\ne\emptyset$ is a valid dependency graph.

:::

::: {#thm-lll-general .theorem name="Lovász local lemma, general form (Erdős–Lovász 1975)"}

Let $A_1,\dots,A_n$ be events with dependency graph neighbourhoods $N(i)$. If there are $x_1,\dots,x_n\in[0,1)$ with
$$
\Pr(A_i)\le x_i\prod_{j\in N(i)}(1-x_j)\quad\text{for all }i,
$$
then $\Pr\bigl(\bigcap_i\overline{A_i}\bigr)\ge\prod_{i=1}^n(1-x_i)>0$.

:::

::: {.proof}

1. We prove by induction on $|S|$ that $\Pr\bigl(A_i\mid\bigcap_{j\in S}\overline{A_j}\bigr)\le x_i$ whenever $i\notin S\subseteq[n]$. The case $S=\emptyset$ is $\Pr(A_i)\le x_i$.

2. Let $S_1=S\cap N(i)$ and $S_2=S\setminus S_1$. Write the conditional probability as
$$
\frac{\Pr\bigl(A_i\cap\bigcap_{j\in S_1}\overline{A_j}\mid\bigcap_{j\in S_2}\overline{A_j}\bigr)}{\Pr\bigl(\bigcap_{j\in S_1}\overline{A_j}\mid\bigcap_{j\in S_2}\overline{A_j}\bigr)}.
$$

3. The numerator is at most $\Pr\bigl(A_i\mid\bigcap_{S_2}\overline{A_j}\bigr)=\Pr(A_i)\le x_i\prod_{j\in N(i)}(1-x_j)$ by the independence of $A_i$ from the events outside $N(i)\cup\{i\}$.

4. If $S_1=\{j_1,\dots,j_r\}$, the denominator is the product $\prod_{s=1}^r\Pr\bigl(\overline{A_{j_s}}\mid\overline{A_{j_1}},\dots,\overline{A_{j_{s-1}}},\bigcap_{S_2}\overline{A_j}\bigr)$. By the induction hypothesis (applied to conditioning sets smaller than $S$) each factor is at least $1-x_{j_s}$, so the denominator is at least $\prod_{j\in S_1}(1-x_j)\ge\prod_{j\in N(i)}(1-x_j)$.

5. The ratio is at most $x_i$, completing the induction.

6. Finally $\Pr(\bigcap_i\overline{A_i})=\prod_i\bigl(1-\Pr(A_i\mid\overline{A_1}\cdots\overline{A_{i-1}})\bigr)\ge\prod_i(1-x_i)$. $\blacksquare$

:::

::: {#thm-lll-symmetric .theorem name="Lovász local lemma, symmetric form"}

Let $A_1,\dots,A_n$ be events with $\Pr(A_i)\le p$ for all $i$, each independent of all others except at most $d$ of them. If $ep(d+1)\le1$, then with positive probability none of the events occurs.

:::

::: {.proof}

Put $x_i=1/(d+1)$ in @thm-lll-general. Then $x_i\prod_{j\in N(i)}(1-x_j)\ge\frac1{d+1}\bigl(1-\frac1{d+1}\bigr)^d>\frac1{(d+1)e}\ge p$, using $(1-\frac1{d+1})^d>1/e$. $\blacksquare$

:::

::: {#cor-lll-neighbourhood-sum .corollary name="A neighbourhood-sum form"}

In the setting of @thm-lll-general, if $\Pr(A_i)<1/2$ and $\sum_{j\in N(i)}\Pr(A_j)\le1/4$ for all $i$, then with positive probability no $A_i$ occurs.

:::

::: {.proof}

Put $x_i=2\Pr(A_i)$. By the union bound $\prod_{j\in N(i)}(1-x_j)\ge1-\sum_{j\in N(i)}x_j\ge1-\frac12=\frac12$, so $x_i\prod_{j\in N(i)}(1-x_j)\ge\Pr(A_i)$. $\blacksquare$

:::

::: {#rmk-lovasz-local-lemma-2 .remark name="Optimality of $e$"}

The constant $e$ in the symmetric form is best possible (Shearer 1985). The proof uses independence only in step 3; weakening this to a one-sided correlation inequality gives the lopsided local lemma.

:::

::: {#thm-ramsey-lll .theorem name="Ramsey lower bound by the local lemma (Spencer 1977)" uses="def-ramsey-number"}

If $e\bigl(\binom k2\binom n{k-2}+1\bigr)2^{1-\binom k2}<1$, then $R(k,k)>n$. Consequently $R(k,k)>\bigl(\frac{\sqrt2}e+o(1)\bigr)k\,2^{k/2}$.

:::

::: {.proof}

1. Colour the edges of $K_n$ uniformly and independently. For each $k$-set $S$ let $E_S$ be the event that $S$ spans a monochromatic $K_k$; $\Pr(E_S)=2^{1-\binom k2}$.

2. $E_S$ depends only on the edges inside $S$. Two events share an edge iff $|S\cap S'|\ge2$, and for fixed $S$ there are at most $\binom k2\binom n{k-2}$ such $S'\ne S$.

3. Apply @thm-lll-symmetric with $d=\binom k2\binom n{k-2}$. So with positive probability there is no monochromatic $K_k$. $\blacksquare$

:::

::: {#fig-lovasz-local-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,5} { \node[small vertex] (e\i) at ({60*\i}:1.4) {}; }
\foreach \i/\j in {0/1,1/2,2/3,3/4,4/5,5/0} { \draw[hl] (e\i)--(e\j); }
\node[lab] at (0,-2.0) {each event is adjacent to few others};
\end{tikzpicture}
\end{center}
```

A dependency graph with small maximum degree: this is the situation in which the local lemma applies although the events are far from independent.

:::
