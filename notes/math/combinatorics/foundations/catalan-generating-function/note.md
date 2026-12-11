---
title: "The Catalan Generating Function"
sources: [mit18212-1, mit18212-2]
requires: [math/combinatorics/foundations/catalan-numbers, math/combinatorics/foundations/generating-functions]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 1-2, in our own wording; proofs written out in steps. The reflection-principle proof of the closed form is already in thm-catalan and is not repeated. -->

The recurrence for the Catalan numbers becomes a single quadratic equation for their generating function. Solving it gives the closed form again and answers a probability question about a random walk.

::: {#thm-catalan-gf .theorem name="Catalan generating function"}

Let $f(x)=\sum_{n\ge0}C_nx^n$ be the generating function of the Catalan numbers (@thm-catalan), as a formal power series. Then
$$
f(x)=1+x\,f(x)^2,\qquad f(x)=\frac{1-\sqrt{1-4x}}{2x}.
$$

:::

::: {.proof}

1. By the recurrence $C_{n}=\sum_{i=0}^{n-1}C_iC_{n-1-i}$ for $n\ge1$, the coefficient of $x^n$ in $x f(x)^2$ is $\sum_{i+j=n-1}C_iC_j=C_n$ for $n\ge1$.

2. The coefficient of $x^0$ in $xf(x)^2$ is $0$, while $C_0=1$. Hence $f=1+xf^2$.

3. Treat this as a quadratic equation $xf^2-f+1=0$ in $f$: $f=\dfrac{1\pm\sqrt{1-4x}}{2x}$.

4. The series $f$ has constant term $C_0=1$, so it has no pole at $x=0$. With the sign $+$ the numerator has constant term $2$ and the quotient would have a pole; hence the sign is $-$. $\blacksquare$

:::

::: {#fig-catalan-generating-function-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.5cm,y=0.5cm]
\draw[gridline] (0,0) -- (10,0);
\draw[emph] (0,0) -- (1,1) -- (2,2) -- (3,1) -- (4,0);
\draw[hl] (4,0) -- (5,1) -- (6,2) -- (7,1) -- (8,2) -- (9,1) -- (10,0);
\node[dot] at (0,0) {}; \node[dot] at (4,0) {}; \node[dot] at (10,0) {};
\node[lab,tick] at (2,-0.5) {$A$ ($C_{k-1}$)}; \node[lab,tick] at (7,-0.5) {$B$ ($C_{n-k}$)};
\node[lab,tick] at (4,-0.9) {first return $(2k,0)$};
\end{tikzpicture}
\end{center}
```

The decomposition behind $f=1+xf^2$: a balanced path with $n=5$ splits at its first return to the axis into an up step, a path $A$ raised by one, a down step, and a path $B$.

:::

::: {#prp-catalan-series-closed-form .proposition name="Closed form from the binomial series"}

Expanding the square root with the generalized binomial theorem (@def-generalized-binomial) recovers $C_n=\frac1{n+1}\binom{2n}{n}$.

:::

::: {#def-generalized-binomial .definition name="Generalized binomial coefficient"}

For any real $a$ and integer $k\ge0$,
$$
\binom{a}{k}=\frac{a(a-1)\cdots(a-k+1)}{k!},
$$
and $(1+y)^a=\sum_{k\ge0}\binom{a}{k}y^k$ as formal power series.

:::

::: {.proof}

1. Put $a=\tfrac12$ and $y=-4x$. For $m\ge1$, $\binom{1/2}{m}=\dfrac{(-1)^{m-1}\,1\cdot3\cdots(2m-3)}{2^m\,m!}$.

2. Since $1\cdot3\cdots(2m-3)=\dfrac{(2m-2)!}{2^{m-1}(m-1)!}$, we get $\binom{1/2}{m}(-4)^m=-\dfrac{2\,(2m-2)!}{m!\,(m-1)!}=-\dfrac2m\binom{2m-2}{m-1}$.

3. So
   $$\sqrt{1-4x}=1-\sum_{m\ge1}\frac2m\binom{2m-2}{m-1}x^m,$$
   and
   $$f(x)=\frac{1-\sqrt{1-4x}}{2x}=\sum_{m\ge1}\frac1m\binom{2m-2}{m-1}x^{m-1}.$$

4. The coefficient of $x^n$ is $\frac1{n+1}\binom{2n}{n}$. $\blacksquare$

:::

::: {#thm-drunkard .theorem name="The drunkard at the cliff edge"}

A walker starts at $x=1$ and moves $+1$ with probability $p$ and $-1$ with probability $1-p$ at each step; a cliff is at $x=0$. The probability that he ever reaches $0$ is
$$
(1-p)\,f\bigl(p(1-p)\bigr)=\begin{cases}1,&p\le\tfrac12,\\[2pt] \dfrac{1-p}{p},&p>\tfrac12.\end{cases}
$$

:::

::: {.proof}

1. He first reaches $0$ at step $2n+1$ exactly when his first $2n$ steps form a path from $1$ to $1$ that stays at height $\ge1$, followed by a step to the left. The first $2n$ steps are a balanced bracket sequence, so there are $C_n$ of them; each has $n$ steps right and $n$ steps left.

2. Hence the probability is $\sum_{n\ge0}C_n\,p^n(1-p)^n\,(1-p)=(1-p)f(p(1-p))$. The series converges since $p(1-p)\le\frac14$ and $C_n\sim4^n/(n^{3/2}\sqrt\pi)$; at $p(1-p)=\frac14$ the terms are $O(n^{-3/2})$.

3. Put $x=p(1-p)$. Then $1-4x=(1-2p)^2$ and $\sqrt{1-4x}=|1-2p|$.

4. If $p\le\frac12$: $f=\dfrac{1-(1-2p)}{2p(1-p)}=\dfrac1{1-p}$, so the probability is $1$. If $p>\frac12$: $f=\dfrac{1-(2p-1)}{2p(1-p)}=\dfrac1p$, so the probability is $\frac{1-p}p$. $\blacksquare$

:::

::: {#rmk-catalan-gf-gamblers-ruin .remark name="A second solution"}

For $p=\frac12$ one can avoid Catalan numbers: let $P_i$ be the probability of reaching a house at $N$ before the cliff, starting at $i$. Then $P_i=\frac12(P_{i-1}+P_{i+1})$ with $P_0=0$, $P_N=1$, so $P_i=i/N$, which tends to $0$ as $N\to\infty$. The generating function method also handles biased walks in one line.

:::
