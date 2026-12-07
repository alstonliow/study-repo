---
title: "Groups of Small Order"
sources: [camia-groups-3]
requires: [math/algebra/cosets-and-quotients/lagrange-theorem, math/algebra/group-basics/direct-products]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Section 3.1, in our own wording; the order-$6$ proof is ours; proofs written out in steps. -->

Lagrange's theorem leaves very little room for groups of small order, and one can list them all up to isomorphism.

::: {#thm-small-groups .theorem name="Groups of order at most $7$"}

Up to isomorphism: the groups of prime order $p\in\{2,3,5,7\}$ are $C_p$; the groups of order $4$ are $C_4$ and $C_2\times C_2$; the groups of order $6$ are $C_6$ and $D_6\cong S_3$. (Order $8$ is treated in @thm-groups-of-order-eight, order $1$ is trivial.)

:::

::: {.proof}

1. Prime order: @cor-lagrange-consequences gives $G\cong C_p$.

2. Order $4$: if some element has order $4$, then $G\cong C_4$. Otherwise every non-identity element has order $2$ (orders divide $4$), and then $ab=(ab)^{-1}=b^{-1}a^{-1}=ba$, so $G$ is abelian. For $a\ne b$ non-identity, $H=\langle a\rangle$, $K=\langle b\rangle$ satisfy $H\cap K=\{e\}$, $|H||K|=4$, so $G\cong C_2\times C_2$ by @thm-direct-product-theorem.

3. Order $6$: first, if all non-identity elements had order $2$, $G$ would be abelian as above, and for $a\ne b$ the set $\{e,a,b,ab\}$ would be a subgroup of order $4\nmid6$; so some element has order $3$ or $6$. If an element has order $6$, $G\cong C_6$.

4. Otherwise take $a$ of order $3$, $H=\langle a\rangle$ of index $2$, and $b\notin H$. Then $G=H\sqcup bH$. We have $b^2\in H$: otherwise $b^2\in bH$, giving $b\in H$.

5. $b$ cannot have order $3$ (then $b=(b^2)^{-1}\in H$) nor $6$, so $b$ has order $2$.

6. $bab^{-1}$ has order $3$ and is not in $bH$ (else $ab^{-1}\in H$, so $b\in H$), so $bab^{-1}\in H$ and equals $a$ or $a^{-1}$.

7. If $bab^{-1}=a$, then $G$ is abelian and $ab$ has order $6$, contradicting the assumption. So $bab^{-1}=a^{-1}$, and $G$ satisfies the defining relations of $D_6$ with $|G|=6$, so $G\cong D_6$ (@prp-dihedral-structure).

:::

::: {#fig-small-groups-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (c1) at (0,0) {$1$};
\node[box] (c2) at (1.6,0) {$C_2$};
\node[box] (c3) at (3.2,0) {$C_3$};
\node[box] (c4) at (4.8,0.5) {$C_4$};
\node[box] (v4) at (4.8,-0.5) {$C_2\times C_2$};
\node[box] (c5) at (6.8,0) {$C_5$};
\node[box] (c6) at (8.6,0.5) {$C_6$};
\node[box] (d6) at (8.6,-0.5) {$D_6$};
\node[box] (c7) at (10.4,0) {$C_7$};
\foreach \x/\n in {0/1,1.6/2,3.2/3,4.8/4,6.8/5,8.6/6,10.4/7}{\node[lab] at (\x,-1.3) {order \n};}
\end{tikzpicture}
\end{center}
```

All groups of order at most $7$; the only non-cyclic ones are $C_2\times C_2$ and $D_6\cong S_3$, and only $D_6$ is non-abelian.

:::

::: {#exm-a4-no-order-six .example name="$A_4$ has no subgroup of order $6$"}

Suppose $H\le A_4$ with $|H|=6$, so $|A_4:H|=2$. For $g\in A_4$, either $g\in H$ or $g\notin H$; in the second case $gH\ne H$ and the two left cosets are $H$ and $gH$, so $g^2\in H$ (else $g^2\in gH$, giving $g\in H$). Hence $g^2\in H$ for every $g\in A_4$. Every $3$-cycle $c$ equals $(c^2)^2$, so lies in $H$. The $3$-cycles generate $A_4$ (@prp-alternating-generators), so $H=A_4$, a contradiction.

:::
