---
title: "Integrals over the Real Line by Residues"
sources: [mit1804-9]
requires: [math/complex-analysis/residues/residue-theorem]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 9 (sections 9.1 and 9.2), in our own wording; all values are checked by numerical integration. -->

Many real integrals that are hard to do with antiderivatives become easy once we regard the integrand as a function of a complex variable. The idea: close the real line with a large semicircle, show that the semicircle contributes nothing when the integrand decays fast enough, and read off the answer from the residues enclosed.

::: {#thm-rational-real-line .theorem name="Rational integrands on the real line"}
Let $f=P/Q$ be a rational function with $\deg Q\ge\deg P+2$ and no real poles. Then
$$
\int_{-\infty}^{\infty}f(x)\,dx=2\pi i\sum_{\operatorname{Im}z_k>0}\operatorname{Res}(f,z_k),
$$
the sum over the poles in the upper half-plane.
:::

::: {.proof}
1. Let $C_R$ be the upper semicircle $|z|=R$, $\operatorname{Im}z\ge0$, and take $R$ larger than the modulus of every pole. The closed curve consisting of the segment $[-R,R]$ followed by $C_R$ encloses exactly the poles in the upper half-plane. By the residue theorem
$$
\int_{-R}^{R}f(x)\,dx+\int_{C_R}f(z)\,dz=2\pi i\sum_{\operatorname{Im}z_k>0}\operatorname{Res}(f,z_k).
$$

2. We show that $\int_{C_R}f\,dz\to0$. By the estimate in the proof of the fundamental theorem of algebra (@thm-fta-complex), for large $|z|$ there are constants $A,b>0$ with $|P(z)|\le A|z|^p$ and $|Q(z)|\ge b|z|^q$, where $p=\deg P$, $q=\deg Q$. So on $C_R$, $|f(z)|\le\frac AbR^{p-q}\le\frac AbR^{-2}$.

3. The length of $C_R$ is $\pi R$, so by the $ML$ estimate (@prp-ml-inequality), $\left|\int_{C_R}f\,dz\right|\le\frac AbR^{-2}\cdot\pi R=\frac{\pi A}{bR}\to0$.

4. Letting $R\to\infty$ in step 1, and noting that the integral over $\mathbb R$ converges absolutely since $|f(x)|\le C/x^2$ for large $|x|$, gives the formula.
:::

The same argument with a lower semicircle gives $-2\pi i\sum_{\operatorname{Im}z_k<0}\operatorname{Res}(f,z_k)$, a useful check. If $f$ is even, $\int_0^\infty f\,dx=\frac12\int_{-\infty}^\infty f\,dx$.

::: {#exm-real-line .example name="Three integrals"}
1. $\displaystyle\int_{-\infty}^\infty\frac{dx}{1+x^2}$: the pole in the upper half-plane is $i$ with residue $\frac1{2i}$, so the integral is $2\pi i\cdot\frac1{2i}=\pi$.
2. $\displaystyle\int_{-\infty}^\infty\frac{dx}{(x^2+1)(x^2+4)}$: the upper poles are $i$ and $2i$. $\operatorname{Res}_i=\dfrac1{2i\,(4-1)}=\dfrac1{6i}$ and $\operatorname{Res}_{2i}=\dfrac1{(1-4)\,4i}=-\dfrac1{12i}$. The sum is $\dfrac1{12i}$, so the integral is $\dfrac{2\pi i}{12i}=\dfrac\pi6\approx0.5236$.
3. $\displaystyle\int_{-\infty}^\infty\frac{dx}{x^4+1}$: the upper poles are $e^{i\pi/4}$ and $e^{3i\pi/4}$. By $g/h'$ the residue at a root $z$ of $z^4=-1$ is $\frac1{4z^3}=\frac z{4z^4}=-\frac z4$. Their sum is $-\frac14\bigl(e^{i\pi/4}+e^{3i\pi/4}\bigr)=-\frac14\cdot i\sqrt2$, so the integral is $2\pi i\cdot\left(-\frac{i\sqrt2}{4}\right)=\frac{\pi\sqrt2}2=\frac\pi{\sqrt2}\approx2.2214$.
:::

::: {#fig-integrals-over-the-real-line-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.3]
\draw[->] (-1.9,0) -- (2.0,0) node[lab, right] {$\operatorname{Re}z$}; \draw[->] (0,-0.3) -- (0,1.9) node[lab, above] {$\operatorname{Im}z$};
\draw[primary, emph] (-1.5,0) -- (1.5,0); \draw[primary, emph] (1.5,0) arc (0:180:1.5);
\draw[primary, ->] (-0.9,0) -- (-0.5,0); \draw[primary, ->] (1.5,0) arc (0:50:1.5);
\node[lab, primary] at (1.2,1.3) {$C_R$};
\node[hl dot] at (0,0.5) {}; \node[hl dot] at (0,1.0) {}; \node[hollow dot] at (0,-0.5) {}; \node[hollow dot] at (0,-1.0) {};
\draw (-1.5,0) -- (-1.5,-0.08) node[below, tick] {$-R$}; \draw (1.5,0) -- (1.5,-0.08) node[below, tick] {$R$};
\end{tikzpicture}
\end{center}
```

Closing the real line with the upper semicircle $C_R$ encloses only the poles in the upper half-plane (filled dots).

:::
