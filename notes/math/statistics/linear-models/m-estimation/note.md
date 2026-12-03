---
title: "M-Estimation: Absolute, Robust and Quantile Regression"
sources: [mit18s096fin-6]
requires: [math/statistics/linear-models/multiple-linear-regression]
relations:
  related: [math/optimization/applications/norm-approximation]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 6 (Regression Analysis, generalized M estimation), in our own wording; proofs written out in steps. The optimisation view of the same losses (penalty functions, Huber) is in math/optimization/applications/norm-approximation. -->

Least squares is optimal for Gaussian noise but is pulled hard by a few large errors, which are common in financial returns. Replacing the square by another loss gives a family of estimators with the same structure.

::: {#def-m-estimator .definition name="M-estimator of a regression"}

Given data $(y_i,\mathbf x_i)$, $i=1,\dots,n$, and a loss $h:\mathbb R\to[0,\infty)$, the *M-estimator* of $\beta$ in $y_i=\mathbf x_i^{\mathsf T}\beta+\varepsilon_i$ is
$$\hat\beta\in\operatorname*{arg\,min}_\beta\ \sum_{i=1}^nh(y_i-\mathbf x_i^{\mathsf T}\beta).$$
Standard choices of $h(r)$:

1. *least squares* $r^2$;
2. *least absolute deviations* (LAD) $|r|$;
3. *maximum likelihood* $-\log f(r)$ for a noise density $f$;
4. *Huber's loss* $r^2/2$ for $|r|\le c$ and $c|r|-c^2/2$ for $|r|>c$, quadratic near $0$ and linear in the tails;
5. the *check loss* of the quantile $\tau\in(0,1)$: $h_\tau(r)=\tau r$ for $r\ge0$ and $(\tau-1)r$ for $r<0$.

:::

For convex differentiable $h$ with derivative $\psi=h'$, the minimiser solves the *estimating equations* $\sum_i\psi(y_i-\mathbf x_i^{\mathsf T}\hat\beta)\mathbf x_i=\mathbf 0$. A bounded $\psi$ (as for Huber's loss) limits the influence of any single observation.

::: {#fig-m-estimation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[->, muted] (-3.2,0) -- (3.4,0) node[lab, right] {$r$};
\draw[->, muted] (0,-0.2) -- (0,3.3) node[lab, above] {$h(r)$};
\draw[emph, faint, domain=-2.45:2.45, samples=60] plot (\x,{\x*\x/2});
\draw[emph, primary, domain=-3:3, samples=60] plot (\x,{abs(\x)});
\draw[emph, secondary, domain=-1:1, samples=30] plot (\x,{\x*\x/2});
\draw[emph, secondary] (1,0.5) -- (3,2.5);
\draw[emph, secondary] (-1,0.5) -- (-3,2.5);
\draw[emph, accent] (-3,2.1) -- (0,0) -- (3,0.9);
\node[lab, anchor=west] at (2.0,3.1) {$r^2/2$};
\node[lab, primary, anchor=west] at (2.8,3.0) {$|r|$};
\node[lab, secondary, anchor=west] at (3.05,2.4) {Huber, $c=1$};
\node[lab, accent, anchor=west] at (3.05,0.9) {check, $\tau=0.3$};
\end{tikzpicture}
\end{center}
```

Losses of M-estimators: squared (faint), absolute, Huber (quadratic inside $[-c,c]$, linear outside) and the asymmetric check loss, which charges negative residuals $1-\tau=0.7$ per unit and positive ones $\tau=0.3$.

:::

::: {#prp-check-loss-quantile .proposition name="The check loss estimates a quantile"}

For a sample $y_1,\dots,y_n$ and $\tau\in(0,1)$, every minimiser of $c\mapsto\sum_ih_\tau(y_i-c)$ is a sample $\tau$-quantile: it has at most $n\tau$ observations strictly below it and at most $n(1-\tau)$ strictly above it. In particular ($\tau=\tfrac12$) least absolute deviations for a constant gives a sample median.

:::

::: {.proof}

1. $F(c)=\sum_ih_\tau(y_i-c)$ is convex and piecewise linear, so $c$ minimises $F$ iff its left derivative is $\le0$ and its right derivative is $\ge0$.

2. Moving $c$ to the right by a small $\delta$ increases each term with $y_i\le c$ by $(1-\tau)\delta$ and decreases each term with $y_i>c$ by $\tau\delta$. So the right derivative is $(1-\tau)\#\{y_i\le c\}-\tau\#\{y_i>c\}=\#\{y_i\le c\}-n\tau$.

3. Similarly the left derivative is $\#\{y_i<c\}-n\tau$.

4. The two conditions read $\#\{y_i<c\}\le n\tau\le\#\{y_i\le c\}$, i.e. at most $n\tau$ points lie below $c$ and at most $n-n\tau$ above it.

:::

Quantile regression with the check loss estimates the conditional $\tau$-quantile of $y$ given $\mathbf x$, for instance the 5% quantile of a return given market conditions, which is a conditional value at risk (@sec-math-finance-portfolio-theory-risk-measures). LAD, Huber and quantile regression are convex problems; LAD and quantile regression are linear programs, and Huber's estimator is computed by iteratively reweighted least squares.

::: {#exm-lad-outlier .example name="One outlier"}

For the data $y=(1,2,3,4,50)$ fitted by a constant, least squares gives the mean $12$, pulled far from the bulk by the outlier, while least absolute deviations gives the median $3$. Huber's loss with $c=1$ gives the $c$ solving $\sum_i\psi(y_i-c)=0$ with $\psi(r)=\max(-1,\min(1,r))$: at $c=3.5$ the clipped residuals are $-1,-1,-0.5,0.5,1$, summing to $-1$, and at $c=3$ they are $-1,-1,0,1,1$, summing to $0$, so the Huber estimate is $3$.

:::
