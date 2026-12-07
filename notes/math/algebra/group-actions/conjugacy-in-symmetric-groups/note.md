---
title: "Conjugacy Classes in Symmetric and Alternating Groups"
sources: [camia-groups-6]
requires: [math/algebra/group-actions/important-actions, math/algebra/symmetric-groups/sign-and-alternating-group]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Chapter 6, in our own wording; proofs written out in steps. -->

In $S_n$, conjugation only renames the points, so conjugacy classes are cycle types; in $A_n$ a class may split in two, and counting classes shows $A_5$ is simple.

::: {#prp-conjugate-cycle .proposition name="Conjugating a cycle"}

For $\rho\in S_n$, $\rho\,(a_1\ a_2\ \cdots\ a_k)\,\rho^{-1}=(\rho(a_1)\ \rho(a_2)\ \cdots\ \rho(a_k))$.

:::

::: {.proof}

1. For the point $\rho(a_i)$: $\rho^{-1}$ sends it to $a_i$, the cycle sends this to $a_{i+1}$ (indices mod $k$), and $\rho$ sends that to $\rho(a_{i+1})$.

2. A point $y$ not of the form $\rho(a_i)$ has $\rho^{-1}(y)\notin\{a_i\}$, which the cycle fixes, so $y$ is fixed.

:::

::: {#thm-conjugacy-sn .theorem name="Conjugacy in $S_n$"}

Two elements of $S_n$ are conjugate if and only if they have the same cycle type.

:::

::: {.proof}

1. Write $\sigma=c_1\cdots c_\ell$ in disjoint cycles. Then $\rho\sigma\rho^{-1}=\prod\rho c_i\rho^{-1}$, a product of disjoint cycles of the same lengths by @prp-conjugate-cycle.

2. Conversely if $\sigma,\tau$ have the same cycle type, write both in disjoint cycles with the lengths matched, $\sigma=(a_1\cdots a_k)(a_{k+1}\cdots)\cdots$ and $\tau=(b_1\cdots b_k)(b_{k+1}\cdots)\cdots$ (fixed points as $1$-cycles). Define $\rho(a_i)=b_i$ for all $i$; this is a permutation and $\rho\sigma\rho^{-1}=\tau$.

:::

::: {#exm-conjugacy-s4 .example name="Conjugacy classes of $S_4$"}

| cycle type | example | size of class | size of centralizer | sign |
|---|---|---|---|---|
| $1^4$ | $e$ | 1 | 24 | $+$ |
| $2\,1^2$ | $(1\,2)$ | 6 | 4 | $-$ |
| $2^2$ | $(1\,2)(3\,4)$ | 3 | 8 | $+$ |
| $3\,1$ | $(1\,2\,3)$ | 8 | 3 | $+$ |
| $4$ | $(1\,2\,3\,4)$ | 6 | 4 | $-$ |

The sizes add up to $24$, and each centralizer has order $24/\text{class size}$ (@prp-conjugation-facts).

:::

::: {#exm-normal-subgroups-s4 .example name="Normal subgroups of $S_4$"}

A normal subgroup is a union of conjugacy classes containing $e$, with order dividing $24$. Sums of the class sizes $1,6,3,8,6$ that contain $1$ and divide $24$: $1$, $1+3=4$, $1+3+8=12$, $24$. The corresponding normal subgroups are $\{e\}$, $V_4$, $A_4$ and $S_4$, with quotients $S_4/V_4\cong S_3$ and $S_4/A_4\cong C_2$.

:::

::: {#fig-conjugacy-in-symmetric-groups-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (e) at (0,0) {$\{e\}$};
\node[box] (v) at (2,0.9) {$V_4$};
\node[box] (a) at (4,0) {$A_4$};
\node[box] (s) at (6,0) {$S_4$};
\draw[->, emph] (e)--(v); \draw[->, emph] (v)--(a); \draw[->, emph] (a)--(s);
\node[lab] at (3,-1) {order $1,\ 4,\ 12,\ 24$};
\end{tikzpicture}
\end{center}
```

The normal subgroups of $S_4$ form a chain.

:::

::: {#prp-split-classes .proposition name="Splitting of classes in $A_n$"}

Let $\sigma\in A_n$. Then $\operatorname{ccl}_{S_n}(\sigma)$ is either a single $A_n$-class (if some odd permutation commutes with $\sigma$), or the union of two $A_n$-classes of equal size (if no odd permutation commutes with $\sigma$; we say the class *splits*).

:::

::: {.proof}

1. $C_{A_n}(\sigma)=C_{S_n}(\sigma)\cap A_n$, which has index $1$ or $2$ in $C_{S_n}(\sigma)$ according to whether an odd element centralizes $\sigma$.

2. By orbit–stabilizer, $\dfrac{|\operatorname{ccl}_{S_n}(\sigma)|}{|\operatorname{ccl}_{A_n}(\sigma)|}=\dfrac{|S_n|/|C_{S_n}(\sigma)|}{|A_n|/|C_{A_n}(\sigma)|}=\dfrac{2\,|C_{A_n}(\sigma)|}{|C_{S_n}(\sigma)|}$.

3. If an odd permutation centralizes $\sigma$, then $|C_{A_n}(\sigma)|=\tfrac12|C_{S_n}(\sigma)|$ and the ratio is $1$: the two classes coincide.

4. If not, $C_{A_n}(\sigma)=C_{S_n}(\sigma)$ and the ratio is $2$. Then $\operatorname{ccl}_{A_n}(\sigma)\subseteq\operatorname{ccl}_{S_n}(\sigma)$ is half of it, and the other half is the $A_n$-class of $\tau\sigma\tau^{-1}$ for any odd $\tau$.

:::

::: {#exm-conjugacy-a5 .example name="Conjugacy classes of $A_5$"}

| cycle type | $\lvert\operatorname{ccl}_{S_5}\rvert$ | odd element in centralizer? | $A_5$-classes |
|---|---|---|---|
| $1^5$ | 1 | yes | 1 |
| $2^2\,1$ | 15 | yes, $(1\,2)$ | 15 |
| $3\,1^2$ | 20 | yes, $(4\,5)$ | 20 |
| $5$ | 24 | no | 12, 12 |

For a $5$-cycle $\sigma$, $|C_{S_5}(\sigma)|=120/24=5$ and $\langle\sigma\rangle\subseteq C_{S_5}(\sigma)$, so $C_{S_5}(\sigma)=\langle\sigma\rangle$ consists of even permutations; the class splits.

:::

::: {#thm-a5-simple .theorem name="$A_5$ is simple"}

$A_5$ has no normal subgroups other than $\{e\}$ and $A_5$.

:::

::: {.proof}

1. A normal subgroup $N$ is a union of $A_5$-classes (@prp-conjugation-facts applied inside $A_5$) containing $e$, and $|N|$ divides $60$.

2. The class sizes are $1,15,20,12,12$, so $|N|=1+$ a sum of a subset of $\{15,20,12,12\}$.

3. Subset sums give $|N|\in\{1,13,16,21,25,28,33,36,40,45,48,60\}$, and the only divisors of $60$ among them are $1$ and $60$.

4. Hence $N=\{e\}$ or $A_5$.

:::

In fact $A_n$ is simple for all $n\ge5$, a result proved in IB Groups, Rings and Modules.
