---
title: "Winding Numbers and the Principle of the Argument"
sources: [mit1804-11]
requires: [math/complex-analysis/residues/residue-theorem]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 11 (sections 11.1 and 11.2), in our own wording; the integrality of the winding number is proved here, the course notes take it as a definition. -->

The logarithmic derivative $f'/f$ has simple poles exactly at the zeros and poles of $f$, with residues equal to their orders. Integrating it around a curve therefore *counts* the zeros and poles inside. On the other hand, the integral measures how often the image curve winds around $0$. Putting these two descriptions together gives a way to count zeros by looking at pictures.

::: {#def-winding-number .definition name="Winding number"}
For a closed curve $\gamma$ not passing through $z_0$, the *winding number* (index) of $\gamma$ about $z_0$ is
$$
\operatorname{Ind}(\gamma,z_0)=\frac1{2\pi i}\oint_\gamma\frac{dz}{z-z_0}.
$$
:::

For a counterclockwise circle around $z_0$ this is $1$ by @thm-integral-of-power, and it is $0$ for a curve not enclosing $z_0$ (@cor-circle-integral). The next statement shows that in general it is an integer, the net number of counterclockwise turns.

::: {#prp-winding-integer .proposition name="The winding number is an integer"}
$\operatorname{Ind}(\gamma,z_0)\in\mathbb Z$, and it is the net number of times $\gamma$ goes counterclockwise around $z_0$.
:::

::: {.proof}
1. Let $\gamma:[a,b]\to\mathbb C$ be piecewise smooth, closed, and put $h(t)=\int_a^t\frac{\gamma'(s)}{\gamma(s)-z_0}\,ds$.

2. Then $h'(t)=\dfrac{\gamma'(t)}{\gamma(t)-z_0}$, so $\dfrac{d}{dt}\Bigl[e^{-h(t)}\bigl(\gamma(t)-z_0\bigr)\Bigr]=e^{-h}\bigl(-h'(\gamma-z_0)+\gamma'\bigr)=0$.

3. Hence $e^{-h(t)}(\gamma(t)-z_0)$ is constant; at $t=a$ it equals $\gamma(a)-z_0$. At $t=b$, $\gamma(b)=\gamma(a)$, so $e^{-h(b)}=1$, thus $h(b)\in2\pi i\mathbb Z$ and $\operatorname{Ind}=h(b)/2\pi i\in\mathbb Z$.

4. Moreover $\gamma(t)-z_0=(\gamma(a)-z_0)e^{h(t)}$, so $\operatorname{Im}h(t)$ is a continuous choice of the angle of $\gamma(t)-z_0$; the total change of angle over the loop is $2\pi\operatorname{Ind}$.
:::

::: {#thm-log-derivative-integral .theorem name="Counting zeros and poles by the logarithmic derivative"}
Let $C$ be a simple closed counterclockwise curve and $f$ analytic on and inside $C$ except for finitely many poles inside, with no zeros or poles on $C$. Let $Z_{f,C}$ be the number of zeros and $P_{f,C}$ the number of poles inside $C$, each counted with multiplicity. Then
$$
\frac1{2\pi i}\oint_C\frac{f'(z)}{f(z)}\,dz=Z_{f,C}-P_{f,C}.
$$
:::

::: {.proof}
1. By the residue theorem it suffices to find the residues of $f'/f$ at its singularities, which can only be zeros and poles of $f$.

2. *Zero of order $m$ at $z_0$.* Write $f(z)=(z-z_0)^mg(z)$ with $g$ analytic and nonzero near $z_0$. Then
$$
\frac{f'}f=\frac{m(z-z_0)^{m-1}g+(z-z_0)^mg'}{(z-z_0)^mg}=\frac m{z-z_0}+\frac{g'}g,
$$
and $g'/g$ is analytic near $z_0$. So $f'/f$ has a simple pole at $z_0$ with residue $m$.

3. *Pole of order $m$.* Write $f=(z-z_0)^{-m}g$ with $g$ analytic and nonzero. The same computation gives $\dfrac{f'}f=\dfrac{-m}{z-z_0}+\dfrac{g'}g$: a simple pole with residue $-m$.

4. By the residue theorem the integral is $2\pi i$ times the sum of the residues, $\sum m_{\text{zeros}}-\sum m_{\text{poles}}$.
:::

::: {#thm-argument-principle .theorem name="Argument principle"}
Under the hypotheses above, $f\circ C$ is a closed curve not passing through $0$ and
$$
\operatorname{Ind}(f\circ C,0)=Z_{f,C}-P_{f,C}.
$$
That is, as $z$ goes once around $C$, the point $f(z)$ goes around $0$ a net $Z-P$ times counterclockwise.
:::

::: {.proof}
Substitute $w=f(z)$, $dw=f'(z)\,dz$ in the integral of @thm-log-derivative-integral: $\oint_C\frac{f'(z)}{f(z)}dz=\oint_{f\circ C}\frac{dw}w=2\pi i\operatorname{Ind}(f\circ C,0)$. Now divide by $2\pi i$ and use the previous theorem.
:::

::: {#cor-argument-shifted .corollary name="Winding around another point"}
If $f\circ C$ does not pass through $-1$, then $\operatorname{Ind}(f\circ C,-1)=Z_{1+f,C}-P_{f,C}$.
:::

::: {.proof}
Apply @thm-argument-principle to $1+f$, which has the same poles as $f$: $\operatorname{Ind}((1+f)\circ C,0)=Z_{1+f,C}-P_{f,C}$, and the curve $(1+f)\circ C$ winds around $0$ exactly as $f\circ C$ winds around $-1$.
:::

::: {#exm-argument-principle .example name="Winding of $z^2+z$"}
$f(z)=z^2+z=z(z+1)$ has zeros at $0$ and $-1$ and no poles.

1. $C_1:|z|=2$ contains both zeros, so $f\circ C_1$ winds $2$ times around $0$.
2. $C_2:|z|=1/2$ contains only $0$, so it winds once.
3. $C_3:|z|=1$ passes through the zero $-1$: $f\circ C_3$ passes through $0$ and the principle does not apply.
For $f(z)=z^3$ and the unit circle, $f\circ C(t)=e^{3it}$ winds $3$ times, the order of the zero at the origin.
:::

::: {#fig-principle-of-the-argument-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.8]
\begin{scope}
\draw[->] (-2.7,0) -- (2.7,0); \draw[->] (0,-2.3) -- (0,2.3);
\draw[emph, primary] (0,0) circle (2); \draw[emph, accent] (0,0) circle (0.6);
\node[hl dot] at (0,0) {}; \node[hl dot] at (-1,0) {};
\node[lab] at (0,-2.8) {$z$-plane, $C_1$ and $C_2$};
\end{scope}
\draw[->, emph] (3.1,0) -- (4.2,0) node[midway, above, lab] {$z^2+z$};
\begin{scope}[xshift=7.7cm]
\draw[->] (-1.4,0) -- (3.2,0); \draw[->] (0,-2.3) -- (0,2.3);
\draw[emph, primary, domain=0:360, samples=120, smooth, variable=\t] plot ({0.45*(4*cos(2*\t)+2*cos(\t))}, {0.45*(4*sin(2*\t)+2*sin(\t))});
\draw[emph, accent, domain=0:360, samples=80, smooth, variable=\t] plot ({0.45*(0.36*cos(2*\t)+0.6*cos(\t))}, {0.45*(0.36*sin(2*\t)+0.6*sin(\t))});
\node[hl dot] at (0,0) {};
\node[lab] at (1.5,-2.8) {$w$-plane: $f\circ C_1$ winds twice, $f\circ C_2$ once};
\end{scope}
\end{tikzpicture}
\end{center}
```

The images of two circles under $f(z)=z^2+z$: the outer curve winds twice around $0$, the inner curve once.

:::
