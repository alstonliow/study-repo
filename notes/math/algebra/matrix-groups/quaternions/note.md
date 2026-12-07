---
title: "The Quaternion Group and Groups of Order 8"
sources: [camia-groups-7]
requires: [math/algebra/matrix-groups/general-and-special-linear-groups, math/algebra/cosets-and-quotients/small-groups]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Chapter 7, in our own wording; the classification proof follows the notes' case analysis, written out in steps. -->

The quaternion group is the second non-abelian group of order $8$, next to $D_8$, and completes the list of groups of order $8$.

::: {#def-quaternion-group .definition name="Quaternion group"}

$Q_8=\{1,-1,i,-i,j,-j,k,-k\}$ with
$$i^2=j^2=k^2=-1,\qquad ij=k,\ jk=i,\ ki=j,\qquad ji=-k,\ kj=-i,\ ik=-j,$$
and $-1$ central with $(-1)^2=1$. It is realised as a subgroup of $\mathrm{SL}_2(\mathbb C)$ by
$$i=\begin{pmatrix}i&0\\0&-i\end{pmatrix},\quad j=\begin{pmatrix}0&1\\-1&0\end{pmatrix},\quad k=\begin{pmatrix}0&i\\i&0\end{pmatrix}.$$
Equivalently $Q_8=\langle a,b\mid a^4=e,\ b^2=a^2,\ bab^{-1}=a^{-1}\rangle$ with $a=i$, $b=j$.

:::

::: {#fig-quaternions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (m) at (0,0) {$-1$};
\node[small vertex] (o) at (3.2,0) {$1$};
\node[small vertex] (i) at (1.6,1.2) {$i$}; \node[small vertex] (mi) at (1.6,-1.2) {$-i$};
\node[small vertex] (j) at (1.6,2.6) {$j$}; \node[small vertex] (mj) at (1.6,-2.6) {$-j$};
\draw[->, emph] (o)--(i); \draw[->, emph] (i)--(m); \draw[->, emph] (m)--(mi); \draw[->, emph] (mi)--(o);
\draw[->, hl] (o) to[bend left=25] (j); \draw[->, hl] (j) to[bend left=25] (m); \draw[->, hl] (m) to[bend left=25] (mj); \draw[->, hl] (mj) to[bend left=25] (o);
\end{tikzpicture}
\end{center}
```

Left multiplication by $i$ (thin) and by $j$ (bold) permutes $Q_8$ in $4$-cycles; $ij=k=-ji$ is why $Q_8$ is non-abelian, and every element other than $\pm1$ has order $4$ and squares to $-1$.

:::

::: {#prp-q8-properties .proposition name="Properties of $Q_8$"}

$Q_8$ has order $8$, is non-abelian, its only element of order $2$ is $-1$, and all its subgroups are normal.

:::

::: {.proof}

1. Non-abelian: $ij=k\ne-k=ji$.

2. Orders: each of $\pm i,\pm j,\pm k$ has square $-1$, so order $4$; hence $-1$ is the only element of order $2$.

3. The subgroups are $\{1\}$, $\{\pm1\}$ (central), $\langle i\rangle,\langle j\rangle,\langle k\rangle$ (index $2$, so normal), and $Q_8$. All are normal.

:::

::: {#thm-groups-of-order-eight .theorem name="Groups of order 8"}

A group of order $8$ is isomorphic to exactly one of $C_8$, $C_4\times C_2$, $C_2\times C_2\times C_2$ (abelian), or $D_8$, $Q_8$ (non-abelian).

:::

::: {.proof}

1. If $G$ has an element of order $8$, then $G\cong C_8$.

2. If every non-identity element has order $2$, then $G$ is abelian (as in @thm-small-groups). Take $a\ne b$ non-trivial; $\langle a\rangle\cap\langle b\rangle=\{e\}$, so $\langle a,b\rangle=\langle a\rangle\times\langle b\rangle$ of order $4$ by @thm-direct-product-theorem. Take $c\notin\langle a,b\rangle$; likewise $\langle a,b,c\rangle\cong C_2^3$ has order $8$, so $G\cong C_2^3$.

3. Otherwise $G$ has an element $a$ of order $4$ but none of order $8$. $H=\langle a\rangle$ has index $2$, hence is normal; take $b\notin H$.

4. Since $G/H\cong C_2$, $b^2\in H$. If $b^2=a$ or $a^3$, then $b$ would have order $8$; so $b^2=e$ or $b^2=a^2$.

5. Normality gives $bab^{-1}=a^{\ell}$ for some $\ell$. Since $b^2\in\langle a\rangle$ commutes with $a$, $a=b^2ab^{-2}=b(a^{\ell})b^{-1}=a^{\ell^2}$, so $\ell^2\equiv1\pmod4$ and $\ell\equiv\pm1$.

6. If $\ell\equiv1$, then $ab=ba$ and $G$ is abelian: for $b^2=e$, $G\cong\langle a\rangle\times\langle b\rangle\cong C_4\times C_2$; for $b^2=a^2$, $(ba^{-1})^2=b^2a^{-2}=e$ and $G\cong\langle a\rangle\times\langle ba^{-1}\rangle\cong C_4\times C_2$.

7. If $\ell\equiv-1$, so $bab^{-1}=a^{-1}$: for $b^2=e$ the defining relations of $D_8$ hold, so $G\cong D_8$; for $b^2=a^2$ those of $Q_8$ hold, so $G\cong Q_8$.

8. The five groups are pairwise non-isomorphic (element orders and commutativity distinguish them).

:::
