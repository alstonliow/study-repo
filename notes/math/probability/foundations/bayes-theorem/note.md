---
title: "Bayes' Theorem"
sources: [fit1058-cn-9.9, cs70-14.2, cs70-14.3.1]
requires: [math/probability/foundations/conditional-probability, math/discrete/sets/partitions]
aliases: [math/probability/bayes-theorem, math/probability/discrete/bayes-theorem]   # old ids (moved)
status: draft
---

<!-- Rewritten 2026-12-06 in review after CS 70 (Fall 2020) Note 14 §2–3, in our own words. FIT1058-only blocks removed with the owner's approval. -->

A test is positive for $90\%$ of the ill and $20\%$ of the healthy. We know $\Pr(\text{positive}\mid\text{ill})$, but a patient wants $\Pr(\text{ill}\mid\text{positive})$. Bayes' Theorem reverses the condition.

## Reversing a condition

<!-- Added 2026-11-15 from CN §9.9 (own wording and proof). -->

::: {#thm-bayes-two-events .theorem name="Bayes' Theorem, two events"}

If $\Pr(A) > 0$ and $\Pr(B) > 0$, then
$$\Pr(A\mid B) = \frac{\Pr(B\mid A)\Pr(A)}{\Pr(B)}.$$

:::

::: {.proof}

By @prp-multiplication-rule, $\Pr(A\cap B)$ equals both $\Pr(B)\Pr(A\mid B)$ and $\Pr(A)\Pr(B\mid A)$. Equate them and divide by $\Pr(B)$.

:::

## Total probability

$\Pr(B)$ is found by dividing into cases.

::: {#thm-law-of-total-probability .theorem name="Law of total probability"}

If $B_1,\dots,B_n$ partition $\Omega$ (@sec-math-discrete-sets-partitions) and each $\Pr(B_i)>0$, then
$$\Pr(A) = \sum_{i=1}^n \Pr(A\mid B_i)\Pr(B_i).$$

:::

::: {.proof}

1. $A$ is the disjoint union of the $A\cap B_i$, so $\Pr(A)=\sum_i\Pr(A\cap B_i)$ (@prp-events-1).

2. $\Pr(A\cap B_i)=\Pr(A\mid B_i)\Pr(B_i)$ by @prp-multiplication-rule.

:::

::: {#fig-bayes-theorem-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0,0) rectangle (6,2.6);
\draw (1.5,0) -- (1.5,2.6);
\node[lab] at (0.75,0.3) {$B_1$};
\draw (3,0) -- (3,2.6);
\node[lab] at (2.25,0.3) {$B_2$};
\draw (4.5,0) -- (4.5,2.6);
\node[lab] at (3.75,0.3) {$B_3$};
\node[lab] at (5.25,0.3) {$B_4$};
\draw[regionA] plot[smooth cycle] coordinates {(0.6,1.4) (2,2.3) (4,2.2) (5.4,1.5) (4.2,0.8) (2,0.9)};
\draw (1.5,0) -- (1.5,2.6);
\draw (3,0) -- (3,2.6);
\draw (4.5,0) -- (4.5,2.6);
\node[lab] at (3,1.55) {$A$};
\end{tikzpicture}
\end{center}
```

The events $B_1,\dots,B_4$ partition the sample space and cut $A$ into the disjoint pieces $A\cap B_i$; adding $\Pr(A\mid B_i)\Pr(B_i)$ over the pieces gives $\Pr(A)$

:::

Expanding the denominator by total probability gives the form used in practice.

::: {#thm-bayes-theorem .theorem name="Bayes' Theorem"}

With $B_1,\dots,B_n$ as above and $\Pr(A)>0$,
$$\Pr(B_j\mid A) = \frac{\Pr(A\mid B_j)\Pr(B_j)}{\sum_{i=1}^n \Pr(A\mid B_i)\Pr(B_i)}.$$

:::

::: {.proof}

$\Pr(B_j\mid A)=\Pr(A\cap B_j)/\Pr(A)=\Pr(A\mid B_j)\Pr(B_j)/\Pr(A)$; expand $\Pr(A)$ by @thm-law-of-total-probability.

:::

$\Pr(B_j)$ is the *prior*, before observing $A$; $\Pr(B_j\mid A)$ is the *posterior*. For the test above with $5\%$ ill, a positive result gives only $\frac9{47}\approx19\%$ (@exm-medical-test), because the healthy are so many more.
