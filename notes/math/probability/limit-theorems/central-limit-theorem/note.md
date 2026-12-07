---
title: "Central Limit Theorem"
sources: [cs70-20.5, camii-pm-7]
requires: [math/probability/distributions/normal-distribution, math/probability/limit-theorems/law-of-large-numbers]
aliases: [math/probability/continuous/central-limit-theorem]   # old ids (moved)
status: draft
---

<!-- Sources: UC Berkeley CS 70 Fall 2020 Note 20 §5 (cs70-20.5) for the statement and framing; the proof is from Cambridge Part II Probability and Measure (Michaelmas 2016), Section 7.2 (camii-pm-7), own wording, and uses characteristic functions and Lévy's continuity theorem from math/probability/measure-theoretic/weak-convergence. Reviewed 2026-12-07 (remark to prose, one figure, example moved to example.md). -->

The law of large numbers (@thm-law-of-large-numbers) says that the average $\frac{S_n}n$ of $n$ i.i.d. observations concentrates at the mean $\mu$. The central limit theorem describes the fluctuations around $\mu$: at the scale $\sigma/\sqrt n$ (@prp-sample-mean) their shape is normal, whatever the distribution of one observation. To get a limit that does not depend on $n$, standardize:
$$\frac{S_n/n-\mu}{\sigma/\sqrt n}=\frac{S_n-n\mu}{\sigma\sqrt n},$$
which has mean $0$ and variance $1$ for every $n$.

::: {#thm-central-limit-theorem .theorem name="Central limit theorem"}

Let $X_1,X_2,\dots$ be i.i.d. random variables with finite mean $\mu$ and finite variance $\sigma^2>0$, and let $S_n=X_1+\dots+X_n$. Then for every constant $c$,
$$\Pr\Bigl(\frac{S_n-n\mu}{\sigma\sqrt n}\le c\Bigr)\to\frac1{\sqrt{2\pi}}\int_{-\infty}^c e^{-x^2/2}\,dx\qquad\text{as }n\to\infty.$$

:::

::: {.proof}

1. Replacing $X_i$ by $(X_i-\mu)/\sigma$, assume $\mu=0$, $\sigma=1$; let $\varphi(u)=E[e^{iuX_1}]$ and $Y_n=S_n/\sqrt n$.

2. *Expansion of $\varphi$.* The $u$-derivatives of $e^{iuX_1}$ of order $1$ and $2$ are bounded by $|X_1|$ and $X_1^2$, which are integrable. Differentiating under the integral twice (@thm-differentiation-under-integral) and using dominated convergence for continuity, $\varphi$ is $C^2$ with $\varphi'(0)=iE[X_1]=0$ and $\varphi''(0)=-E[X_1^2]=-1$. By Taylor's theorem, $\varphi(u)=1-\frac{u^2}2+r(u)$ with $r(u)/u^2\to0$ as $u\to0$.

3. *Characteristic function of $Y_n$.* By independence (@prp-convolution-properties), $\varphi_{Y_n}(u)=\varphi(u/\sqrt n)^n$.

4. For complex numbers of modulus at most $1$, $|a_1\cdots a_n-b_1\cdots b_n|\le\sum_k|a_k-b_k|$ (telescope one factor at a time). With $a_k=\varphi(u/\sqrt n)$ and $b_k=1-\frac{u^2}{2n}$, which has modulus at most $1$ once $n\ge u^2/4$,
$$\Big|\varphi_{Y_n}(u)-\Big(1-\frac{u^2}{2n}\Big)^n\Big|\le n\,\big|r(u/\sqrt n)\big|=u^2\,\frac{|r(u/\sqrt n)|}{u^2/n}\to0 .$$

5. Since $(1-\frac{u^2}{2n})^n\to e^{-u^2/2}$, the characteristic function of $N(0,1)$ (@prp-gaussian-fourier), $\varphi_{Y_n}(u)\to e^{-u^2/2}$ for every $u$. By Lévy's continuity theorem (@thm-levy-continuity), $Y_n\to Z\sim N(0,1)$ weakly.

6. *From weak convergence to the distribution function.* Fix $c$ and $k\ge1$, and let $h$ be continuous with $\mathbf 1_{(-\infty,c]}\le h\le\mathbf 1_{(-\infty,c+1/k]}$. Then $\limsup_n\Pr(Y_n\le c)\le\lim_nE[h(Y_n)]=E[h(Z)]\le\Phi(c+\frac1k)$. Similarly, with $h$ between $\mathbf 1_{(-\infty,c-1/k]}$ and $\mathbf 1_{(-\infty,c]}$, $\liminf_n\Pr(Y_n\le c)\ge\Phi(c-\frac1k)$. Let $k\to\infty$; $\Phi$ is continuous.

:::

::: {#fig-central-limit-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=40cm]
\fill[bar] (-3.310,0) rectangle (-3.170,0.00019);
\fill[bar] (-3.130,0) rectangle (-2.990,0.00039);
\fill[bar] (-2.950,0) rectangle (-2.810,0.00077);
\fill[bar] (-2.770,0) rectangle (-2.630,0.00141);
\fill[bar] (-2.590,0) rectangle (-2.450,0.00245);
\fill[bar] (-2.410,0) rectangle (-2.270,0.00403);
\fill[bar] (-2.230,0) rectangle (-2.090,0.00634);
\fill[bar] (-2.050,0) rectangle (-1.910,0.00954);
\fill[bar] (-1.870,0) rectangle (-1.730,0.01375);
\fill[bar] (-1.690,0) rectangle (-1.550,0.01904);
\fill[bar] (-1.510,0) rectangle (-1.370,0.02539);
\fill[bar] (-1.330,0) rectangle (-1.190,0.03262);
\fill[bar] (-1.150,0) rectangle (-1.010,0.04046);
\fill[bar] (-0.970,0) rectangle (-0.830,0.04846);
\fill[bar] (-0.790,0) rectangle (-0.650,0.05612);
\fill[bar] (-0.610,0) rectangle (-0.470,0.06287);
\fill[bar] (-0.430,0) rectangle (-0.290,0.06816);
\fill[bar] (-0.250,0) rectangle (-0.110,0.07153);
\fill[bar] (-0.070,0) rectangle (0.070,0.07269);
\fill[bar] (0.110,0) rectangle (0.250,0.07153);
\fill[bar] (0.290,0) rectangle (0.430,0.06816);
\fill[bar] (0.470,0) rectangle (0.610,0.06287);
\fill[bar] (0.650,0) rectangle (0.790,0.05612);
\fill[bar] (0.830,0) rectangle (0.970,0.04846);
\fill[bar] (1.010,0) rectangle (1.150,0.04046);
\fill[bar] (1.190,0) rectangle (1.330,0.03262);
\fill[bar] (1.370,0) rectangle (1.510,0.02539);
\fill[bar] (1.550,0) rectangle (1.690,0.01904);
\fill[bar] (1.730,0) rectangle (1.870,0.01375);
\fill[bar] (1.910,0) rectangle (2.050,0.00954);
\fill[bar] (2.090,0) rectangle (2.230,0.00634);
\fill[bar] (2.270,0) rectangle (2.410,0.00403);
\fill[bar] (2.450,0) rectangle (2.590,0.00245);
\fill[bar] (2.630,0) rectangle (2.770,0.00141);
\fill[bar] (2.810,0) rectangle (2.950,0.00077);
\fill[bar] (2.990,0) rectangle (3.130,0.00039);
\fill[bar] (3.170,0) rectangle (3.310,0.00019);
\draw[emph, accent, domain=-4.5:4.5, samples=100] plot (\x,{exp(-(\x/0.18)*(\x/0.18)/(2*29.1667))/(5.4006*sqrt(2*pi))});
\draw[muted] (-4.6,0) -- (4.6,0);
\foreach \s in {20,25,...,50} \node[tick, below] at ({(\s-35)*0.18},0) {$\s$};
\node[lab, accent] at (2.6,0.06) {$N(35,\tfrac{350}{12})$};
\end{tikzpicture}
\end{center}
```

The exact distribution of the sum of $10$ fair dice (bars) and the normal density with the same mean and variance. Already for $n=10$ they are close.

:::

Every trace of the original distribution disappears except $\mu$ and $\sigma^2$. This is why the normal distribution models aggregate data such as measurement errors or heights: each value is a sum of many small, roughly independent effects. In practice one replaces the standardized sum by a standard normal variable for moderately large $n$; the theorem gives no error bound (see the Berry–Esseen theorem). The proof uses characteristic functions, which exist for every distribution, where moment generating functions would need extra assumptions. For a worked use see @exm-clt-dice.

