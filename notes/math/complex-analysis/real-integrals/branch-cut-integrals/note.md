---
title: "Integrals with Branch Cuts: the Keyhole Contour"
sources: [mit1804-9]
requires: [math/complex-analysis/residues/residue-theorem]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 9 (section 9.5), in our own wording; values checked numerically. -->

Integrals over $[0,\infty)$ of functions like $x^{a-1}/(1+x)$ are not integrals over a whole line, so the semicircle trick does not apply, and the integrand $z^{a-1}$ is multiple-valued. The remedy is to use the multi-valuedness: go around the origin once on a keyhole contour. The function takes two different values on the two sides of the cut, and the difference is exactly what the real integral picks up.

::: {#thm-keyhole .theorem name="A keyhole integral"}
For $0<a<1$,
$$
\int_0^\infty\frac{x^{a-1}}{1+x}\,dx=\frac\pi{\sin\pi a}.
$$
:::

::: {.proof}
1. Let $f(z)=\dfrac{z^{a-1}}{1+z}$ with $z^{a-1}=e^{(a-1)\log z}$ and the branch $0<\arg z<2\pi$. The cut is $[0,\infty)$. On the upper side of the cut ($\arg z=0$) $z^{a-1}=x^{a-1}$; on the lower side ($\arg z=2\pi$) $z^{a-1}=x^{a-1}e^{2\pi i(a-1)}=x^{a-1}e^{2\pi ia}$.

2. Take the keyhole contour $C$: from $\varepsilon$ to $R$ along the upper side of the cut ($C_1$), counterclockwise around the circle $C_R$, from $R$ back to $\varepsilon$ along the lower side ($C_2$), and clockwise around the small circle $C_\varepsilon$.

3. The only singularity of $f$ inside $C$ is the pole $z=-1=e^{i\pi}$ (on our branch), with residue $\dfrac{(e^{i\pi})^{a-1}}1=e^{i\pi(a-1)}=-e^{i\pi a}$. By the residue theorem $\oint_Cf\,dz=2\pi i\cdot(-e^{i\pi a})$.

4. The two straight pieces give $\int_{C_1}f\,dz=\int_\varepsilon^R\frac{x^{a-1}}{1+x}dx$ and $\int_{C_2}f\,dz=-e^{2\pi ia}\int_\varepsilon^R\frac{x^{a-1}}{1+x}dx$, since the direction is reversed and the values are multiplied by $e^{2\pi ia}$. Hence the sum is $(1-e^{2\pi ia})I(\varepsilon,R)$.

5. The circles vanish in the limit. On $C_R$, $|f|\le\dfrac{R^{a-1}}{R-1}$, and the length is $2\pi R$, so the integral is at most $\dfrac{2\pi R^{a}}{R-1}\to0$ as $R\to\infty$ since $a<1$. On $C_\varepsilon$, $|f|\le\dfrac{\varepsilon^{a-1}}{1-\varepsilon}$ and the length is $2\pi\varepsilon$, so the integral is $O(\varepsilon^a)\to0$ since $a>0$.

6. Letting $\varepsilon\to0$, $R\to\infty$: $(1-e^{2\pi ia})I=-2\pi i\,e^{i\pi a}$ with $I=\int_0^\infty\frac{x^{a-1}}{1+x}dx$.

7. Solve: $I=\dfrac{-2\pi i\,e^{i\pi a}}{1-e^{2\pi ia}}=\dfrac{-2\pi i}{e^{-i\pi a}-e^{i\pi a}}=\dfrac{-2\pi i}{-2i\sin\pi a}=\dfrac\pi{\sin\pi a}$.
:::

::: {#exm-keyhole .example name="Reduction to the keyhole integral"}
1. $a=\frac12$: $\displaystyle\int_0^\infty\frac{dx}{\sqrt x(1+x)}=\pi$ (check: substitute $x=t^2$ to get $2\int_0^\infty\frac{dt}{1+t^2}=\pi$).
2. $\displaystyle\int_0^\infty\frac{x^{-1/2}}{1+x^2}\,dx$: with $t=x^2$, $dx=\frac{dt}{2\sqrt t}$, the integral is $\frac12\int_0^\infty\frac{t^{-3/4}}{1+t}dt$, the case $a=\frac14$. The value is $\dfrac12\cdot\dfrac\pi{\sin(\pi/4)}=\dfrac\pi{\sqrt2}\approx2.221$.
3. $\displaystyle\int_0^\infty\frac{dx}{1+x^3}$: $t=x^3$ gives $\frac13\int_0^\infty\frac{t^{-2/3}}{1+t}dt$, the case $a=\frac13$. The value is $\dfrac13\cdot\dfrac\pi{\sin(\pi/3)}=\dfrac{2\pi}{3\sqrt3}\approx1.209$.
:::

::: {#fig-branch-cut-integrals-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.4]
\draw[->] (-1.7,0) -- (2.1,0); \draw[->] (0,-1.6) -- (0,1.7);
\draw[primary, emph] (0.22,0.07) -- (1.55,0.07); \draw[primary, emph] (0.22,-0.07) -- (1.55,-0.07);
\draw[primary, emph] (1.55,0.07) arc (2.6:357.4:1.55);
\draw[primary, emph] (0.22,0.07) arc (18:342:0.23);
\draw[primary, ->] (0.6,0.07) -- (1.0,0.07); \draw[primary, ->] (1.0,-0.07) -- (0.6,-0.07);
\node[hl dot] at (-0.8,0) {}; \node[lab, below, accent] at (-0.8,-0.05) {$-1$};
\node[lab, primary] at (1.0,0.3) {$C_1$}; \node[lab, primary] at (1.0,-0.3) {$C_2$}; \node[lab, primary] at (-1.35,1.1) {$C_R$};
\end{tikzpicture}
\end{center}
```

The keyhole contour for $z^{a-1}/(1+z)$ around the cut $[0,\infty)$; the pole is at $-1$.

:::
