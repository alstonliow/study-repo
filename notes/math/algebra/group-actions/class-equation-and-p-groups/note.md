---
title: "The Class Equation, p-Groups and Cauchy's Theorem"
sources: [camia-groups-5]
requires: [math/algebra/group-actions/important-actions]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Section 5.4, in our own wording; the class equation and $p$-group results are ours, the proof of Cauchy's theorem follows the notes' rotation argument; proofs written out in steps. -->

Counting orbits by size, with the sizes controlled by orbit–stabilizer, gives divisibility results that no direct computation would reveal.

::: {#thm-class-equation .theorem name="Class equation"}

Let $G$ be finite and let $g_1,\dots,g_k$ be representatives of the conjugacy classes of size larger than $1$. Then
$$|G|=|Z(G)|+\sum_{i=1}^k|G:C_G(g_i)|.$$

:::

::: {.proof}

Conjugacy classes partition $G$ (@prp-orbits-partition). The elements with a class of size $1$ are exactly $Z(G)$ (@prp-conjugation-facts); the remaining classes have sizes $|G:C_G(g_i)|$.

:::

::: {#def-p-group .definition name="$p$-group"}

For a prime $p$, a finite group is a *$p$-group* if its order is a power of $p$.

:::

::: {#thm-p-group-centre .theorem name="The centre of a $p$-group"}

A non-trivial $p$-group $G$ has a non-trivial centre. Hence a group of order $p^2$ is abelian.

:::

::: {.proof}

1. By @thm-class-equation, $|G|=|Z(G)|+\sum|G:C_G(g_i)|$. Each $|G:C_G(g_i)|>1$ divides $|G|=p^n$, so $p$ divides each term in the sum, and $p$ divides $|G|$.

2. Hence $p\mid|Z(G)|$, so $|Z(G)|\ge p>1$.

3. If $|G|=p^2$, then $|Z(G)|\in\{p,p^2\}$. If $|Z(G)|=p$, pick $g\notin Z(G)$; $C_G(g)\supseteq Z(G)\cup\{g\}$ is strictly larger than $Z(G)$ and divides $p^2$, so $C_G(g)=G$ and $g\in Z(G)$, a contradiction. So $Z(G)=G$.

:::

::: {#thm-group-cauchy .theorem name="Cauchy's theorem"}

If $p$ is a prime dividing $|G|$, then $G$ has an element of order $p$.

:::

::: {.proof}

1. Let $X=\{(a_1,\dots,a_p)\in G^p:a_1a_2\cdots a_p=e\}$. The last entry is determined by the first $p-1$, so $|X|=|G|^{p-1}$, divisible by $p$.

2. Let $C_p=\langle h\rangle$ act on $X$ by $h\cdot(a_1,\dots,a_p)=(a_2,\dots,a_p,a_1)$. This lands in $X$: from $a_1\cdots a_p=e$ we get $a_2\cdots a_p=a_1^{-1}$, so $a_2\cdots a_pa_1=e$.

3. Orbits have size $1$ or $p$ (@cor-fixed-point-parity), and their sizes sum to $|X|$, a multiple of $p$.

4. The tuple $(e,\dots,e)$ is a fixed point. So the number of fixed points is a multiple of $p$ and at least $1$, hence at least $p$.

5. A fixed point is $(a,\dots,a)$ with $a^p=e$. There are at least $p$ of them, so some $a\ne e$ exists with $a^p=e$; as $p$ is prime, $|a|=p$.

:::

::: {#fig-class-equation-and-p-groups-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,4}{\node[small vertex] (t\i) at (72*\i+90:1.1) {$a_{\the\numexpr\i+1\relax}$};}
\foreach \i/\j in {0/1,1/2,2/3,3/4,4/0}{\draw[->, emph] (t\i) to[bend right=15] (t\j);}
\node[lab] at (0,0) {shift};
\end{tikzpicture}
\end{center}
```

The cyclic shift of a $p$-tuple ($p=5$): orbits have size $1$ or $p$, and the fixed tuples are the constant ones $(a,\dots,a)$.

:::

The converse direction is Lagrange: if $d$ divides $|G|$, there need not be a subgroup of order $d$ (@exm-a4-no-order-six), but for a prime $p$ there is always one of order $p$.
