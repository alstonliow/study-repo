---
title: "Events"
sources: [fit1058-cn-9.4, fit1058-cn-9.5, fit1058-cn-9.6, cs70-13.3.5, cs70-14.4.3]
requires: [math/probability/foundations/sample-spaces, math/combinatorics/foundations/inclusion-exclusion]
aliases: [math/probability/events, math/probability/discrete/events]   # old ids (moved)
status: draft
---

<!-- Rewritten 2026-12-06 in review after CS 70 (Fall 2020) Note 14 §4.3, in our own words. FIT1058-only blocks removed with the owner's approval. -->

We usually know the probabilities of simple events $A_i$ and want that of their union: if $A_i$ is "component $i$ fails", the union is "the system fails".

## Mutually exclusive events

::: {#def-mutually-exclusive .definition name="Mutually exclusive"}

Events $A,B$ are *mutually exclusive* if $A\cap B=\emptyset$.

:::

::: {#prp-events-1 .proposition}

If $A,B$ are mutually exclusive, then $\Pr(A\cup B)=\Pr(A)+\Pr(B)$.

:::

::: {.proof}

No sample point lies in both, so the sum over $A\cup B$ splits:
$$\Pr(A\cup B)=\sum_{\omega\in A\cup B}\Pr(\omega)=\sum_{\omega\in A}\Pr(\omega)+\sum_{\omega\in B}\Pr(\omega)=\Pr(A)+\Pr(B).$$

:::

## Operations on events

It is often easier to count the outcomes where something does *not* happen (@exm-balls-and-bins).

::: {#prp-complement .proposition name="Complement"}

$\Pr(\overline{A}) = 1-\Pr(A)$.

:::

::: {.proof}

$A,\overline A$ are mutually exclusive with union $\Omega$, so $\Pr(A)+\Pr(\overline A)=\Pr(\Omega)=1$.

:::

## Inclusion-Exclusion for probabilities

A casino game: name a number, throw three dice, win if it shows at least once. The casino claims $\frac16+\frac16+\frac16=\frac12$, but with seven dice the same sum exceeds $1$. Overlapping events are counted twice; the true value is $\frac{91}{216}\approx0.42$ (@exm-three-dice-game).

::: {#prp-events-1-2 .proposition}

$\Pr(A\cup B) = \Pr(A)+\Pr(B)-\Pr(A\cap B)$.

:::

::: {.proof}

1. $\Pr(A)+\Pr(B)$ adds $\Pr(\omega)$ once for each $\omega$ in exactly one of $A,B$ and twice for each $\omega\in A\cap B$.

2. Subtracting $\Pr(A\cap B)$ leaves each $\omega\in A\cup B$ counted once, which is $\Pr(A\cup B)$.

:::

::: {#thm-general-case .theorem name="General case" generalizes="thm-inclusion-exclusion"}

$$\Pr\left(\bigcup_{i=1}^n A_i\right) = \sum_{k=1}^n (-1)^{k+1}\sum_{i_1<\cdots<i_k} \Pr(A_{i_1}\cap\cdots\cap A_{i_k}).$$

:::

::: {#fig-events-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (-2.2,-2.0) rectangle (2.2,1.9);
\draw[tintA] (-0.55,0.35) circle (1.05);
\draw[tintB] (0.55,0.35) circle (1.05);
\draw[tintC] (0,-0.6) circle (1.05);
\draw (-0.55,0.35) circle (1.05) (0.55,0.35) circle (1.05) (0,-0.6) circle (1.05);
\node[lab] at (-1.1,0.9) {$A_1$};
\node[lab] at (1.1,0.9) {$A_2$};
\node[lab] at (0,-1.35) {$A_3$};
\node[lab, tick] at (0,0.05) {$+3-3+1$};
\end{tikzpicture}
\end{center}
```

Inclusion–exclusion for three events: a point in all three is counted $3$ times by the single terms, removed $3$ times by the pairs and added back once by the triple, so it counts exactly once

:::

The counting proof (@sec-math-combinatorics-foundations-inclusion-exclusion) shows that each point of the union is counted exactly once; weight each point by $\Pr(\omega)$ instead of $1$.

## The union bound

Inclusion-exclusion needs all $2^n-1$ intersections. Keeping only the first term gives an upper bound, exact for mutually exclusive events.

::: {#thm-union-bound .theorem name="Union bound"}

For any events $A_1,\dots,A_n$,
$$\Pr(A_1\cup\cdots\cup A_n)\le\Pr(A_1)+\cdots+\Pr(A_n),$$
with equality when the events are pairwise mutually exclusive.

:::

::: {.proof}

1. For two events, $\Pr(A\cup B)=\Pr(A)+\Pr(B)-\Pr(A\cap B)\le\Pr(A)+\Pr(B)$ by @prp-events-1-2.

2. For $n\ge2$, apply step 1 to $A=A_1\cup\cdots\cup A_{n-1}$, $B=A_n$, then induction:
   $$\Pr(A_1\cup\cdots\cup A_n)\le\Pr(A_1\cup\cdots\cup A_{n-1})+\Pr(A_n)\le\sum_{i=1}^{n}\Pr(A_i).$$

3. For pairwise mutually exclusive events $A\cap B=\emptyset$, so every step is an equality (@prp-events-1).

:::

To show that "something goes wrong somewhere" is unlikely, it suffices that each single thing rarely goes wrong. This is a basic tool for randomized algorithms (@sec-math-probability-limit-theorems-hashing-and-load-balancing).
