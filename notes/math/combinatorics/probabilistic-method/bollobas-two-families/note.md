---
title: "Bollobás' Two Families Theorem"
sources: [mit18226-1, mit18226f22-1]
requires: [math/combinatorics/probabilistic-method/lym-inequality]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 1, Section 1.2, in our own wording; proofs written out in steps. -->

::: {#thm-bollobas-two-families .theorem name="Bollobás' two families theorem (1965)"}

Let $A_1,\dots,A_m$ and $B_1,\dots,B_m$ be finite sets with $A_i\cap B_i=\emptyset$ for all $i$ and $A_i\cap B_j\ne\emptyset$ for all $i\ne j$. Then
$$
\sum_{i=1}^m\binom{|A_i|+|B_i|}{|A_i|}^{-1}\le1.
$$
In particular, if $|A_i|=r$ and $|B_i|=s$ for all $i$, then $m\le\binom{r+s}r$.

:::

::: {.proof}

1. Let $U=\bigcup_i(A_i\cup B_i)$ and choose a uniformly random linear order of $U$.

2. Let $E_i$ be the event that every element of $A_i$ precedes every element of $B_i$. The $|A_i|+|B_i|$ elements of $A_i\cup B_i$ are in uniformly random relative order, and $E_i$ asks for the $|A_i|$-set $A_i$ to come first, so $\Pr(E_i)=\binom{|A_i|+|B_i|}{|A_i|}^{-1}$.

3. The events are disjoint. Suppose $E_i$ and $E_j$ occur with $i\ne j$, and let $x$ be the last element of $A_i$ and $y$ the last element of $A_j$. By symmetry assume $x\le y$ in the order. Since $A_i\cap B_j\ne\emptyset$, some element $z\in A_i\cap B_j$ exists. Then $z\le x\le y$ in the order, while $E_j$ requires $y<z$ for all $z\in B_j$. This contradiction shows that $E_i$ and $E_j$ cannot both hold.

4. Hence $\sum_i\Pr(E_i)\le1$. For the uniform case each term is $\binom{r+s}r^{-1}$, so $m\le\binom{r+s}r$. $\blacksquare$

:::

::: {#rmk-bollobas-two-families-1 .remark name="Sharpness and LYM"}

The bound $\binom{r+s}r$ is sharp: take all $r$-subsets $A$ of $[r+s]$ and $B=[r+s]\setminus A$. Conversely, an antichain $\{A_i\}$ in $2^{[n]}$ with $B_i=[n]\setminus A_i$ satisfies the hypothesis, so @thm-bollobas-two-families implies the LYM inequality (@thm-lym-inequality).

:::

::: {#exm-tau-critical .example name="Critical hypergraphs"}

A family $\mathcal F$ of sets has *transversal number* $\tau(\mathcal F)$, the size of a smallest set meeting every member, and is $\tau$-critical if deleting any member lowers $\tau$. If $\mathcal F=\{A_1,\dots,A_m\}$ is $r$-uniform, $\tau$-critical with $\tau(\mathcal F)=s+1$, choose for each $i$ an $s$-element transversal $B_i$ of $\mathcal F\setminus\{A_i\}$. Then $B_i\cap A_i=\emptyset$ (otherwise $B_i$ would be a transversal of $\mathcal F$ of size $s$) and $B_i\cap A_j\ne\emptyset$ for $j\ne i$, so $m\le\binom{r+s}r$. The family $\binom{[r+s]}r$ shows this is attained.

:::

::: {#fig-bollobas-two-families-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[box] (0,0) rectangle (3,0.6);
\draw[hl box] (0,0) rectangle (1.2,0.6);
\node at (0.6,0.3) {$A_i$};
\node at (2.1,0.3) {$B_i$};
\node[lab] at (1.5,-0.5) {$A_i\cap B_i=\emptyset$, $A_i$ before $B_i$};
\end{tikzpicture}
\end{center}
```

Event $E_i$ in a random order: the elements of $A_i$ come before those of $B_i$.

:::
