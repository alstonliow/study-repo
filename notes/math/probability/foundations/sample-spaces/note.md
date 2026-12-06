---
title: "Probability and Sample Spaces"
sources: [fit1058-cn-9.1, fit1058-cn-9.2, fit1058-cn-9.3, cs70-13.3.3, cs70-13.3.4, mit6041-1]
requires: [math/combinatorics/foundations/sum-and-product-rules, math/calculus/single-variable/limits/sums-and-series]
aliases: [math/probability/sample-spaces, math/probability/discrete/sample-spaces]   # old ids (moved)
status: draft
---

<!-- Rewritten 2026-12-06 in review after CS 70 (Fall 2020) Note 13, in our own words; axioms after MIT 6.041 (Fall 2010) Lecture 1. FIT1058-only blocks removed with the owner's approval. -->

"A poker hand is a flush with probability $0.002$"; "this primality test errs with probability at most $10^{-12}$"; "there is a $30\%$ chance of a major earthquake before 2030". Each statement assumes a probability space, and means nothing until we say which one.

## Probability

::: {#def-sample-space-event .definition name="Sample space, event"}

The *sample space* $\Omega$ of a random experiment is the set of its possible outcomes (*sample points*). An *event* is a subset $A\subseteq\Omega$.

:::

Four coin tosses have $2^4=16$ outcomes, and "exactly two heads" is the event $\{HHTT,HTHT,HTTH,THHT,THTH,TTHH\}$.

::: {#def-probability-general-case .definition name="Probability space"}

A *probability space* is a sample space $\Omega$ with a probability $\Pr(\omega)\in[0,1]$ for each $\omega\in\Omega$ such that $\sum_{\omega\in\Omega}\Pr(\omega)=1$. The probability of an event is
$$\Pr(A)=\sum_{\omega\in A}\Pr(\omega).$$

:::

Always $0\le\Pr(A)\le1$, $\Pr(\emptyset)=0$ and $\Pr(\Omega)=1$. Outcomes need not be equally likely: tossing a coin with $\Pr(H)=p$ four times gives $HHTT$ probability $p^2(1-p)^2$.

::: {#def-probability-equally-likely-case .definition name="Probability, uniform case"}

If $\Omega$ is finite and every outcome has probability $1/|\Omega|$, then
$$\Pr(A) = \frac{|A|}{|\Omega|}.$$

:::

In a uniform space, computing probabilities is counting: four fair tosses give $\Pr(\text{exactly two heads})=\binom42/16=\frac38$.

## Choice of sample space

For two dice, the $11$ totals $2,\dots,12$ are not equally likely. The ordered pairs $(d_1,d_2)$ are: $36$ outcomes of probability $\frac1{36}$ each. (Unordered pairs would not do: $\{1,2\}$ arises in two ways, $\{1,1\}$ in one.)

::: {#exm-sample-spaces-1-2 .example}

The total is $8$ for $(2,6),(3,5),(4,4),(5,3),(6,2)$, so $\Pr(\text{total is }8)=\frac5{36}$.

:::

::: {#fig-sample-spaces-1}

```{=latex}
\begin{tikzpicture}[x=0.62cm, y=0.62cm]
  \foreach \i in {1,...,6} {
    \foreach \j in {1,...,6} {
      \pgfmathtruncatemacro{\s}{\i+\j}
      \ifnum\s=8 \def\col{accentLight}\else\def\col{primarySoft}\fi
      \filldraw[cell, fill=\col] (\j-1,1-\i) rectangle (\j,-\i);
    }
    \node[lbl] at (\i-0.5,0.45) {\i};
    \node[lbl] at (-0.45,0.5-\i) {\i};
  }
  \node[lbl] at (3,1.2) {$d_2$}; \node[lbl] at (-1.3,-3) {$d_1$};
\end{tikzpicture}
```

The $36$ equally likely outcomes $(d_1,d_2)$ of two dice; the $5$ with total $8$ are shaded, so $\Pr(\text{total is }8)=5/36$

:::

Intuition misleads often (@exm-monty-hall), so every calculation goes through the same steps: the sample space, the probability of each outcome, the event as a subset, and the sum over it.

<!-- Added 2026-11-20 from MIT 6.041 (Fall 2010), Lecture 1, in our own wording. -->

When outcomes form a continuum, each single outcome has probability $0$, so probabilities are given to events directly.

::: {#def-probability-axioms .definition name="Probability axioms" generalizes="def-probability-general-case"}

A *probability law* on $\Omega$ assigns to every event $A\subseteq\Omega$ a number $\Pr(A)$ such that

1. (nonnegativity) $\Pr(A)\ge0$;
2. (normalisation) $\Pr(\Omega)=1$;
3. (countable additivity) if $A_1,A_2,\dots$ are pairwise disjoint, then $\Pr(A_1\cup A_2\cup\cdots)=\sum_i\Pr(A_i)$.

:::

For countable $\Omega$ the axioms say exactly @def-probability-general-case. For two numbers drawn uniformly from $[0,1]$, $\Pr(A)$ is the area of $A\subseteq[0,1]^2$; then not every subset can have a probability, which is the subject of measure theory.
