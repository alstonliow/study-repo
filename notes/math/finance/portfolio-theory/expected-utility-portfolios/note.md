---
title: "Expected Utility and Risk Aversion in Portfolio Choice"
sources: [mit18s096fin-14]
requires: [math/finance/portfolio-theory/mean-variance-portfolios]
relations:
  related: [ai/decision-theory/utilities]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 14 (Portfolio Theory: von Neumann–Morgenstern utility theory, risk aversion, utility functions, higher moments), in our own wording; proofs written out in steps. The axioms behind expected utility are in ai/decision-theory/utilities. The exact CARA–normal result is our addition, to make precise the lecture's Taylor-series argument. -->

Mean and variance are a summary. A rational investor (in the sense of von Neumann and Morgenstern, see @sec-ai-decision-theory-utilities) ranks random wealth $W$ by its expected utility $E\,u(W)$ for an increasing utility function $u$. With initial wealth $W_0$ and portfolio return $R_{\mathbf w}$, the investor chooses $\mathbf w$ to maximise $E\,u\big(W_0(1+R_{\mathbf w})\big)$.

::: {#def-risk-aversion .definition name="Risk aversion"}

For a twice differentiable utility $u$ with $u'>0$, the *absolute* and *relative risk aversion* at wealth $W$ are
$$\lambda_A(W)=-\frac{u''(W)}{u'(W)},\qquad \lambda_R(W)=W\lambda_A(W)=-\frac{Wu''(W)}{u'(W)} .$$
The investor is *risk averse* if $u''<0$. Standard families:

1. *exponential* (CARA) $u(W)=-e^{-\lambda W}$: $\lambda_A\equiv\lambda$;
2. *power* (CRRA) $u(W)=\frac{W^{1-\gamma}}{1-\gamma}$, $\gamma>0$, $\gamma\ne1$: $\lambda_R\equiv\gamma$;
3. *logarithmic* $u(W)=\log W$, the limit $\gamma=1$ of power utility: $\lambda_R\equiv1$;
4. *quadratic* $u(W)=W-\tfrac\lambda2W^2$ on $W<1/\lambda$: $\lambda_A(W)=\lambda/(1-\lambda W)$, increasing in $W$.

:::

Both measures are unchanged when $u$ is replaced by $a+bu$ with $b>0$, which does not change the ranking of gambles.

::: {#prp-risk-premium-approximation .proposition name="Mean-variance as a second-order approximation"}

Let $W$ have mean $\bar W$ and small spread. Then
$$E\,u(W)\approx u(\bar W)+\tfrac12u''(\bar W)\mathrm{Var}(W),$$
and the *risk premium* $\pi$, defined by $u(\bar W-\pi)=E\,u(W)$, satisfies $\pi\approx\tfrac12\lambda_A(\bar W)\mathrm{Var}(W)$.

:::

::: {.proof}

1. Taylor's theorem at $\bar W$: $u(W)=u(\bar W)+u'(\bar W)(W-\bar W)+\tfrac12u''(\bar W)(W-\bar W)^2+O(|W-\bar W|^3)$.

2. Take expectations; the linear term has mean zero, which gives the first formula.

3. Expand the left side of the definition to first order: $u(\bar W-\pi)\approx u(\bar W)-u'(\bar W)\pi$. Equating with step 2 gives $\pi\approx-\tfrac12\frac{u''(\bar W)}{u'(\bar W)}\mathrm{Var}(W)$.

:::

So to second order an investor maximises $E W-\tfrac12\lambda_A\mathrm{Var}(W)$, the objective of @prp-mean-variance-equivalence. Higher terms bring in skewness (preferred positive when $u'''>0$) and kurtosis (disliked when $u''''<0$). For one important case the reduction is exact.

::: {#thm-cara-normal .theorem name="Exponential utility with normal returns"}

If $\mathbf R\sim N(\boldsymbol\alpha,\Sigma)$ and $u(W)=-e^{-\lambda W}$, then
$$E\,u\big(W_0(1+\mathbf w^{\mathsf T}\mathbf R)\big)=-\exp\Big(-\lambda W_0\Big[1+\mathbf w^{\mathsf T}\boldsymbol\alpha-\frac{\lambda W_0}2\mathbf w^{\mathsf T}\Sigma\mathbf w\Big]\Big),$$
so maximising expected utility over portfolios is exactly the mean-variance problem with risk aversion $\lambda W_0$.

:::

::: {.proof}

1. $W=W_0(1+\mathbf w^{\mathsf T}\mathbf R)$ is normal with mean $m=W_0(1+\mathbf w^{\mathsf T}\boldsymbol\alpha)$ and variance $v=W_0^2\mathbf w^{\mathsf T}\Sigma\mathbf w$.

2. For $W\sim N(m,v)$, $Ee^{-\lambda W}=e^{-\lambda m+\lambda^2v/2}$ (the normal moment generating function).

3. So $E\,u(W)=-\exp\big(-\lambda(m-\tfrac\lambda2v)\big)$, which is increasing in $m-\tfrac\lambda2v=W_0\big(1+\mathbf w^{\mathsf T}\boldsymbol\alpha-\tfrac{\lambda W_0}2\mathbf w^{\mathsf T}\Sigma\mathbf w\big)$.

:::

::: {#fig-expected-utility-portfolios-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.6cm,y=1.6cm]
\draw[->, muted] (0,0) -- (3.3,0) node[lab, right] {$W$};
\draw[->, muted] (0,-1.6) -- (0,1.5) node[lab, above] {$u(W)$};
\foreach \x in {1,2,3} \node[tick, below] at (\x,0) {$\x$};
\draw[emph, faint, domain=0.25:3.1] plot (\x,{\x-1});
\draw[emph, primary, domain=0.22:3.1, samples=60] plot (\x,{ln(\x)});
\draw[emph, secondary, domain=0.25:3.1, samples=60] plot (\x,{2*(sqrt(\x)-1)});
\draw[emph, accent, domain=0.25:3.1, samples=60] plot (\x,{1-exp(-(\x-1))});
\node[lab, primary, anchor=west] at (3.12,1.13) {$\log W$};
\node[lab, secondary, anchor=west] at (3.12,1.52) {$2(\sqrt W-1)$};
\node[lab, accent, anchor=west] at (3.12,0.87) {$1-e^{-(W-1)}$};
\node[lab, anchor=west] at (2.4,1.4) {linear};
\end{tikzpicture}
\end{center}
```

Utility functions normalised to $u(1)=0$, $u'(1)=1$: risk-neutral (linear), power with $\gamma=\tfrac12$, logarithmic ($\gamma=1$) and exponential with $\lambda=1$. All three concave curves have the same risk aversion at $W=1$ and differ in how it changes with wealth.

:::

::: {#exm-log-utility-bet .example name="Log utility and a favourable bet"}

An investor with $u=\log$ can put a fraction $f$ of wealth into a bet that doubles it with probability $p=0.6$ and loses it otherwise. Expected utility is $p\log(1+f)+(1-p)\log(1-f)$, with derivative $\frac p{1+f}-\frac{1-p}{1-f}$, which vanishes at $f=2p-1=0.2$. A risk-neutral investor would stake everything ($f=1$) and be ruined with probability $0.4$; log utility stakes 20% (the *Kelly fraction*).

:::
