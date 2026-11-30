---
title: "Plünnecke's Inequality"
sources: [mit18225-7.3]
requires: [math/combinatorics/additive-structure/ruzsa-triangle-inequality]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 7.3, in our own wording; proofs written out in steps (Petridis's proof). Exercises (sums versus differences, Loomis–Whitney for sumsets) are not included. -->

::: {#thm-plunnecke .theorem name="Plünnecke's inequality"}

If $A,B$ are finite subsets of an abelian group with $|A+B|\le K|A|$, then $|mB-nB|\le K^{m+n}|A|$ for all integers $m,n\ge0$. In particular $|A+A|\le K|A|$ implies $|mA-nA|\le K^{m+n}|A|$.

:::

::: {#lem-expansion-ratio .lemma name="Expansion ratio lemma"}

Let $X,B$ be finite, $|X|>0$, with $\frac{|Y+B|}{|Y|}\ge\frac{|X+B|}{|X|}$ for every nonempty $Y\subseteq X$. Then for every nonempty finite $C$, $\frac{|X+C+B|}{|X+C|}\le\frac{|X+B|}{|X|}$.

:::

::: {.proof}

1. Induct on $|C|$. For $|C|=1$, $X+C$ is a translate of $X$ and the claim is an equality.

2. Assume it for $C$ and add $c\notin C$. Writing $\rho=|X+B|/|X|$, it suffices to show $|(X+c+B)\setminus(X+C+B)|\le\rho\,|(X+c)\setminus(X+C)|$ (the new elements in the numerator against the denominator).

3. Let $Y=\{x\in X:x+c+B\subseteq X+C+B\}$. Then $(X+c+B)\setminus(X+C+B)\subseteq(X\setminus Y+c)+B$ has size at most $|X+B|-|Y+B|$. Also if $x\in X$ with $x+c\in X+C$ then $x\in Y$, so $|(X+c)\setminus(X+C)|\ge|X|-|Y|$.

4. It remains to see $|X+B|-|Y+B|\le\rho(|X|-|Y|)$, i.e. $|Y+B|\ge\rho|Y|$, which is the hypothesis on $X$. $\blacksquare$

:::

::: {.proof name="Proof of @thm-plunnecke"}

1. Choose $X\subseteq A$ nonempty minimising $|X+B|/|X|$. Then the hypothesis of @lem-expansion-ratio holds, and $\frac{|X+B|}{|X|}\le\frac{|A+B|}{|A|}\le K$.

2. Applying the lemma with $C=nB$ gives $|X+(n+1)B|\le K|X+nB|$, so by induction $|X+nB|\le K^n|X|$ for all $n$.

3. By the Ruzsa triangle inequality in the form $|X||mB-nB|\le|X+mB||X+nB|$ (@thm-ruzsa-triangle with signs adjusted), $|mB-nB|\le K^{m+n}|X|\le K^{m+n}|A|$. $\blacksquare$

:::

::: {#cor-ruzsa-plus-triangle .corollary name="A second triangle inequality"}

For finite $A,B,C$ in an abelian group, $|A||B+C|\le|A+B||A+C|$.

:::

::: {.proof}

Choose $X\subseteq A$ minimising $|X+B|/|X|$. Then $|B+C|\le|X+B+C|\le\frac{|X+B|}{|X|}|X+C|\le\frac{|A+B|}{|A|}|A+C|$, using @lem-expansion-ratio with the set $X$ and $C$ in the middle step. $\blacksquare$

:::

::: {#rmk-plunnecke-history .remark name="History"}

Plünnecke (1970) used graph theory; Ruzsa (1989) simplified it and added differences, via layered commutative graphs and Menger's theorem. Petridis (2012) found the short argument above. The inequality is sometimes called Plünnecke–Ruzsa.

:::

::: {#fig-plunnecke-inequality-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \y/\l in {0/{$X$},1.3/{$X+B$},2.6/{$X+2B$}}{\draw[regionA] (-1.4+\y*0.15,\y) rectangle (1.4-\y*0.15+\y*0.5,\y+0.6); \node[tick] at (2.8,\y+0.3) {\l};}
\draw[->,emph] (0,0.7)--(0,1.2); \draw[->,emph] (0,2.0)--(0,2.5);
\node[tick] at (0.5,1.0) {$\le K$}; \node[tick] at (0.5,2.3) {$\le K$};
\end{tikzpicture}
\end{center}
```

For a set $X$ of minimum expansion ratio, each further sum with $B$ expands by at most the factor $K$.

:::
