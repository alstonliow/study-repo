---
title: "Fano's Inequality, Le Cam's Method and Minimax Lower Bounds"
sources: [mit6441-5]
requires: [math/probability/information-measures/information-radius-and-saddle-point, math/probability/information-measures/f-divergences]
status: draft
---

<!-- Added 2026-12-07 from MIT 6.441 (Spring 2016), Lecture 5 (Sections 5.3 and 5.4), in our own wording; the minimax example is our own computation. -->

Guessing a hidden quantity from data cannot succeed more often than the information in the data allows. Fano's inequality makes this precise for many hypotheses and Le Cam's inequality for two; applied to an estimation problem they give lower bounds on the minimax risk that no estimator can beat.

::: {#thm-fano .theorem name="Fano's inequality"}

Let $X$ take $M$ values and $X\to Y\to\hat X$ be a Markov chain. With $P_e=P[\hat X\ne X]$,
$$H(X\mid Y)\ \le\ h(P_e)+P_e\log(M-1).$$
If moreover $X$ is uniform, then $I(X;Y)\ \ge\ (1-P_e)\log M-\log2$, that is
$$P_e\ \ge\ 1-\frac{I(X;Y)+\log2}{\log M}.$$

:::

::: {.proof}

1. By data processing for mutual information (@thm-data-processing-mutual-information), $I(X;\hat X)\le I(X;Y)$, that is $H(X\mid Y)\le H(X\mid\hat X)$.

2. Let $E=\mathbf 1\{\hat X\ne X\}$, a function of $(X,\hat X)$. Then $H(X\mid\hat X)\le H(X,E\mid\hat X)=H(E\mid\hat X)+H(X\mid E,\hat X)$.

3. $H(E\mid\hat X)\le H(E)=h(P_e)$. Given $E=0$ the value $X=\hat X$ is determined, and given $E=1$ it takes at most $M-1$ values, so $H(X\mid E,\hat X)\le P_e\log(M-1)$.

4. Combining gives the first inequality. For uniform $X$, $I(X;Y)=\log M-H(X\mid Y)\ge\log M-\log2-P_e\log M$, which is the second form.

:::

Fano's inequality is the converse of the channel coding theorem: with $M=2^{nR}$ messages and $I(X;Y^n)\le nC$ it forces $P_e\ge1-\frac{C}{R}-\frac{1}{nR}$. In estimation it is applied to a packing of the parameter space.

::: {#def-minimax-risk .definition name="Minimax risk"}

For a model $\{P_\theta\}_{\theta\in\Theta}$ and a loss $\ell(\hat\theta,\theta)$, the *minimax risk* is
$$R^*=\inf_{\hat\theta}\ \sup_{\theta\in\Theta}E_\theta\bigl[\ell(\hat\theta(Y),\theta)\bigr],$$
the best worst-case risk over all estimators.

:::

The reduction to a testing problem: pick parameters $\theta_1,\dots,\theta_M$ that are $2\delta$-separated in a metric $\rho$ with $\ell=\rho^2$. Any estimator defines a test $\psi=\arg\min_i\rho(\hat\theta,\theta_i)$, and if $\psi\ne i$ then $\rho(\hat\theta,\theta_i)\ge\delta$ by the triangle inequality. Hence $\sup_\theta E_\theta\ell\ge\delta^2\max_iP_i[\psi\ne i]\ge\delta^2\cdot\frac1M\sum_iP_i[\psi\ne i]$.

::: {#thm-fano-minimax .theorem name="Fano's method"}

In the setting above, with $P_i=P_{\theta_i}$,
$$R^*\ \ge\ \delta^2\Bigl(1-\frac{\frac1{M^2}\sum_{i,j}D(P_i\,\|\,P_j)+\log2}{\log M}\Bigr).$$

:::

::: {.proof}

1. The average error $\frac1M\sum_iP_i[\psi\ne i]$ is the error probability of guessing a uniform $X\in\{1,\dots,M\}$ from $Y\sim P_X$, so by @thm-fano it is $\ge1-\frac{I(X;Y)+\log2}{\log M}$.

2. By the minimum form of @thm-golden-formula with $Q_Y=\frac1M\sum_jP_j$, and convexity of divergence in its second argument, $I(X;Y)\le\frac1M\sum_iD\bigl(P_i\,\|\,\tfrac1M\sum_jP_j\bigr)\le\frac1{M^2}\sum_{i,j}D(P_i\,\|\,P_j)$.

3. Multiply by $\delta^2$ as in the reduction.

:::

For two hypotheses a sharper tool is available.

::: {#thm-le-cam .theorem name="Le Cam's two-point method"}

For any test $\psi$ between $P_0$ and $P_1$,
$$P_0[\psi=1]+P_1[\psi=0]\ \ge\ 1-\operatorname{TV}(P_0,P_1),$$
hence $\max_{i}P_i[\psi\ne i]\ge\frac12\bigl(1-\operatorname{TV}(P_0,P_1)\bigr)$, and by @thm-pinsker, $\ge\frac12\bigl(1-\sqrt{D(P_0\,\|\,P_1)/2}\bigr)$.

:::

::: {.proof}

1. Let $A=\{\psi=1\}$. Then $P_0[\psi=1]+P_1[\psi=0]=1-\bigl(P_1(A)-P_0(A)\bigr)\ge1-\operatorname{TV}(P_0,P_1)$, by the definition of total variation as the largest probability difference.

2. The maximum over $i$ is at least the average, which gives the second form; the last uses Pinsker's inequality.

:::

A computed example: estimate the mean $\theta$ of $\mathcal N(\theta,\sigma^2)$ from $n$ i.i.d. samples under squared error. Take $\theta_0=0$, $\theta_1=\delta_0=\sigma/\sqrt n$; the separation is $\delta_0$, so $\delta=\delta_0/2$. For the samples, $D(P_0\,\|\,P_1)=\frac{n\delta_0^2}{2\sigma^2}=\frac12$ nats, so $\operatorname{TV}\le\sqrt{1/4}=\frac12$. Then $\max_iP_i[\psi\ne i]\ge\frac14$ and
$$R^*\ \ge\ \Bigl(\frac{\delta_0}{2}\Bigr)^2\cdot\frac14=\frac{\sigma^2}{16\,n}.$$
This has the right rate $\sigma^2/n$, the risk of the sample mean, up to the constant $16$. The same two-point argument, with the divergence replaced by its Fisher-information expansion (@sec-math-probability-information-measures-f-divergences), gives the $1/(nJ)$ rate of the Cramér–Rao bound for smooth models.

::: {#fig-fano-and-le-cam-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[xscale=1.0,yscale=2.4]
\fill[overlapA] (-2.2,0) -- plot[domain=-2.2:0.75, samples=50] (\x,{exp(-(\x-1.5)^2/2)}) -- (0.75,0) -- cycle;
\fill[overlapA] (0.75,0) -- plot[domain=0.75:3.7, samples=50] (\x,{exp(-\x^2/2)}) -- (3.7,0) -- cycle;
\draw[emph, primary] plot[domain=-2.2:2.6, samples=60] (\x,{exp(-\x^2/2)});
\draw[emph, accent] plot[domain=-0.7:3.7, samples=60] (\x,{exp(-(\x-1.5)^2/2)});
\draw[->] (-2.4,0) -- (4,0);
\node[lab, below] at (0,0) {$\theta_0$}; \node[lab, below] at (1.5,0) {$\theta_1$};
\node[lab] at (0.75,0.28) {$1-\mathrm{TV}$};
\end{tikzpicture}
\end{center}
```

Two sampling densities and the overlap of their curves. The overlap area $1-\operatorname{TV}(P_0,P_1)$ is the smallest possible total error of any test, and it stays large unless the two parameters are separated by many standard deviations.

:::
