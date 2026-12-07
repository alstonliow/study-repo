---
title: "Entropy and Mutual Information"
sources: [eecs126-7, cs221-3]
requires: [math/probability/random-variables/conditional-expectation]
aliases: [math/probability/information-theory/entropy]   # old ids (moved)
status: draft
---

<!-- Sources: UC Berkeley EECS 126 Fall 2021, note "Information Theory Introduction", Section 1 (eecs126-7), and Stanford CS221 (cs221-3) for cross entropy and Gibbs' inequality; own wording; proofs in steps; reviewed 2026-12-07 (remarks to prose, one figure, examples in example.md). -->

Entropy measures the uncertainty of a random variable, in bits: the average number of yes/no questions needed to learn its value (@sec-math-probability-lossless-compression-source-coding makes this precise). Logarithms are base $2$, and $0\log\frac10=0$.

::: {#def-entropy .definition name="Entropy"}

The *entropy* of a discrete random variable $X$ with PMF $p$ is
$$H(X)=\sum_xp(x)\log_2\frac{1}{p(x)}=E\Bigl[\log_2\frac{1}{p(X)}\Bigr].$$
The *joint entropy* $H(X,Y)$ is the entropy of the pair, and the *conditional entropy* is
$$H(Y\mid X)=\sum_xp(x)\,H(Y\mid X=x)=E\Bigl[\log_2\frac{1}{p(Y\mid X)}\Bigr].$$

:::

A three-outcome source with entropy $1.5$ bits is worked in @exm-entropy-small.

::: {#fig-entropy-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=3]
\draw[->] (0,0) -- (1.15,0) node[lab, right] {$p$};
\draw[->] (0,0) -- (0,1.2) node[lab, above] {$h(p)$};
\draw[emph, primary] plot[domain=0.001:0.999, samples=100] (\x,{-(\x*ln(\x)+(1-\x)*ln(1-\x))/ln(2)});
\draw[faint, dashed] (0.5,0) -- (0.5,1) -- (0,1);
\node[tick, below] at (0.5,0) {$\frac12$}; \node[tick, below] at (1,0) {$1$}; \node[tick, left] at (0,1) {$1$};
\node[hl dot] at (0.5,1) {};
\end{tikzpicture}
\end{center}
```

The binary entropy $h(p)$ of a $\operatorname{Bernoulli}(p)$ variable, in bits. It is $0$ when the outcome is certain and largest, $1$ bit, for a fair coin.

:::

::: {#def-relative-entropy .definition name="Relative entropy, mutual information"}

The *relative entropy* (Kullback–Leibler divergence) between PMFs $p$ and $q$ is
$$D(p\,\|\,q)=\sum_xp(x)\log_2\frac{p(x)}{q(x)}.$$
The *mutual information* of $X$ and $Y$ is
$$I(X;Y)=D\bigl(p_{X,Y}\,\|\,p_Xp_Y\bigr)=\sum_{x,y}p(x,y)\log_2\frac{p(x,y)}{p(x)p(y)}.$$

:::

<!-- Provenance of def-cross-entropy and thm-gibbs-inequality: Merged 2026-11-19 (owner decision): the Gibbs block also replaces thm-gibbs-inequality from UC Berkeley EECS126 (note "Information Theory Introduction"), which stated the D(p||q) >= 0 form with the same proof. Statement and proof are the CS221 version; the D(p||q) form was added from EECS126. -->

<!-- Merged 2026-11-19 (owner decision): the former block thm-relative-entropy-nonnegative lives in thm-gibbs-inequality, which states both forms. Moved here 2026-12-02 from ai/linear-models/softmax-regression (with def-cross-entropy; ids unchanged) so that the prerequisite points forwards. -->

::: {#def-cross-entropy .definition name="Cross entropy"}

For probability distributions $p$ (the target) and $q$ (the prediction) on $\{0,\dots,K-1\}$, the *cross entropy* is

$$
H(p,q)=-\sum_{k}p(k)\log q(k),
$$

so $H(p,p)=H(p)$ is the entropy of @def-entropy, in whatever base the logarithm is taken. It is large when $p$ puts mass on an outcome to which $q$ gives low probability.

:::

::: {#thm-gibbs-inequality .theorem name="Gibbs' inequality"}

For all distributions $p,q$ with $q(k)>0$ wherever $p(k)>0$,

$$
H(p,q)\ \ge\ H(p),
$$

with equality if and only if $q=p$. Equivalently, in terms of the relative entropy $D(p\,\|\,q)=H(p,q)-H(p)$ (@def-relative-entropy),
$$
D(p\,\|\,q)\ \ge\ 0 .
$$
So for a fixed target, the cross entropy is smallest when the prediction equals the target.

:::

::: {.proof}

1. Let $S=\{k:p(k)>0\}$. Then $H(p,q)-H(p)=-\sum_{k\in S}p(k)\log\dfrac{q(k)}{p(k)}$.

2. Use $\log t\le t-1$ for $t>0$, with equality only at $t=1$. With $t=q(k)/p(k)$,
$$
-\sum_{k\in S}p(k)\log\frac{q(k)}{p(k)}\ \ge\ -\sum_{k\in S}p(k)\Bigl(\frac{q(k)}{p(k)}-1\Bigr)=\sum_{k\in S}p(k)-\sum_{k\in S}q(k)=1-\sum_{k\in S}q(k)\ \ge\ 0 .
$$

3. Equality throughout needs $q(k)=p(k)$ for every $k\in S$ (step 2's inequality) and then $q$ has total mass $1$ on $S$, so $q=0$ off $S$, that is, $q=p$. Conversely $q=p$ gives equality.

:::

::: {#thm-entropy-properties .theorem name="Properties of entropy"}

For discrete $X,Y$ with $X$ taking at most $n$ values:

1. $0\le H(X)\le\log_2n$, with the upper bound attained exactly by the uniform distribution;
2. (chain rule) $H(X,Y)=H(X)+H(Y\mid X)$;
3. $I(X;Y)=H(Y)-H(Y\mid X)=H(X)+H(Y)-H(X,Y)\ge0$, so conditioning reduces entropy, $H(Y\mid X)\le H(Y)$, and $H(X,Y)\le H(X)+H(Y)$, with equality if and only if $X$ and $Y$ are independent.

:::

::: {.proof}

1. Each term $p\log\frac1p$ is non-negative. With $u$ uniform on the $n$ values, $D(p\,\|\,u)=\log_2n-H(X)\ge0$ by @thm-gibbs-inequality, with equality only for $p=u$.

2. $\log\frac1{p(x,y)}=\log\frac1{p(x)}+\log\frac1{p(y\mid x)}$; take expectations.

3. $\log\frac{p(x,y)}{p(x)p(y)}=\log\frac1{p(y)}-\log\frac1{p(y\mid x)}$; taking expectations gives $I(X;Y)=H(Y)-H(Y\mid X)$, and the chain rule gives the second form. $I(X;Y)\ge0$ by @thm-gibbs-inequality, with equality iff $p_{X,Y}=p_Xp_Y$.

:::

$I(X;Y)$ is the reduction in uncertainty about $Y$ from learning $X$, and it is symmetric in $X$ and $Y$.
