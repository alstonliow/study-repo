---
title: "Entropy and Mutual Information"
sources: [eecs126-7, cs221-3]
requires: [math/probability/random-variables/conditional-expectation]
status: draft
---

<!-- Added 2026-11-19 from UC Berkeley EECS126 (Fall 2021), note "Information Theory Introduction", Section 1, in our own wording; proofs written out in steps. -->

Entropy measures the uncertainty of a random variable, in bits: the average number of yes/no questions needed to learn its value (@sec-math-probability-information-theory-source-coding makes this precise). Logarithms are base $2$, and $0\log\frac10=0$.

::: {#def-entropy .definition name="Entropy"}

The *entropy* of a discrete random variable $X$ with PMF $p$ is
$$H(X)=\sum_xp(x)\log_2\frac{1}{p(x)}=E\Bigl[\log_2\frac{1}{p(X)}\Bigr].$$
The *joint entropy* $H(X,Y)$ is the entropy of the pair, and the *conditional entropy* is
$$H(Y\mid X)=\sum_xp(x)\,H(Y\mid X=x)=E\Bigl[\log_2\frac{1}{p(Y\mid X)}\Bigr].$$

:::

::: {#exm-entropy-small .example name="Three outcomes"}

If $X$ takes three values with probabilities $\tfrac12,\tfrac14,\tfrac14$, then $H(X)=\tfrac12\cdot1+2\cdot\tfrac14\cdot2=1.5$ bits. Asking "is it the first value?" and, if not, "is it the second?" uses $1.5$ questions on average. A fair coin has entropy $1$ bit; a $\operatorname{Bernoulli}(p)$ variable has $h(p)=p\log_2\frac1p+(1-p)\log_2\frac1{1-p}$.

:::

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

::: {#fig-entropy-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (4.2,0) node[lab, right] {$x$};
\path[bar] (0.20,0) rectangle (0.50,2.00);
\path[hl cell] (0.50,0) rectangle (0.80,1.00);
\node[tick, below] at (0.5,0) {$1$};
\path[bar] (1.10,0) rectangle (1.40,1.00);
\path[hl cell] (1.40,0) rectangle (1.70,1.00);
\node[tick, below] at (1.4,0) {$2$};
\path[bar] (2.00,0) rectangle (2.30,0.50);
\path[hl cell] (2.30,0) rectangle (2.60,1.00);
\node[tick, below] at (2.3,0) {$3$};
\path[bar] (2.90,0) rectangle (3.20,0.50);
\path[hl cell] (3.20,0) rectangle (3.50,1.00);
\node[tick, below] at (3.2,0) {$4$};
\node[tick, right] at (2.5,2.0) {dark $p$, light $q$};
\end{tikzpicture}
\end{center}
```

$p=(\tfrac12,\tfrac14,\tfrac18,\tfrac18)$ against the uniform $q$. Here $D(p\|q)=\sum_xp(x)\log_2\frac{p(x)}{q(x)}=2-H(p)=\tfrac14$ bit

:::

<!-- Provenance of def-cross-entropy and thm-gibbs-inequality: Merged 2026-11-19 (owner decision): the Gibbs block also replaces thm-gibbs-inequality from UC Berkeley EECS126 (note "Information Theory Introduction"), which stated the D(p||q) >= 0 form with the same proof. Statement and proof are the CS221 version; the D(p||q) form was added from EECS126. -->

<!-- Merged 2026-11-19 (owner decision): the former block thm-relative-entropy-nonnegative lives in thm-gibbs-inequality, which states both forms. Moved here 2026-12-02 from ai/linear-models/softmax-regression (with def-cross-entropy; ids unchanged) so that the prerequisite points forwards. -->

::: {#def-cross-entropy .definition name="Cross entropy"}

For probability distributions $p$ (the target) and $q$ (the prediction) on $\{0,\dots,K-1\}$, the *cross entropy* is

$$
H(p,q)=-\sum_{k}p(k)\log q(k),
$$

and the *entropy* of $p$ is $H(p)=H(p,p)$. It is large when $p$ puts mass on an outcome to which $q$ gives low probability.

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

::: {#fig-softmax-regression-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (4.6,0) node[lab, right] {$k$};
\path[bar] (0.20,0) rectangle (0.50,1.80);
\path[hl cell] (0.50,0) rectangle (0.80,0.75);
\path[bar] (1.20,0) rectangle (1.50,0.75);
\path[hl cell] (1.50,0) rectangle (1.80,0.75);
\path[bar] (2.20,0) rectangle (2.50,0.30);
\path[hl cell] (2.50,0) rectangle (2.80,0.75);
\path[bar] (3.20,0) rectangle (3.50,0.15);
\path[hl cell] (3.50,0) rectangle (3.80,0.75);
\node[tick, right] at (2.4,1.9) {dark $\mathbf p$, light $\mathbf q$};
\end{tikzpicture}
\end{center}
```

Gibbs' inequality: the cross entropy $-\sum_kp_k\log q_k$ of $\mathbf p$ relative to any $\mathbf q$ (here uniform) is at least the entropy of $\mathbf p$, with equality only when $\mathbf q=\mathbf p$

:::

::: {.proof}

1. Let $S=\{k:p(k)>0\}$. Then $H(p,q)-H(p)=-\sum_{k\in S}p(k)\log\dfrac{q(k)}{p(k)}$.

2. Use $\log t\le t-1$ for $t>0$, with equality only at $t=1$. With $t=q(k)/p(k)$,
$$
-\sum_{k\in S}p(k)\log\frac{q(k)}{p(k)}\ \ge\ -\sum_{k\in S}p(k)\Bigl(\frac{q(k)}{p(k)}-1\Bigr)=\sum_{k\in S}p(k)-\sum_{k\in S}q(k)=1-\sum_{k\in S}q(k)\ \ge\ 0 .
$$

3. Equality throughout needs $q(k)=p(k)$ for every $k\in S$ (step 2's inequality) and then $q$ has total mass $1$ on $S$, so $q=0$ off $S$, that is, $q=p$. Conversely $q=p$ gives equality.

:::

Relative entropy is never negative: $D(p\,\|\,q)\ge0$, with equality if and only if $p=q$. This is Gibbs' inequality (@thm-gibbs-inequality), since $D(p\,\|\,q)=H(p,q)-H(p)$ with $H(p,q)$ the cross entropy; the base of the logarithm does not matter.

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

::: {#fig-entropy-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[tintA] (0,0) circle (1.3);
\draw[tintB] (1.6,0) circle (1.3);
\draw (0,0) circle (1.3) (1.6,0) circle (1.3);
\node[tick] at (-0.6,0) {$H(X\mid Y)$};
\node[tick] at (0.8,0) {$I(X;Y)$};
\node[tick] at (2.25,0) {$H(Y\mid X)$};
\node[lab] at (-0.6,1.55) {$H(X)$};
\node[lab] at (2.2,1.55) {$H(Y)$};
\end{tikzpicture}
\end{center}
```

Entropies as areas: $H(X)$ and $H(Y)$ overlap in the mutual information $I(X;Y)=H(X)-H(X\mid Y)$, and the union is $H(X,Y)$

:::

$I(X;Y)$ is the reduction in uncertainty about $Y$ from learning $X$, and it is symmetric in $X$ and $Y$.
