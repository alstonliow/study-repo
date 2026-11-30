---
title: "Probability and Sample Spaces"
sources: [fit1058-cn-9.1, fit1058-cn-9.2, fit1058-cn-9.3, cs70-13.3.3, cs70-13.3.4, mit6041-1]
requires: [math/combinatorics/foundations/sum-and-product-rules, math/calculus/single-variable/limits/sums-and-series]
aliases: [math/probability/sample-spaces, math/probability/discrete/sample-spaces]   # old ids (moved)
status: draft
---

<!-- Migrated from 1058note notes/chapters/09-probability.tex: The nature of randomness; Probability; Choice of sample space. -->

## The nature of randomness

::: {#rmk-sample-spaces-1 .remark name="Three sources of randomness"}

Randomness may come from a genuinely unpredictable physical process (a quantum measurement), from a deterministic process too complex to model exactly (a coin toss), or simply from an observer’s ignorance of a fixed but unknown outcome (a coin lying face down some distance away). Probability theory treats all three in the same way.

:::

## Probability

::: {#def-sample-space-event .definition name="Sample space, event"}

A random experiment has a set $U$ of all possible outcomes, called the *sample space*. An *event* is a subset $A\subseteq U$.

:::

::: {#fig-sample-spaces-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0,0) rectangle (4.8,2.8);
\node[lab, anchor=north east] at (4.8,2.8) {$S$};
\draw[regionA] (0.15,0.15) rectangle (2.45,2.6);
\node[lab] at (1.3,0.85) {$A$};
\node[hl dot] at (0.5, 0.5) {};
\node[hl dot] at (1.3, 1.4) {};
\node[hl dot] at (2.1, 0.6) {};
\node[dot] at (2.9, 1.5) {};
\node[dot] at (3.6, 0.7) {};
\node[hl dot] at (0.9, 2.2) {};
\node[dot] at (1.9, 2.3) {};
\node[dot] at (3.3, 2.4) {};
\node[dot] at (4.3, 1.8) {};
\node[dot] at (4.4, 0.4) {};
\end{tikzpicture}
\end{center}
```

A sample space $S$ of ten outcomes (dots). An event $A$ is any set of outcomes; here it holds the four highlighted ones

:::

::: {#def-probability-equally-likely-case .definition name="Probability, equally likely case"}

If $U$ is finite and every outcome is equally likely, then
$$\Pr(A) = \frac{|A|}{|U|}.$$

:::

::: {#exm-sample-spaces-1 .example}

For a fair coin, $U=\{\text{Heads},\text{Tails}\}$, and $\Pr(\emptyset)=0$, $\Pr(\{\text{Heads}\})=\Pr(\{\text{Tails}\})=\frac12$, $\Pr(U)=1$. For a fair die, $U=\{1,\dots,6\}$, so $\Pr(\text{odd})=\Pr(\{1,3,5\})=\frac12$, $\Pr(\text{square})=\Pr(\{1,4\})=\frac13$ and $\Pr(\text{not }1)=\frac56$.

:::

::: {#def-probability-general-case .definition name="Probability, general case"}

Assign a probability $\Pr(x)\in[0,1]$ to each outcome $x\in U$ so that $\sum_{x\in U}\Pr(x)=1$. The probability of an event is then $\Pr(A)=\sum_{x\in A}\Pr(x)$.

:::

::: {#rmk-sample-spaces-2 .remark name="Special cases"}

Always $\Pr(\emptyset)=0$ and $\Pr(U)=1$. The equally likely case is $\Pr(x)=1/|U|$ for every $x$. Outcomes need not be equally likely: in Scrabble, a tile drawn from the bag of $100$ is a blank with probability $2/100$.

:::

::: {#exm-infinite-sample-space .example name="Infinite sample space"}

Let $U=\mathbb{N}$ with $\Pr(n)=1/2^n$. This is a valid assignment, since $\sum_{n\ge1}1/2^n=\frac{1/2}{1-1/2}=1$ (@sec-math-calculus-single-variable-limits-sums-and-series). Then
$$\Pr(\text{odd}) = \sum_{k=1}^\infty \frac{1}{2^{2k-1}} = \frac{1/2}{1-1/4} = \frac{2}{3}.$$

:::

::: {#fig-sample-spaces-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[dot] (r) at (0,0) {};
\node[hl dot] (h0) at (1.6,0.7) {};
\node[lab, right] at (h0.east) {$\Pr=1/2$};
\draw (r) -- node[edge label] {H} (h0);
\node[dot] (r1) at (1.6,-0.7) {};
\draw (r) -- node[edge label] {T} (r1);
\node[hl dot] (h1) at (3.2,0.0) {};
\node[lab, right] at (h1.east) {$\Pr=1/4$};
\draw (r1) -- node[edge label] {H} (h1);
\node[dot] (r2) at (3.2,-1.4) {};
\draw (r1) -- node[edge label] {T} (r2);
\node[hl dot] (h2) at (4.80,-0.7) {};
\node[lab, right] at (h2.east) {$\Pr=1/8$};
\draw (r2) -- node[edge label] {H} (h2);
\node[dot] (r3) at (4.80,-2.10) {};
\draw (r2) -- node[edge label] {T} (r3);
\node[hl dot] (h3) at (6.4,-1.40) {};
\node[lab, right] at (h3.east) {$\Pr=1/16$};
\draw (r3) -- node[edge label] {H} (h3);
\node[lab] at (5.6,-2.6) {$\cdots$};
\end{tikzpicture}
\end{center}
```

Tossing until the first head: the outcomes $H, TH, TTH, \dots$ form an infinite sample space, with probabilities $\tfrac12,\tfrac14,\tfrac18,\dots$ that sum to $1$

:::

## Choice of sample space

::: {#rmk-sample-spaces-3 .remark name="Prefer equally likely outcomes"}

For two dice, the $11$ possible totals $2,\dots,12$ are not equally likely. Treating the dice as an *ordered* pair $(d_1,d_2)$ gives $36$ outcomes that *are* equally likely, each with probability $1/36$. A finer sample space with uniform probabilities is usually easier to work with. (An *unordered* pair would not do: $\{1,2\}$ arises in two ways but $\{1,1\}$ in only one.)

:::

::: {#exm-sample-spaces-1-2 .example}

The total is $8$ for the outcomes $(2,6),(3,5),(4,4),(5,3),(6,2)$, so $\Pr(\text{total is }8)=5/36$.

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

<!-- Added 2026-11-20 from MIT 6.041 (Fall 2010), Lecture 1, in our own wording. -->

::: {#def-probability-axioms .definition name="Probability axioms" generalizes="def-probability-general-case"}

A *probability law* on a sample space $\Omega$ assigns to every event $A\subseteq\Omega$ a number $\Pr(A)$ such that

1. (nonnegativity) $\Pr(A)\ge0$;
2. (normalisation) $\Pr(\Omega)=1$;
3. (countable additivity) if $A_1,A_2,\dots$ are pairwise disjoint, then $\Pr(A_1\cup A_2\cup\cdots)=\sum_i\Pr(A_i)$.

:::

::: {#rmk-probability-axioms-models .remark name="Discrete and continuous models"}

For a countable $\Omega$ the axioms say exactly that $\Pr(A)=\sum_{x\in A}\Pr(x)$ with nonnegative outcome probabilities summing to $1$, as in @def-probability-general-case. For an uncountable $\Omega$, such as two numbers chosen uniformly from $[0,1]$, single outcomes have probability $0$ and probabilities come from areas or lengths: $\Pr(A)$ is the area of $A\subseteq[0,1]^2$. Then not every subset can be given a probability; one restricts to a suitable family of events, which is the subject of measure theory.

:::
