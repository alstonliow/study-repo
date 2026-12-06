---
title: "The Laplace Transform as an Analytic Function"
sources: [mit1804-12, mit1804-13]
requires: [math/complex-analysis/analytic-continuation-and-transforms/gamma-function, math/differential-equations/fourier-and-laplace/laplace-transform, math/complex-analysis/real-integrals/fourier-transform-by-residues]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 12 (sections 12.4, 12.8, 12.9) and topic 13 (section 13.4), in our own wording; the table of transforms and the differential-equation use are in @sec-math-differential-equations-fourier-and-laplace-laplace-transform and @sec-math-differential-equations-fourier-and-laplace-inverse-laplace-and-ivps. Here we add what complex analysis contributes: analyticity, the link to the Gamma function, and the inversion formula by residues. -->

The Laplace transform $F(s)=\int_0^\infty f(t)e^{-st}\,dt$ is defined for complex $s$. We now use this: $F$ is an analytic function of $s$ in a half-plane, it can be continued, and $f$ can be recovered from the singularities of $F$ by residues.

::: {#def-exponential-type .definition name="Exponential type"}
$f$ has *exponential type $a$* if there is $M$ with $|f(t)|\le Me^{at}$ for all $t\ge0$.
:::

For example $e^{ct}$ has type $\operatorname{Re}c$; $1$ and $\cos\omega t$ have type $0$; $t^n$ has type $a$ for every $a>0$ (since $t^n\le M_ae^{at}$).

::: {#thm-laplace-analytic .theorem name="Analyticity of the Laplace transform"}
If $f$ is piecewise continuous of exponential type $a$, then $F(s)=\int_0^\infty f(t)e^{-st}dt$ converges absolutely for $\operatorname{Re}s>a$ and is analytic there, with $F'(s)=-\int_0^\infty tf(t)e^{-st}dt$.
:::

::: {.proof}
1. For $\operatorname{Re}s=x>a$: $|f(t)e^{-st}|\le Me^{-(x-a)t}$, which is integrable on $[0,\infty)$. So $F(s)$ converges absolutely.

2. Let $F_N(s)=\int_0^Nf(t)e^{-st}dt$; it is analytic in $s$ (differentiate under the integral sign over a compact interval). On $\operatorname{Re}s\ge a+\delta$ we have $|F(s)-F_N(s)|\le\int_N^\infty Me^{-\delta t}dt=\frac M\delta e^{-\delta N}\to0$, uniformly. By @lem-uniform-limit, $F$ is analytic on $\operatorname{Re}s>a$.

3. The same differentiation under the integral gives the formula for $F'$, with the extra factor $t$ (also of exponential type $a+\varepsilon$ for every $\varepsilon>0$).
:::

::: {#prp-laplace-power .proposition name="Laplace transform of a power"}
For $\operatorname{Re}a>0$ and $\operatorname{Re}s>0$,
$$
\mathcal L\bigl(t^{a-1}\bigr)(s)=\int_0^\infty t^{a-1}e^{-st}\,dt=\frac{\Gamma(a)}{s^a},
$$
with $s^a=e^{a\log s}$ on the principal branch. In particular $\mathcal L(t^n)=\dfrac{n!}{s^{n+1}}$.
:::

::: {.proof}
1. For real $s>0$ substitute $u=st$: $\int_0^\infty t^{a-1}e^{-st}dt=\int_0^\infty\frac{u^{a-1}}{s^{a-1}}e^{-u}\frac{du}s=s^{-a}\Gamma(a)$.

2. Both sides are analytic in $s$ on $\operatorname{Re}s>0$ (the left side by the theorem, the right side as a composition of analytic functions on the principal branch) and agree for real $s>0$, a set with limit points. By @thm-continuation-unique they agree on the whole half-plane.

3. For $a=n+1$ this gives $\Gamma(n+1)/s^{n+1}=n!/s^{n+1}$.
:::

The inverse transform is obtained from the singularities of $F$: the extension of $F$ beyond its half-plane of convergence (@exm-continuation-examples) is what is needed.

::: {#thm-laplace-inversion .theorem name="Inversion by residues"}
Let $F=P/Q$ be a rational function with $\deg Q\ge\deg P+1$ and poles $s_1,\dots,s_m$, and let $f(t)=\sum_k\operatorname{Res}\bigl(F(s)e^{st},s_k\bigr)$ for $t>0$. Then $f$ has exponential type $\max_k\operatorname{Re}s_k+\varepsilon$ and $\mathcal L f=F$ for $\operatorname{Re}s>\max\operatorname{Re}s_k$. Moreover, for $c>\max\operatorname{Re}s_k$ and $t>0$,
$$
f(t)=\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}F(s)e^{st}\,ds .
$$
:::

::: {.proof}
1. *The residue form is the Laplace inverse.* By partial fractions $F$ is a sum of terms $\dfrac{A}{(s-s_k)^j}$. For each, the residue of $e^{st}\dfrac A{(s-s_k)^j}$ at $s_k$ is $A\dfrac{t^{j-1}}{(j-1)!}e^{s_kt}$, whose Laplace transform is $\dfrac{A}{(s-s_k)^{j}}$ for $\operatorname{Re}s>\operatorname{Re}s_k$ (@prp-laplace-power with a shift). Summing, $\mathcal Lf=F$.

2. *The integral form.* For $R$ large, close the segment from $c-iR$ to $c+iR$ with the arc $C_R$ of the circle $|s-c|=R$ to the left of the line, counterclockwise. All poles are inside, so $\frac1{2\pi i}\Bigl(\int_{c-iR}^{c+iR}+\int_{C_R}\Bigr)F(s)e^{st}ds=\sum_k\operatorname{Res}(Fe^{st},s_k)=f(t)$.

3. On $C_R$ we have $|F|\le M_R\to0$ (as $F=O(1/|s|)$) and $|e^{st}|=e^{t\operatorname{Re}s}$. Parametrize $s=c+Re^{i\theta}$, $\theta\in[\pi/2,3\pi/2]$: $\left|\int_{C_R}Fe^{st}ds\right|\le M_Re^{ct}R\int_{\pi/2}^{3\pi/2}e^{tR\cos\theta}d\theta=2M_Re^{ct}R\int_0^{\pi/2}e^{-tR\sin\phi}d\phi\le M_Re^{ct}\frac\pi t$, by the estimate $\sin\phi\ge2\phi/\pi$ of Jordan's lemma (@lem-jordan).

4. Hence the arc integral tends to $0$ and the line integral tends to $2\pi i\,f(t)$.
:::

::: {#exm-laplace-inversion .example name="Inverse transforms by residues"}
1. $F=\dfrac1{s^2+1}$: the poles $\pm i$ give $\operatorname{Res}\dfrac{e^{st}}{s^2+1}=\dfrac{e^{it}}{2i}$ at $i$ and $\dfrac{e^{-it}}{-2i}$ at $-i$; the sum is $\dfrac{e^{it}-e^{-it}}{2i}=\sin t$.
2. $F=\dfrac1{(s+1)^2}$: the double pole $-1$ gives $\dfrac d{ds}e^{st}\Big|_{s=-1}=te^{-t}$.
3. $F=\dfrac1{s(s+1)}$: residues $1$ at $0$ and $-e^{-t}$ at $-1$, so $f(t)=1-e^{-t}$.
:::

::: {#prp-delay .proposition name="Delay"}
If $f(t)=0$ for $t<0$ and $h(t)=f(t-\tau)$ with $\tau>0$, then $H(s)=e^{-s\tau}F(s)$.
:::

::: {.proof}
$H(s)=\int_\tau^\infty f(t-\tau)e^{-st}dt=\int_0^\infty f(u)e^{-s(u+\tau)}du=e^{-s\tau}F(s)$ with $u=t-\tau$.
:::

::: {#exm-feedback-delay .example name="Feedback with delay"}
A closed loop with a delay $\tau$ in the feedback has the system function $G_{CL}(s)=\dfrac{G(s)}{1+ke^{-s\tau}G(s)}$. It is no longer rational: for $G=1$, $k=1$, $\tau=1$, $G_{CL}=\dfrac1{1+e^{-s}}$ has poles wherever $e^{-s}=-1$, that is $s=i\pi(2n+1)$, $n\in\mathbb Z$: infinitely many poles, all on the imaginary axis, so the system is marginally stable.
:::
