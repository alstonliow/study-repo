---
title: "Continuous Random Variables"
sources: [cs70-20.1, cs70-20.2, mit1805-6]
requires: [math/probability/random-variables/expectation-and-variance]
aliases: [math/probability/continuous/continuous-random-variables]   # old ids (moved)
status: draft
---
---
---

<!-- Rewritten 2026-12-06 in review after CS 70 (Fall 2020) Note 20 §1–2, in our own words; quantiles after MIT 18.05 (Spring 2022) Class 6; remarks turned into prose. -->

Many quantities we want to model are real numbers: the position of a particle, the time of a failure, a direction. Discrete probability cannot handle them, but everything carries over once probabilities are given to intervals instead of points.

## Probability on an interval

Spin a fair wheel of circumference $\ell$ and record where the pointer stops. Each point must get the same probability, and infinitely many equal positive numbers cannot sum to $1$, so every single point has probability $0$. Instead, the probability of an interval is proportional to its length:
$$\Pr([a,b])=\frac{b-a}{\ell}\qquad(0\le a\le b\le\ell),$$
and a disjoint union of intervals gets the sum of their probabilities. (Which sets can be given a probability at all is the subject of measure theory; unions of intervals are enough here.)

## Densities

::: {#def-probability-density .definition name="Probability density function"}

A *probability density function* (p.d.f.) is a function $f:\mathbb R\to\mathbb R$ with $f\ge0$ and $\int_{-\infty}^{\infty}f(x)\,dx=1$. A random variable $X$ has density $f$ (and is called *continuous*) if
$$\Pr(a\le X\le b)=\int_a^b f(x)\,dx\qquad\text{for all }a\le b.$$

:::

::: {#fig-continuous-random-variables-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.2cm,y=5cm]
\fill[shade, domain=1:2.5, samples=40] (1,0) -- plot (\x,{\x*exp(-\x)}) -- (2.5,0) -- cycle;
\draw[->, muted] (-0.2,0) -- (5.3,0) node[lab, right] {$x$};
\draw[->, muted] (0,-0.03) -- (0,0.5);
\draw[emph, primary, domain=0:5, samples=80] plot (\x,{\x*exp(-\x)});
\node[tick, below] at (1,0) {$a$}; \node[tick, below] at (2.5,0) {$b$};
\node[lab, primary] at (0.8,0.43) {$f$};
\node[lab] at (3.6,0.3) {area $=\Pr(a\le X\le b)$};
\draw[muted] (3.0,0.27) -- (1.9,0.12);
\end{tikzpicture}
\end{center}
```

A probability is an area under the density: $\Pr(a\le X\le b)=\int_a^bf(x)\,dx$. The total area under $f$ is $1$.

:::

Taking $a=b$ gives $\Pr(X=a)=0$, so endpoints do not matter. The value $f(x)$ is not a probability and may exceed $1$: since $\Pr(x\le X\le x+dx)\approx f(x)\,dx$, it is probability per unit length.

::: {#def-cumulative-distribution-function .definition name="Cumulative distribution function"}

The *cumulative distribution function* (c.d.f.) of $X$ is $F(x)=\Pr(X\le x)$. If $X$ has density $f$, then
$$F(x)=\int_{-\infty}^x f(z)\,dz,$$
and $F'(x)=f(x)$ wherever $f$ is continuous.

:::

::: {#def-continuous-expectation .definition name="Expectation and variance"}

If $X$ has density $f$, then, when the integrals converge,
$$E[X]=\int_{-\infty}^{\infty}x f(x)\,dx,\qquad \mathrm{Var}(X)=\int_{-\infty}^{\infty}x^2f(x)\,dx-E[X]^2,$$
and more generally $E[g(X)]=\int_{-\infty}^{\infty}g(x)f(x)\,dx$.

:::

The integral replaces the sum in @def-expectation, and linearity and the rules for variance hold as before.

::: {#def-continuous-uniform-distribution .definition name="Uniform distribution on an interval"}

$X$ is *uniform* on $[a,b]$ ($a<b$), written $X\sim U[a,b]$, if it has density $f(x)=\frac1{b-a}$ for $a\le x\le b$ and $f(x)=0$ otherwise.

:::

::: {#prp-continuous-uniform-mean-variance .proposition name="Mean and variance of the uniform distribution"}

If $X\sim U[0,\ell]$, then $E[X]=\dfrac\ell2$ and $\mathrm{Var}(X)=\dfrac{\ell^2}{12}$.

:::

::: {.proof}

$E[X]=\int_0^\ell \frac x\ell\,dx=\frac\ell2$ and $E[X^2]=\int_0^\ell\frac{x^2}\ell\,dx=\frac{\ell^2}3$, so $\mathrm{Var}(X)=\frac{\ell^2}3-\frac{\ell^2}4=\frac{\ell^2}{12}$.

:::

## Several continuous random variables

::: {#def-joint-density .definition name="Joint density"}

A *joint density* is a function $f:\mathbb R^2\to\mathbb R$ with $f\ge0$ and $\iint f=1$. Random variables $X,Y$ have joint density $f$ if
$$\Pr(a\le X\le b,\ c\le Y\le d)=\int_c^d\int_a^b f(x,y)\,dx\,dy\qquad\text{for all }a\le b,\ c\le d.$$

:::

::: {#def-continuous-independence .definition name="Independent continuous random variables"}

Continuous random variables $X,Y$ are *independent* if for all $a\le b$ and $c\le d$,
$$\Pr(a\le X\le b,\ c\le Y\le d)=\Pr(a\le X\le b)\Pr(c\le Y\le d).$$

:::

::: {#thm-independent-joint-density .theorem name="Joint density of independent variables"}

If $X$ and $Y$ are independent with densities $f_X$ and $f_Y$, then $f(x,y)=f_X(x)f_Y(y)$ is a joint density of $X$ and $Y$.

:::

::: {.proof}

1. $f\ge0$, and over a rectangle the double integral of a product splits (Fubini):
   $$\int_c^d\int_a^b f_X(x)f_Y(y)\,dx\,dy=\int_a^b f_X(x)\,dx\cdot\int_c^d f_Y(y)\,dy=\Pr(a\le X\le b)\Pr(c\le Y\le d).$$

2. By independence the right side is $\Pr(a\le X\le b,\ c\le Y\le d)$; letting the rectangle grow gives total integral $1$.

:::

<!-- Added 2026-11-20 from MIT 18.05 (Spring 2022), Class 6, in our own wording. -->

## Quantiles

::: {#def-quantile .definition name="Quantile, median"}

Let $X$ have a continuous, strictly increasing c.d.f. $F$ where its density is positive, and $0<p<1$. The *$p$-quantile* of $X$ is the number $q_p$ with $F(q_p)=p$. The $0.5$-quantile is the *median*; $q_{0.25}$ and $q_{0.75}$ are the *quartiles*. For a general c.d.f. one takes $q_p=\min\{x:F(x)\ge p\}$.

:::

::: {#fig-continuous-random-variables-4}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (5.4,0) node[lab, right] {$x$};
\draw[->] (0,0) -- (0,2.4) node[lab, above] {$F(x)$};
\draw[emph, domain=0:5.2, samples=80, smooth, variable=\x] plot ({\x}, {2*(1-exp(-\x)*(1+\x))});
\draw[faint, dashed] (0,2) -- (5.2,2);
\draw[hl, ->] (0,1.5) -- (2.674,1.5) -- (2.674,0);
\draw (0,1.5) -- (-0.08,1.5) node[tick, left] {$u$};
\draw (0,2) -- (-0.08,2) node[tick, left] {$1$};
\draw (2.674,0) -- (2.674,-0.08) node[tick, below] {$F^{-1}(u)$};
\end{tikzpicture}
\end{center}
```

The $u$-quantile is read off the distribution function: go across from height $u$ to the curve, then down to the axis

:::

::: {#exm-quantiles .example name="Quantiles of two distributions"}

1. For $X\sim\operatorname{Exp}(\lambda)$, $F(x)=1-e^{-\lambda x}$, so $q_p=-\ln(1-p)/\lambda$; the median $\ln2/\lambda$ is below the mean $1/\lambda$.

2. For the standard normal $Z$, $q_{0.975}\approx1.96$, and by symmetry $\Pr(-1.96\le Z\le1.96)\approx0.95$.

:::
