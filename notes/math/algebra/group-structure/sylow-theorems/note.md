---
title: "The Sylow Theorems"
sources: [camib-grm-1]
requires: [math/algebra/group-actions/class-equation-and-p-groups]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 1.7, in our own wording; proofs written out in steps (existence by counting subsets, conjugacy by a fixed-point argument). -->

Lagrange's theorem restricts the orders of subgroups but does not promise that subgroups of each allowed order exist. Sylow's theorems give the answer for prime-power orders, and a strong grip on their number.

::: {#def-sylow-subgroup .definition name="Sylow $p$-subgroup"}

Let $|G|=p^am$ with $p\nmid m$. A subgroup $P\le G$ of order $p^a$ is a *Sylow $p$-subgroup*. Write $\operatorname{Syl}_p(G)$ for the set of them and $n_p=|\operatorname{Syl}_p(G)|$.

:::

::: {#thm-sylow .theorem name="Sylow theorems"}

Let $|G|=p^am$ with $p\nmid m$.

1. (Existence) $\operatorname{Syl}_p(G)\ne\varnothing$.
2. (Conjugacy) Any two Sylow $p$-subgroups are conjugate, and every $p$-subgroup lies in some Sylow $p$-subgroup.
3. (Counting) $n_p\equiv1\pmod p$, $n_p=|G:N_G(P)|$ divides $m$.

:::

::: {.proof}

1. *Existence.* Let $\Omega$ be the set of subsets of $G$ of size $p^a$, so
$$|\Omega|=\binom{p^am}{p^a}=\prod_{j=0}^{p^a-1}\frac{p^am-j}{p^a-j}.$$
The factor $j=0$ is $m$. For $0<j<p^a$ the numbers $p^am-j$ and $p^a-j$ have the same $p$-adic valuation as $j$. So $p\nmid|\Omega|$.

2. $G$ acts on $\Omega$ by left multiplication. Since $p\nmid|\Omega|$, some orbit has size prime to $p$; pick $S$ in it and let $H=\operatorname{Stab}(S)$. Then $|G|/|H|$ is prime to $p$, so $p^a$ divides $|H|$.

3. $H$ acts on $S$ by left multiplication, and $hs=s$ forces $h=e$, so $S$ is a union of right cosets $Hs$ of size $|H|$. Hence $|H|$ divides $|S|=p^a$. Together with step 2, $|H|=p^a$.

4. *Conjugacy.* Let $P$ be Sylow and $Q$ any $p$-subgroup. Let $Q$ act on $G/P$ by left multiplication. $|G/P|=m$ is prime to $p$, and orbits of the $p$-group $Q$ have size a power of $p$, so some orbit has size $1$: there is $gP$ with $qgP=gP$ for all $q\in Q$, i.e. $g^{-1}Qg\le P$. If $Q$ is also Sylow, $|g^{-1}Qg|=|P|$ forces $g^{-1}Qg=P$.

5. *Counting.* $G$ acts on $\operatorname{Syl}_p(G)$ by conjugation, transitively by step 4, so $n_p=|G:N_G(P)|$, which divides $|G:P|=m$ because $P\le N_G(P)$.

6. Let $P$ itself act on $\operatorname{Syl}_p(G)$ by conjugation. $P$ fixes $Q$ iff $P\le N_G(Q)$. In that case $P$ and $Q$ are both Sylow $p$-subgroups of $N_G(Q)$, where $Q$ is normal, so they are conjugate in $N_G(Q)$ by step 4, hence $P=Q$. So $P$ is the only fixed point, and the other orbits have size divisible by $p$: $n_p\equiv1\pmod p$.

:::

::: {#cor-sylow-normal .corollary name="Unique Sylow subgroups are normal"}

$n_p=1$ if and only if the Sylow $p$-subgroup is normal in $G$.

:::

::: {.proof}

Conjugates of a Sylow subgroup are Sylow subgroups, so $n_p=1$ means $gPg^{-1}=P$ for all $g$. Conversely, if $P\trianglelefteq G$, then all conjugates of $P$ equal $P$, and by conjugacy (@thm-sylow) all Sylow subgroups are conjugates of $P$.

:::

::: {#exm-sylow-s4-a5 .example name="Sylow subgroups of $S_4$ and $A_5$"}

In $S_4$ ($24=2^3\cdot3$): $n_3\in\{1,4\}$, and the four subgroups $\langle(abc)\rangle$ give $n_3=4$, with normaliser of order $6$; $n_2\in\{1,3\}$ and $n_2=3$ (the three dihedral subgroups $D_8$), each its own normaliser. In $A_5$ ($60=2^2\cdot3\cdot5$): $n_5=6$, $n_3=10$, $n_2=5$.

:::
