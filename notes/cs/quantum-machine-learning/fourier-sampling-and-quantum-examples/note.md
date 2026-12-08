---
title: "PAC Learning from Quantum Examples and Fourier Sampling"
sources: [dewolfqc-19]
requires: [cs/quantum-foundations/unitary-gates, ai/learning-theory/empirical-risk-minimization]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 19 (Supervised learning from quantum data), in our own wording. The DNF result is cited. -->

Machine learning is data plus optimisation. Quantum computers might help if the data are quantum (this note and the next two) or in the optimisation step (the last note). We start with supervised learning, where a Boolean function is learned from labelled examples.

::: {#def-pac-learning .definition name="PAC learning"}

Let $\mathcal C$ be a *concept class* of functions $f:\mathcal X\to\{0,1\}$ (typically $\mathcal X=\{0,1\}^n$). A learner receives examples $(x_i,f(x_i))$ with $x_i$ drawn i.i.d. from a distribution $D$ on $\mathcal X$, for an unknown target $f\in\mathcal C$, and outputs a hypothesis $h$. The *generalisation error* is $\mathrm{err}_D(f,h)=\Pr_{x\sim D}[f(x)\ne h(x)]$. An *$(\varepsilon,\delta)$-PAC learner* for $\mathcal C$ w.r.t. $D$ satisfies, for every $f\in\mathcal C$,

$$
\Pr\big[\mathrm{err}_D(f,h)\le\varepsilon\big]\ge1-\delta,
$$

the probability being over the examples and the learner's randomness. A learner for $\mathcal C$ is *distribution-independent* if it is a PAC learner w.r.t. every $D$. The number of examples is its *sample complexity*, the number of elementary operations its *time complexity*.

:::

Error is measured under the same distribution that generated the data (teaching and testing must match). The hypothesis class need not equal $\mathcal C$ (otherwise one speaks of *proper* learning). Some classes, such as $k$-CNF formulas, are efficiently learnable; many are not.

::: {#def-quantum-example .definition name="Quantum example"}

For $\mathcal X=\{0,1\}^n$ a *quantum example* for $f$ under $D$ is the $(n+1)$-qubit state

$$
\sum_{x\in\{0,1\}^n}\sqrt{D(x)}\,|x,f(x)\rangle .
$$

:::

Measuring it in the computational basis gives a classical example. The model is relevant only when some experiment produces such states. A cleverer use for uniform $D$ is Fourier sampling: from a quantum example one obtains, with probability $\frac12$ (an exercise of this chapter), the state $\frac1{\sqrt{2^n}}\sum_x(-1)^{f(x)}|x\rangle$ with the label in the phase.

::: {#def-fourier-sampling .definition name="Fourier sampling"}

Apply $H^{\otimes n}$ to $\frac1{\sqrt{2^n}}\sum_x(-1)^{f(x)}|x\rangle$ and measure. By @thm-hadamard-transform the state is $\sum_s\alpha_s|s\rangle$ with

$$
\alpha_s=\frac1{2^n}\sum_{x\in\{0,1\}^n}(-1)^{x\cdot s}(-1)^{f(x)},
$$

the *Fourier coefficients* of $(-1)^{f}$, and the outcome is $s$ with probability $\alpha_s^2$.

:::

::: {#thm-learn-linear .theorem name="Learning parities from quantum examples"}

Let $\mathcal C=\{f_a:a\in\{0,1\}^n\}$ with $f_a(x)=a\cdot x\bmod2$. Under the uniform distribution, $f_a$ can be learned exactly, with high probability, from $O(1)$ quantum examples and $O(n)$ gates.

:::

::: {.proof}

1. For $f=f_a$, $\alpha_s=\frac1{2^n}\sum_x(-1)^{x\cdot(s\oplus a)}$, which is $1$ if $s=a$ and $0$ otherwise (the sum of a nontrivial character over $\{0,1\}^n$ vanishes).

2. So Fourier sampling returns $a$ with probability $1$. The conversion to phase labels succeeds with probability $\frac12$ per example, so $O(1)$ examples give success with high probability, and the cost is one Hadamard layer per attempt.

:::

Classically, learning linear functions from uniform examples needs $\Theta(n)$ examples (an exercise), so quantum examples give a real saving in sample complexity. A richer example is the class of $s$-term DNF formulas, an OR of at most $s$ ANDs of literals: it is not known to be efficiently learnable classically w.r.t. the uniform distribution, but Bshouty and Jackson showed (cited) it is learnable in time polynomial in $s$ and $n$ from uniform quantum examples, by using Fourier sampling to produce linear functions weakly correlated with the target and combining them by classical boosting.
