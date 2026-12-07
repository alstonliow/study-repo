---
title: "Strong Data-Processing Inequalities"
sources: [mit6441-2]
requires: [math/probability/information-measures/f-divergences]
status: draft
---

<!-- Added 2026-12-07 from MIT 6.441 (Spring 2016), Lecture 2 (Section 2.5), in our own wording; the value for the binary symmetric channel is stated in the lecture and checked numerically here. -->

Data processing says a channel cannot increase divergence. When the channel is genuinely noisy it must decrease it by a definite factor, whatever the inputs are. The factors quantify how much of a signal survives one noisy step and are the basis of lower bounds for communication and estimation under noise.

::: {#def-contraction-coefficient .definition name="Contraction coefficients"}

For a kernel $P_{Y\mid X}$ define
$$\eta_{\mathrm{KL}}(P_{Y\mid X})=\sup_{P_X\ne Q_X}\frac{D(P_Y\,\|\,Q_Y)}{D(P_X\,\|\,Q_X)},\qquad\eta_{\mathrm{TV}}(P_{Y\mid X})=\sup_{P_X\ne Q_X}\frac{\operatorname{TV}(P_Y,Q_Y)}{\operatorname{TV}(P_X,Q_X)},$$
where $P_Y,Q_Y$ are the outputs of the two inputs. By data processing both lie in $[0,1]$; a *strong* data-processing inequality is the statement that they are $<1$.

:::

::: {#prp-dobrushin-coefficient .proposition name="Total variation contracts by the Dobrushin coefficient"}

$$\eta_{\mathrm{TV}}(P_{Y\mid X})=\max_{x,x'}\operatorname{TV}\bigl(P_{Y\mid X=x},P_{Y\mid X=x'}\bigr).$$

:::

::: {.proof}

1. ($\ge$) Take $P_X=\delta_x$ and $Q_X=\delta_{x'}$, so $\operatorname{TV}(P_X,Q_X)=1$ and $\operatorname{TV}(P_Y,Q_Y)=\operatorname{TV}(P_{Y\mid X=x},P_{Y\mid X=x'})$.

2. ($\le$) Write $\Delta=P_X-Q_X$, which sums to zero; let $\Delta=\Delta^+-\Delta^-$ with $\Delta^\pm\ge0$ of mass $t=\operatorname{TV}(P_X,Q_X)$ each. Then $P_Y-Q_Y=\sum_x\Delta(x)P_{Y\mid X=x}=t\bigl(\mu^+-\mu^-\bigr)$ where $\mu^\pm=\sum_x\frac{\Delta^\pm(x)}tP_{Y\mid X=x}$ are mixtures.

3. Total variation is convex in each argument, so $\operatorname{TV}(\mu^+,\mu^-)\le\max_{x,x'}\operatorname{TV}(P_{Y\mid X=x},P_{Y\mid x'})$. Hence $\operatorname{TV}(P_Y,Q_Y)\le t\max_{x,x'}\operatorname{TV}(\cdot,\cdot)$.

:::

For the binary symmetric channel $\mathrm{BSC}(\delta)$ the two rows differ by $\operatorname{TV}=1-2\delta$, so $\eta_{\mathrm{TV}}=1-2\delta$. The lecture states the corresponding value for divergence and mutual information:

::: {#thm-bsc-sdpi .theorem name="Strong data processing for the BSC (quoted)"}

For $\mathrm{BSC}(\delta)$, $\eta_{\mathrm{KL}}=(1-2\delta)^2$. Consequently for every chain $U\to X\to Y$ with $Y$ the output of the channel,
$$I(U;Y)\ \le\ (1-2\delta)^2\,I(U;X).$$

:::

The equality $\sup D(P_Y\|Q_Y)/D(P_X\|Q_X)=\sup I(U;Y)/I(U;X)$ over chains is the reason a bound on divergence transfers to mutual information; its proof is not reproduced here. The value $(1-2\delta)^2$ is the squared second eigenvalue of the channel matrix, which is what a local expansion of KL by $\chi^2$ (@sec-math-probability-information-measures-f-divergences) predicts: for $Q_X$ uniform and $P_X$ a small perturbation, $D\approx\frac12\log e\,\chi^2$ and the perturbation direction is multiplied by $1-2\delta$ in amplitude. A numerical search over random pairs $(P_X,Q_X)$ with $\delta=0.11$ gives a largest ratio of $0.6084=(1-0.22)^2$, reached only as $P_X\to Q_X$.

Contraction compounds through a chain. If $X_0\to X_1\to\dots\to X_n$ passes through $n$ independent copies of the BSC, then $I(X_0;X_n)\le(1-2\delta)^{2n}H(X_0)$, so the information about the source decays geometrically with the number of noisy relays, however clever the processing between them.

::: {#fig-strong-data-processing-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.2]
\draw[->] (0,0) -- (5.2,0) node[lab, right] {$n$};
\draw[->] (0,0) -- (0,2.3) node[lab, above] {bound on $I(X_0;X_n)/H(X_0)$};
\foreach \n in {0,...,8} {
  \node[hl dot] at (0.55*\n,{2*(1-2*0.11)^(2*\n)}) {};
}
\draw[emph, primary] plot[domain=0:4.4, samples=40] (\x,{2*(0.78)^(2*\x/0.55)});
\node[tick, below] at (0,0) {$0$};
\node[tick, left] at (0,2) {$1$};
\end{tikzpicture}
\end{center}
```

The geometric bound $(1-2\delta)^{2n}$ on the surviving information after $n$ binary symmetric channels with $\delta=0.11$.

:::
