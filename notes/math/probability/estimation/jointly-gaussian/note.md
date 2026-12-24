---
title: "Jointly Gaussian Random Variables"
sources: [eecs126hw-12, eecs126hw-13, eecs126d-12, eecs126d-13]
requires: [math/probability/estimation/linear-estimation, math/probability/joint-distributions/transforms]
status: draft
---

<!-- Added 2026-11-19 from UC Berkeley EECS126 (Fall 2021), Homeworks 12–13 and Discussions 12–13, in our own wording; proofs written out in steps. Merge with Cambridge II Probability and Measure prp-gaussian-vector-characteristic-function (owner approved 2026-11-21): both blocks kept at their own level, the proof of part 1 points to the characteristic-function proof. -->

One normal variable is fixed by its mean and variance. What is the right notion of a normal *vector*, and what is its density? Gaussian vectors are also the setting in which linear estimation is optimal and uncorrelated means independent.

For a random vector $X$, the *mean vector* $\mu=E[X]$ has the entries $E[X_i]$, and the *covariance matrix* is $\Sigma=E[(X-\mu)(X-\mu)^{\mathsf T}]$, with the entries $\operatorname{Cov}(X_i,X_j)$.

::: {#def-jointly-gaussian .definition name="Jointly Gaussian"}

A random vector $X=(X_1,\dots,X_n)$ is *jointly Gaussian* if every linear combination $a^{\mathsf T}X=\sum_ia_iX_i$ is a (possibly degenerate) normal random variable. Equivalently (shown below), $X=\mu+AZ$ for a vector $\mu$, a matrix $A$, and $Z$ a vector of independent $N(0,1)$ variables. We write $X\sim N(\mu,\Sigma)$ with mean $\mu$ and covariance $\Sigma=AA^{\mathsf T}$.

:::

The two descriptions agree. If $X=\mu+AZ$, then $a^{\mathsf T}X=a^{\mathsf T}\mu+(A^{\mathsf T}a)^{\mathsf T}Z$ is a sum of independent normal variables, hence normal. Conversely, if every $a^{\mathsf T}X$ is normal, part 1 below shows that $X$ has the same moment generating function as $\mu+\Sigma^{1/2}Z$, hence the same distribution.

::: {#thm-jointly-gaussian-properties .theorem name="Properties of jointly Gaussian vectors"}

Let $X\sim N(\mu,\Sigma)$.

1. The distribution is determined by $\mu$ and $\Sigma$: $E[e^{s^{\mathsf T}X}]=e^{s^{\mathsf T}\mu+\frac12s^{\mathsf T}\Sigma s}$.
2. $BX+c\sim N(B\mu+c,B\Sigma B^{\mathsf T})$.
3. If $\Sigma$ is invertible, $X$ has density $f(x)=\dfrac{1}{(2\pi)^{n/2}\sqrt{\det\Sigma}}\exp\bigl(-\tfrac12(x-\mu)^{\mathsf T}\Sigma^{-1}(x-\mu)\bigr)$.
4. If $(X,Y)$ is jointly Gaussian and $\operatorname{Cov}(X_i,Y_j)=0$ for all $i,j$, then $X$ and $Y$ are independent.

:::

::: {.proof}

1. $s^{\mathsf T}X$ is normal with mean $s^{\mathsf T}\mu$ and variance $s^{\mathsf T}\Sigma s$, so its MGF at $1$ is as stated (@thm-transform-properties and the normal MGF). The multivariate MGF determines the distribution; this uniqueness is used here without proof, and a complete argument through characteristic functions, which also proves part 4, is @prp-gaussian-vector-characteristic-function.

2. $BX+c=(B\mu+c)+(BA)Z$, and $(BA)(BA)^{\mathsf T}=B\Sigma B^{\mathsf T}$.

3. Take $A=\Sigma^{1/2}$, invertible, and apply @thm-change-of-variables-density to $x=\mu+Az$ with the density $\prod_i\phi(z_i)=(2\pi)^{-n/2}e^{-\|z\|^2/2}$; $|\det A|=\sqrt{\det\Sigma}$ and $\|z\|^2=(x-\mu)^{\mathsf T}\Sigma^{-1}(x-\mu)$.

4. The covariance of $(X,Y)$ is block diagonal, so its MGF factorises into that of $X$ times that of $Y$; by uniqueness the joint law is the product of the marginals.

:::

::: {#exm-jointly-gaussian-counter .example name="Gaussian marginals are not enough"}

Let $X\sim N(0,1)$, let $S=\pm1$ be a fair sign independent of $X$, and $Y=SX$. Then $Y\sim N(0,1)$ and $\operatorname{Cov}(X,Y)=E[S]E[X^2]=0$, but $X$ and $Y$ are not independent ($|Y|=|X|$), and $X+Y$ equals $0$ with probability $\tfrac12$, so it is not normal: $(X,Y)$ is not jointly Gaussian.

:::

::: {#thm-jointly-gaussian-conditional .theorem name="Conditioning a Gaussian vector"}

If $(X,Y)$ is jointly Gaussian and $\Sigma_Y$ is invertible, then given $Y=y$, $X$ is Gaussian with
$$\begin{aligned}
&E[X\mid Y=y]\\
&\quad=\mu_X+\Sigma_{XY}\Sigma_Y^{-1}(y-\mu_Y),\\
&\operatorname{Cov}(X\mid Y)\\
&\quad=\Sigma_X-\Sigma_{XY}\Sigma_Y^{-1}\Sigma_{YX}.
\end{aligned}$$
In particular $E[X\mid Y]=L[X\mid Y]$: for jointly Gaussian variables the MMSE estimate is linear.

:::

::: {.proof}

1. Let $\hat X=L[X\mid Y]$, given by the formula above (@thm-llse), and $E=X-\hat X$.

2. $(E,Y)$ is a linear function of $(X,Y)$, hence jointly Gaussian, and $\operatorname{Cov}(E,Y)=0$ by the projection property. By @thm-jointly-gaussian-properties part 4, $E$ is independent of $Y$.

3. So given $Y=y$, $X=\hat X(y)+E$ with $E\sim N(0,\Sigma_E)$ unaffected by the conditioning. Its mean is $\hat X(y)$ and $\Sigma_E=\Sigma_X-\Sigma_{XY}\Sigma_Y^{-1}\Sigma_{YX}$ by direct computation.

:::

::: {#fig-jointly-gaussian-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (-2.4,0) -- (2.6,0) node[lab, right] {$x$};
\draw[->] (0,-2.2) -- (0,2.4) node[lab, above] {$y$};
\draw[faint, rotate=38.66] (0,0) ellipse (0.67 and 0.30);
\draw[faint, rotate=38.66] (0,0) ellipse (1.34 and 0.60);
\draw[faint, rotate=38.66] (0,0) ellipse (2.01 and 0.90);
\draw[emph] (-2.2,-1.76) -- (2.2,1.76) node[tick, right] {$E[Y\mid X=x]=\rho x$};
\draw[hl] (1.2,-1.4) -- (1.2,2.2);
\node[hl dot] at (1.2,0.96) {};
\node[tick, below right] at (1.2,0) {$x$};
\end{tikzpicture}
\end{center}
```

For standard jointly Gaussian $X,Y$ with correlation $\rho$, the slice $X=x$ (vertical line) is a normal distribution centred on the regression line at $\rho x$, with variance $1-\rho^2$

:::

::: {#exm-jointly-gaussian-pair .example name="Two correlated normals"}

Let $X,Y$ be standard normal and jointly Gaussian with correlation $\rho$. Then $E[X\mid Y]=\rho Y$ and $\operatorname{Var}(X\mid Y)=1-\rho^2$. With $\rho=0.8$ and $Y=1$, $X$ is $N(0.8,0.36)$ given the observation.

:::

::: {#fig-jointly-gaussian-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.9]
\draw[->] (-2.8,0) -- (2.9,0) node[lab, right] {$x$};
\draw[->] (0,-2.8) -- (0,2.9) node[lab, above] {$y$};
\foreach \c/\s in {0.6/tintA,1.2/tintA,1.8/tintA} \fill[\s, rotate=45] (0,0) ellipse ({\c*1.342} and {\c*0.447});
\foreach \c in {0.6,1.2,1.8} \draw[primary, rotate=45] (0,0) ellipse ({\c*1.342} and {\c*0.447});
\draw[hl] (-2.24,-2.8) -- (2.24,2.8) node[lab, above] {$x=0.8\,y$};
\draw[faint, dashed] (-2.6,1.25) -- (2.6,1.25) node[lab, right] {$Y=1.25$};
\node[hl dot] at (1,1.25) {};
\end{tikzpicture}
\end{center}
```

Contours of the joint density of two standard normals with correlation $\rho=0.8$ (@exm-jointly-gaussian-pair). Conditioning on $Y=y$ cuts along a horizontal line; the conditional mean $E[X\mid Y=y]=0.8y$ lies on the highlighted line, which joins the points where the horizontal lines touch the contours.

:::
