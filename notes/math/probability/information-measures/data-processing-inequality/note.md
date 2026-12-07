---
title: "The Data-Processing Inequality and Sufficiency"
sources: [mit6441-2, mit6441-3]
requires: [math/probability/information-measures/conditional-divergence-and-chain-rules]
status: draft
---

<!-- Added 2026-12-07 from MIT 6.441 (Spring 2016), Lecture 2 (Sections 2.2 and 2.4) and Lecture 3 (Section 3.1), in our own wording, for finite alphabets; proofs written out in steps. -->

Processing data can only lose information: no function or noisy channel applied to $X$ makes $X$ and $Y$ more distinguishable or more dependent. This one principle yields most of the inequalities of the subject, and its equality case is exactly sufficiency.

::: {#thm-data-processing-divergence .theorem name="Data processing for divergence"}

Let $P_Y=P_{Y\mid X}\circ P_X$ and $Q_Y=P_{Y\mid X}\circ Q_X$ be the outputs of the same kernel $P_{Y\mid X}$ for two input laws. Then
$$D(P_Y\,\|\,Q_Y)\ \le\ D(P_X\,\|\,Q_X),$$
with equality iff $D(P_{X\mid Y}\,\|\,Q_{X\mid Y}\mid P_Y)=0$, where $P_{X\mid Y}$ and $Q_{X\mid Y}$ are the posteriors for the two priors.

:::

::: {.proof}

1. Form the joint laws $P_{XY}=P_XP_{Y\mid X}$ and $Q_{XY}=Q_XP_{Y\mid X}$. By @thm-divergence-chain-rule part 1, $D(P_{XY}\,\|\,Q_{XY})=D(P_X\,\|\,Q_X)+0$, because the two kernels agree.

2. Expanding with $Y$ first, $D(P_{XY}\,\|\,Q_{XY})=D(P_Y\,\|\,Q_Y)+D(P_{X\mid Y}\,\|\,Q_{X\mid Y}\mid P_Y)$.

3. Equating the two expansions gives $D(P_X\,\|\,Q_X)-D(P_Y\,\|\,Q_Y)=D(P_{X\mid Y}\,\|\,Q_{X\mid Y}\mid P_Y)\ge0$, which is the inequality and its equality case.

:::

Two special cases are used constantly. For a deterministic $Y=f(X)$, $D(P_{f(X)}\,\|\,Q_{f(X)})\le D(P_X\,\|\,Q_X)$, with equality when $f$ is one-to-one. And for an event $E$, taking $Y=\mathbf 1\{X\in E\}$ gives
$$d\bigl(P(E)\,\|\,Q(E)\bigr)\le D(P\,\|\,Q),\qquad d(a\,\|\,b)=a\log\tfrac ab+(1-a)\log\tfrac{1-a}{1-b},$$
the binary divergence; this is the form used for hypothesis testing in @sec-math-probability-binary-hypothesis-testing-neyman-pearson-tradeoff.

::: {#thm-data-processing-mutual-information .theorem name="Data processing for mutual information"}

If $X\to Y\to Z$ is a Markov chain, then
$$I(X;Z)\le I(X;Y),\qquad I(X;Y\mid Z)\le I(X;Y).$$
Also $I(f(X);Y)\le I(X;Y)$ for any function $f$, with equality when $f$ is one-to-one, and $I(X_1,X_2;Z)\ge I(X_1;Z)$.

:::

::: {.proof}

1. By @thm-kolmogorov-identity part 2 applied to $I(X;Y,Z)$:
$$I(X;Y,Z)=I(X;Y)+I(X;Z\mid Y)=I(X;Z)+I(X;Y\mid Z).$$

2. On a Markov chain $I(X;Z\mid Y)=0$, so $I(X;Y)=I(X;Z)+I(X;Y\mid Z)$. Both terms on the right are $\ge0$, which gives the two inequalities.

3. For a function, $X\to X\to f(X)$ is a Markov chain, so $I(X;Y)\ge I(f(X);Y)$ (apply step 2 to $Y\to X\to f(X)$). When $f$ is one-to-one, $f^{-1}$ recovers $X$ and the inequality reverses. The last claim is the case $f(X_1,X_2)=X_1$.

:::

The same statement follows from @thm-data-processing-divergence, since $I(X;Z)=D(P_{Z\mid X}\,\|\,P_Z\mid P_X)$: pushing $P_{Y\mid X=x}$ and $P_Y$ through the kernel $P_{Z\mid Y}$ cannot increase the divergence. The same trick defines "mutual-information-like" quantities from any divergence obeying data processing.

::: {#fig-data-processing-inequality-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (x) at (0,0) {$X$};
\node[box] (y) at (3,0) {$Y$};
\node[box] (z) at (6,0) {$Z$};
\draw[->] (x) -- node[lab, above] {$P_{Y\mid X}$} (y);
\draw[->] (y) -- node[lab, above] {$P_{Z\mid Y}$} (z);
\node[lab] at (3,-1.1) {$I(X;Z)\ \le\ I(X;Y)$};
\end{tikzpicture}
\end{center}
```

A Markov chain $X\to Y\to Z$: information about $X$ can be lost at each stage and never regained.

:::

The equality case in the parametric setting is *sufficiency*. Let $\{P_{X\mid\theta}\}$ be a family indexed by a parameter, and $P_{T\mid X}$ a kernel (a statistic).

::: {#thm-sufficiency-equality .theorem name="Sufficiency as equality in data processing" related="def-sufficient-statistic"}

For $\theta\to X\to T$ the following are equivalent:

1. $T$ is a sufficient statistic of $X$ for $\theta$: there is a kernel $P_{X\mid T}$ not depending on $\theta$ with $P_{X\mid\theta}P_{T\mid X}=P_{T\mid\theta}P_{X\mid T}$;
2. for every prior on $\theta$, $\theta\to T\to X$ is a Markov chain;
3. for every prior, $I(\theta;X\mid T)=0$;
4. for every prior, $I(\theta;X)=I(\theta;T)$.

:::

::: {.proof}

1. $(1\Leftrightarrow2)$ The Markov chain $\theta\to T\to X$ says $P_{X\mid T,\theta}=P_{X\mid T}$, which is the definition of $T$ being sufficient when it holds for every prior.

2. $(2\Leftrightarrow3)$ is @thm-kolmogorov-identity part 1.

3. $(3\Leftrightarrow4)$ Since $T$ is a function of $X$ and noise independent of $\theta$ given $X$, $I(\theta;X,T)=I(\theta;X)$. Part 2 of the Kolmogorov identity gives $I(\theta;X)=I(\theta;T)+I(\theta;X\mid T)$, so $I(\theta;X)=I(\theta;T)$ iff $I(\theta;X\mid T)=0$.

:::

For two hypotheses $\theta\in\{0,1\}$ with $X\sim P_X$ or $Q_X$, the equality condition of @thm-data-processing-divergence says $T$ is sufficient iff $P_{X\mid T}=Q_{X\mid T}$. This is the information-theoretic form of the factorisation criterion of @sec-math-statistics-point-estimation-sufficient-statistics.
