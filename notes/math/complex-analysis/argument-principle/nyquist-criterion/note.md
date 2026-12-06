---
title: "The Nyquist Criterion for Stability"
sources: [mit1804-11]
requires: [math/complex-analysis/argument-principle/principle-of-the-argument]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 11 (sections 11.3 and 11.4) and problem set 9, in our own wording; Black's formula is accepted from control theory, as in the course. The plots are checked at a few frequencies. -->

A linear time-invariant system is described by a system function $G(s)$, a meromorphic function of the Laplace variable $s$. It is stable when all poles of $G$ lie in the left half-plane (@sec-math-differential-equations-fourier-and-laplace-transfer-functions-and-poles). Feeding the output back with gain $k$ changes the poles, and the Nyquist criterion decides stability of the new system just by looking at a curve in the plane.

::: {#def-system-stability .definition name="Stable system and closed loop"}
A system with system function $G(s)$ is *stable* if all its poles have negative real part, *unstable* if some pole has positive real part, and *marginally stable* if no pole has positive real part but some are on the imaginary axis. With *negative feedback* of gain $k$ the *closed loop* system function is (Black's formula)
$$
G_{CL}(s)=\frac{G(s)}{1+kG(s)};
$$
$G$ is then the *open loop* system function.
:::

::: {#prp-closed-loop-poles .proposition name="Poles of the closed loop"}
Let $G=N/D$ be rational with $N,D$ polynomials without common root. The poles of $G_{CL}$ are exactly the zeros of $1+kG$ (equivalently of $D+kN$).
:::

::: {.proof}
$G_{CL}=\dfrac{N/D}{1+kN/D}=\dfrac N{D+kN}$. A root $s_0$ of $D+kN$ is a pole of $G_{CL}$ unless $N(s_0)=0$, in which case $D(s_0)=0$ as well, contradicting the absence of common roots. So the poles are the roots of $D+kN$, which are the zeros of $1+kG=(D+kN)/D$ (the poles of $G$ are not zeros of it). In particular the poles of $G$ itself cancel and are not poles of $G_{CL}$.
:::

::: {#exm-closed-loop .example name="Feedback can stabilize or destabilize"}
1. $G=\dfrac{s+1}{s-1}$, $k=2$: $G$ has a pole at $s=1$ (unstable). $G_{CL}=\dfrac{s+1}{(s-1)+2(s+1)}=\dfrac{s+1}{3s+1}$ with its only pole at $-1/3$: stable. Feedback stabilized the system.
2. $G=\dfrac{s-1}{s+1}$, $k=2$: $G$ is stable, but $G_{CL}=\dfrac{s-1}{(s+1)+2(s-1)}=\dfrac{s-1}{3s-1}$ has its pole at $1/3$: unstable. Feedback destabilized it.
:::

The Nyquist plot represents the image of the imaginary axis, the boundary of the right half-plane, under $kG$.

::: {#def-nyquist-plot .definition name="Nyquist plot"}
The *Nyquist plot* of $G$ with gain $k$ is the curve $\omega\mapsto kG(i\omega)$, $-\infty<\omega<\infty$: the image of the imaginary axis $\gamma(\omega)=i\omega$ under $kG$, traversed as $\omega$ increases.
:::

::: {#thm-nyquist .theorem name="Nyquist criterion"}
Let $G$ be meromorphic with finitely many poles and zeros in the closed right half-plane, no poles on the imaginary axis, and $G(s)\to0$ as $|s|\to\infty$. Let $P$ be the number of poles of $G$ in the open right half-plane. Then the closed loop system with gain $k$ is stable if and only if
$$
\operatorname{Ind}(kG\circ\gamma,-1)=P,
$$
that is, if and only if the Nyquist plot winds around $-1$ exactly $P$ times counterclockwise.
:::

The idea is to count the zeros of $1+kG$ in the right half-plane, which are the unstable poles of $G_{CL}$ by the proposition, with the argument principle on a half-disk.

::: {.proof}
1. Let $C_R$ be the curve consisting of the segment of the imaginary axis from $-iR$ to $iR$, followed by the right semicircle $|s|=R$ from $iR$ back to $-iR$. It encloses the right half-disk and is traversed *clockwise*. For $R$ large, all zeros and poles of $1+kG$ in the right half-plane lie inside.

2. Apply @cor-argument-shifted to $kG$ and $C_R$, remembering the clockwise orientation (which changes the sign): $-\operatorname{Ind}(kG\circ C_R,-1)=Z_{1+kG,C_R}-P_{kG,C_R}$. Here $P_{kG,C_R}=P$ and $Z_{1+kG}$ is the number of unstable poles of $G_{CL}$ (by the proposition).

3. So the closed loop is stable iff $Z=0$ iff $\operatorname{Ind}(kG\circ C_R,-1)=P$.

4. As $R\to\infty$, $G\to0$ on the semicircle, so $kG\circ(\text{semicircle})$ shrinks to the point $0$ and $kG\circ C_R$ becomes the Nyquist plot $kG\circ\gamma$. The winding number around $-1$ is an integer depending continuously on the curve, hence the same in the limit.
:::

::: {#exm-nyquist-circles .example name="Nyquist plots that are circles"}
1. $G=\dfrac1{s+1}$, $k=1$. $G$ is a fractional linear transformation, so it maps the imaginary axis to a circle: $G(i\omega)=\dfrac{1-i\omega}{1+\omega^2}$, with $G(0)=1$, $G(\pm\infty)=0$, so the circle has centre $\frac12$ and radius $\frac12$ (traversed clockwise). It does not enclose $-1$, so the winding number is $0=P$: stable (indeed $G_{CL}=\frac1{s+2}$). A different gain $k$ only scales the circle.
2. $G=\dfrac{s+1}{s-1}$ ($P=1$), $k=2$. $|G(i\omega)|=1$ for all $\omega$, so $kG(i\omega)$ moves on the circle of radius $2$ about $0$. At $\omega=0$ it is $-2$; at $\omega=1$ it is $2\cdot\frac{1+i}{-1+i}=-2i$; at $\omega\to\pm\infty$ it is $2$. So the circle is traversed once counterclockwise and encloses $-1$: winding number $1=P$, stable, as found in the example above.
3. $G=\dfrac{s-1}{s+1}$ ($P=0$), $k=2$: again the circle of radius $2$, now traversed clockwise (at $\omega=0$ the value is $-2$, at $\omega=1$ it is $2i$), winding number $-1\ne P=0$: unstable.
:::

::: {#fig-nyquist-criterion-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.9]
\draw[->] (-2.8,0) -- (2.8,0) node[lab, right] {$\operatorname{Re}$}; \draw[->] (0,-2.6) -- (0,2.6) node[lab, above] {$\operatorname{Im}$};
\draw[emph, primary] (0,0) circle (2);
\draw[primary, ->] (-2,0) arc (180:225:2);
\node[hl dot] at (-1,0) {}; \node[lab, above left, accent] at (-1,0) {$-1$};
\node[lab, primary] at (1.8,1.8) {$2G(i\omega)$};
\end{tikzpicture}
\end{center}
```

Nyquist plot of $G=\frac{s+1}{s-1}$ with $k=2$: a circle of radius $2$ traversed once counterclockwise (arrow), winding once around $-1$.

:::
