---
title: "Freiman Homomorphisms"
sources: [mit18225-7.6]
requires: [math/combinatorics/additive-structure/small-doubling-and-freiman]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 7.6, in our own wording; proofs written out in steps. -->

::: {#def-freiman-homomorphism .definition name="Freiman homomorphism"}

For $A,B$ in (possibly different) abelian groups and $s\ge2$, a map $\phi:A\to B$ is a *Freiman $s$-homomorphism* if $\phi(a_1)+\dots+\phi(a_s)=\phi(a_1')+\dots+\phi(a_s')$ whenever $a_1+\dots+a_s=a_1'+\dots+a_s'$ in $A$. It is a *Freiman $s$-isomorphism* if it is a bijection and both $\phi,\phi^{-1}$ are Freiman $s$-homomorphisms. Compositions of Freiman $s$-homomorphisms (isomorphisms) are again so, and every Freiman $(s+1)$-homomorphism is a Freiman $s$-homomorphism (put $a_{s+1}=a'_{s+1}$).

:::

::: {#exm-freiman-homomorphisms .example name="Examples"}

1. Every group homomorphism is a Freiman homomorphism of every order.

2. A *Sidon set* (no nontrivial solution to $a+b=c+d$): every map from it is a Freiman $2$-homomorphism.

3. The embedding $\{0,1\}^n\to(\mathbb Z/2)^n$ is a bijective homomorphism of every order but not a Freiman $2$-isomorphism, since $1+1=0+0\pmod2$.

4. $[N]\to\mathbb Z/N\mathbb Z$ is a homomorphism of every order but not a $2$-isomorphism; restricted to integers below $N/s$ it is a Freiman $s$-isomorphism onto its image.

:::

::: {#prp-small-diameter .proposition name="Small diameter sets"}

If $A\subseteq\mathbb Z$ has diameter $<N/s$ then $A$ is Freiman $s$-isomorphic to its image in $\mathbb Z/N\mathbb Z$.

:::

::: {.proof}

1. Reduction mod $N$ is a group homomorphism, hence a Freiman $s$-homomorphism.

2. If $a_1+\dots+a_s\equiv a_1'+\dots+a_s'\pmod N$ for $a_i,a_i'\in A$, the integer $(a_1-a_1')+\dots+(a_s-a_s')$ has absolute value $<s\cdot N/s=N$ and is divisible by $N$, so it is $0$. Thus the inverse of reduction is a Freiman $s$-homomorphism. $\blacksquare$

:::

::: {#fig-freiman-homomorphisms-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0)--(6,0);
\foreach \x in {0.3,0.9,1.5,2.1,2.7}{\node[dot] at (\x,0) {};}
\foreach \x in {0.5,1.1,1.7,2.3,2.9}{\node[hollow dot] at (\x+3,0) {};}
\draw[->,emph] (3.0,0.5) to[bend left] (3.6,0.5);
\node[tick] at (1.5,-0.5) {$A$}; \node[tick] at (4.5,-0.5) {$B$};
\node[tick] at (3,-1.1) {same solutions of $w+x=y+z$: Freiman $2$-isomorphic};
\end{tikzpicture}
\end{center}
```

Two sets are additively the same if a bijection preserves all solutions of the sum equations.

:::
