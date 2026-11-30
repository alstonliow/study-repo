---
title: "The Ruzsa Covering Lemma"
sources: [mit18225-7.4]
requires: [math/combinatorics/additive-structure/ruzsa-triangle-inequality]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 7.4, in our own wording; proofs written out in steps. Chang's covering lemma (exercise) is not included. -->

::: {#thm-ruzsa-covering .theorem name="Ruzsa covering lemma"}

Let $X,B$ be finite subsets of an abelian group with $|X+B|\le K|B|$. Then there is $T\subseteq X$ with $|T|\le K$ and $X\subseteq T+B-B$.

:::

::: {.proof}

1. Let $T\subseteq X$ be maximal such that the translates $t+B$, $t\in T$, are pairwise disjoint.

2. Then $|T||B|=|T+B|\le|X+B|\le K|B|$, so $|T|\le K$.

3. For $x\in X$, maximality gives $t\in T$ with $(t+B)\cap(x+B)\ne\emptyset$, i.e. $t+b=x+b'$, so $x=t+b-b'\in T+B-B$. $\blacksquare$

:::

::: {#rmk-covering-geometric .remark name="Geometric picture"}

If $B$ is a unit ball in $\mathbb R^n$ and cardinality is volume: take a maximal family of disjoint unit balls centred in $X$ and double their radii (replace $B$ by $B-B$); the doubled balls cover $X$, since otherwise another ball could be added. This is the same idea as Vitali's covering lemma.

:::

::: {#fig-ruzsa-covering-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \x/\y in {0/0,1.8/0.3,0.6/1.7,2.3/1.9}{\draw[faint] (\x,\y) circle (0.8); \node[hl dot] at (\x,\y) {};}
\foreach \x/\y in {1.0/0.9,1.2/-0.2,2.9/1.0}{\node[dot] at (\x,\y) {};}
\foreach \x/\y in {0/0,1.8/0.3,0.6/1.7,2.3/1.9}{\draw[hl] (\x,\y) circle (1.6);}
\end{tikzpicture}
\end{center}
```

Disjoint small balls (thin) around the points of $T$; the balls of double radius (thick) cover every point of $X$.

:::
