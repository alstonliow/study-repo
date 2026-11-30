---
title: "Up and Down Operators and Differential Posets"
sources: [mit18212-18, mit18212-19]
requires: [math/combinatorics/posets-and-lattices/lattices, math/combinatorics/young-tableaux/schensted-correspondence]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 18-19, in our own wording; proofs written out in steps. -->

::: {#def-up-down .definition name="Up and down operators"}

Let $Y_n$ be the set of Young diagrams with $n$ boxes and $\mathbb R[Y]=\bigoplus_n\mathbb R[Y_n]$ the vector space with the diagrams as basis. Define linear operators
$$
U\lambda=\sum_{\mu\gtrdot\lambda}\mu,\qquad D\mu=\sum_{\lambda\lessdot\mu}\lambda,
$$
adding, respectively removing, one box in all possible ways.

:::

::: {#fig-differential-posets-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (e) at (0,0.0) {\tiny $\emptyset$};
\node[small vertex] (p1) at (0,1.1) {\tiny $1$};
\node[small vertex] (p2) at (-1.2,2.2) {\tiny $2$};
\node[small vertex] (p11) at (1.2,2.2) {\tiny $11$};
\node[small vertex] (p3) at (-2.4,3.30) {\tiny $3$};
\node[small vertex] (p21) at (0,3.30) {\tiny $21$};
\node[small vertex] (p111) at (2.4,3.30) {\tiny $111$};
\draw (e)--(p1); \draw (p1)--(p2); \draw (p1)--(p11); \draw (p2)--(p3); \draw (p2)--(p21); \draw (p11)--(p21); \draw (p11)--(p111);
\end{tikzpicture}
\end{center}
```

The bottom four ranks of Young's lattice (partitions written by their rows). Each diagram covers one fewer element than covers it; for example $(2,1)$ covers $(2),(1,1)$ and is covered by $3$ diagrams.

:::

::: {#prp-syt-paths .proposition name="Tableaux are chains from the empty diagram"}

A standard Young tableau of shape $\lambda$ is a saturated chain $\emptyset=\lambda^0\lessdot\lambda^1\lessdot\dots\lessdot\lambda^n=\lambda$ in $Y$ (the entry $k$ is in the box $\lambda^k\setminus\lambda^{k-1}$). So $f^\lambda$ is the coefficient of $\lambda$ in $U^n\emptyset$, and $\sum_\lambda(f^\lambda)^2$ is the coefficient of $\emptyset$ in $D^nU^n\emptyset$.

:::

::: {#lem-du-ud .lemma name="The key identity"}

$DU-UD=I$ on $\mathbb R[Y]$.

:::

::: {.proof}

1. Consider the coefficient of $\mu$ in $DU\lambda$ and in $UD\lambda$ for $\mu\ne\lambda$. A path from $\lambda$ to $\mu$ adds a box $a$ and removes a different box $r$. Add-then-remove and remove-then-add are both possible exactly when $\mu=\lambda\cup\{a\}\setminus\{r\}$ is a diagram with $a\notin\lambda$, $r\in\lambda$, so the coefficients agree and cancel in $DU-UD$.

2. For $\mu=\lambda$ the coefficient in $DU\lambda$ is the number of addable boxes and in $UD\lambda$ the number of removable boxes. By @prp-lattice-diamonds the difference is $1$. $\blacksquare$

:::

::: {#def-differential-poset .definition name="Differential poset (Stanley)"}

A *differential poset* is a locally finite ranked poset with a unique minimal element $\hat0$ whose operators $U,D$ (defined as for $Y$) satisfy $DU-UD=I$. Equivalently: every element is covered by exactly one more element than it covers, and two different elements of the same rank are covered by the same number of common elements as they cover.

:::

::: {#thm-du-n .theorem name="Counting up-down walks (Stanley)"}

In a differential poset, $D^nU^n\hat0=n!\,\hat0$. In particular $\sum_{\lambda\vdash n}(f^\lambda)^2=n!$ (@cor-frobenius-young).

:::

::: {.proof}

1. First, $DU^n=nU^{n-1}+U^nD$ by induction on $n$: for $n=1$ it is $DU=I+UD$, and $DU^{n+1}=(DU^n)U=(nU^{n-1}+U^nD)U=nU^n+U^n(I+UD)=(n+1)U^n+U^{n+1}D$.

2. Hence $D^nU^n\hat0=D^{n-1}(DU^n\hat0)=D^{n-1}(nU^{n-1}\hat0+U^nD\hat0)=nD^{n-1}U^{n-1}\hat0$, because $D\hat0=0$.

3. By induction $D^nU^n\hat0=n!\,\hat0$. $\blacksquare$

:::

::: {#exm-fibonacci-lattice .example name="The Fibonacci lattice"}

Young's lattice is not the only differential poset. Build one rank at a time: from the graph between ranks $n-1$ and $n$, mirror it over rank $n$ to obtain the covering relations between ranks $n$ and $n+1$ and then add one new element above each element of rank $n$. The rank numbers are the Fibonacci numbers $1,1,2,3,5,8,\dots$, and the result is a lattice, the *Fibonacci lattice*. Young's lattice has rank numbers $1,1,2,3,5,7,\dots$ (partition numbers).

:::

::: {#thm-words-rooks .theorem name="Words in U and D"}

Let $W$ be a word with $n$ letters $U$ and $n$ letters $D$, read as the composition of operators (the rightmost letter acts first). In a differential poset $W\hat0=c\,\hat0$, where $c$ is the number of ways to match every letter $D$ with a distinct letter $U$ standing to its right.

:::

::: {.proof}

1. Move each $D$ to the right using $DU=UD+I$. Each step either exchanges $D$ and $U$ (the two letters "pass") or deletes both letters (they "collide").

2. At the end every $D$ stands to the right of all remaining $U$ and acts on $\hat0$, which gives $0$ unless no $D$ remains. So only the terms where every $D$ has collided with a $U$ that was initially to its right survive, each with coefficient $1$ and result $\hat0$.

3. The surviving terms correspond to the matchings of the statement. $\blacksquare$

:::

::: {#exm-words-ddudu .example name="The word DDUDUU"}

The letters $D$ at positions $1,2,4$ must be matched with the letters $U$ at positions $3,5,6$ to their right. The $D$ at position $4$ has two choices ($5$ or $6$), then the two others can be matched in $2$ ways, so $DDUDUU\hat0=4\hat0$. For $DDUU$ there are $2=2!$ matchings, as in @thm-du-n.

:::
