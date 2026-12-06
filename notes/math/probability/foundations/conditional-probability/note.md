---
title: "Independence and Conditional Probability"
sources: [fit1058-cn-9.7, fit1058-cn-9.8, cs70-13.3.7, cs70-14.1, cs70-14.4]
requires: [math/probability/foundations/events]
aliases: [math/probability/conditional-probability, math/probability/discrete/conditional-probability]   # old ids (moved)
status: draft
---

<!-- Rewritten 2026-12-06 in review after CS 70 (Fall 2020) Note 14 §1, §4.1–4.2, in our own words. FIT1058-only blocks removed with the owner's approval. -->

After ten tails, a fair coin still shows heads with probability $\frac12$. After ten red cards, the next card is red with probability $\frac{16}{42}$: what we have seen changes the odds.

## Conditional probability

Given that $B$ happened, only the points of $B$ remain. Their probabilities add up to $\Pr(B)$, so we rescale each by $1/\Pr(B)$; then $A$ has probability $\sum_{\omega\in A\cap B}\Pr(\omega)/\Pr(B)$.

::: {#def-conditional-probability .definition name="Conditional probability"}

For $\Pr(B)>0$, the probability of $A$ *given* $B$ is
$$\Pr(A\mid B) = \frac{\Pr(A\cap B)}{\Pr(B)}.$$

:::

::: {#fig-conditional-probability-1}

```{=latex}
\begin{tikzpicture}
  \draw (-1.7,-1.55) rectangle (3.0,1.6);
  \node[anchor=north west] at (-1.7,1.6) {$\Omega$};
  \fill[accentSoft] (1.3,0) circle (1.2);
  \fill[tintA] (0,0) circle (1.2);
  \begin{scope}
    \clip (0,0) circle (1.2);
    \fill[accentLight] (1.3,0) circle (1.2);
  \end{scope}
  \draw (0,0) circle (1.2);
  \draw[accent, bold] (1.3,0) circle (1.2);
  \node at (-0.6,0) {$A$}; \node at (1.95,0) {$B$};
  \node[note] at (0.65,0) {$A\cap B$};
\end{tikzpicture}
```

Conditioning on $B$: $B$ (outlined) becomes the new sample space, and $\Pr(A\mid B)$ is the share of $B$ taken up by $A\cap B$

:::

## Independent events

::: {#def-independent .definition name="Independent"}

Events $A,B$ are *independent* if $\Pr(A\cap B) = \Pr(A)\cdot\Pr(B)$.

:::

::: {#prp-independence-restated .proposition name="Independence restated"}

If $\Pr(B)>0$, then $A,B$ are independent if and only if $\Pr(A\mid B)=\Pr(A)$.

:::

::: {.proof}

Multiplying by $\Pr(B)>0$:
$$\Pr(A\mid B)=\Pr(A)\iff\frac{\Pr(A\cap B)}{\Pr(B)}=\Pr(A)\iff\Pr(A\cap B)=\Pr(A)\Pr(B).$$

:::

Independent means that learning $B$ does not change the probability of $A$, and the relation is symmetric: if also $\Pr(A)>0$, then $\Pr(B\mid A)=\Pr(B)$. It is not the same as mutually exclusive: if $\Pr(A),\Pr(B)>0$ and $A\cap B=\emptyset$, learning $B$ rules $A$ out.

Independence of each pair is not enough for three or more events (@exm-pairwise-not-mutual).

::: {#def-mutual-independence-events .definition name="Mutual independence, $n$ events"}

$A_1,\dots,A_n$ are *mutually independent* if for every subset $\{i_1,\dots,i_k\}\subseteq\{1,\dots,n\}$ with $k\ge2$,
$$\Pr(A_{i_1}\cap\cdots\cap A_{i_k}) = \Pr(A_{i_1})\cdots\Pr(A_{i_k}).$$

:::

::: {#prp-mutual-independence-complements .proposition name="Mutual independence with complements"}

$A_1,\dots,A_n$ are mutually independent exactly when
$$\Pr(B_1\cap\cdots\cap B_n)=\Pr(B_1)\cdots\Pr(B_n)$$
for every choice of $B_i\in\{A_i,\overline{A_i}\}$. Proving the equivalence is an exercise.

:::

## Intersections of events

Without independence, the definition read backwards still turns an intersection into a product.

::: {#prp-multiplication-rule .proposition name="Multiplication rule"}

If $\Pr(B)>0$, then $\Pr(A\cap B) = \Pr(B)\,\Pr(A\mid B)$.

:::

::: {.proof}

Multiply @def-conditional-probability by $\Pr(B)$.

:::

::: {#thm-chain-rule .theorem name="Product rule (chain rule)"}

If $\Pr(A_1\cap\cdots\cap A_{n-1})>0$, then
$$\Pr(A_1\cap\cdots\cap A_n)=\Pr(A_1)\,\Pr(A_2\mid A_1)\cdots\Pr(A_n\mid A_1\cap\cdots\cap A_{n-1}).$$

:::

::: {.proof}

1. Each $A_1\cap\cdots\cap A_j$ ($j<n$) contains $C=A_1\cap\cdots\cap A_{n-1}$, so it has probability at least $\Pr(C)>0$ and every factor is defined.

2. For $n=1$ both sides are $\Pr(A_1)$. For $n\ge2$, @prp-multiplication-rule gives $\Pr(A_1\cap\cdots\cap A_n)=\Pr(C)\,\Pr(A_n\mid C)$; expand $\Pr(C)$ by induction.

:::

The rule fits experiments done in stages, such as dealing cards (@exm-flush-product-rule). Multiplying unconditional probabilities instead is wrong unless the stages are independent (@exm-monty-hall).
