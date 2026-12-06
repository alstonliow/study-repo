---
title: "Analytic Continuation"
sources: [mit1804-13]
requires: [math/complex-analysis/series-and-singularities/poles-and-zeros]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 13 (sections 13.1 and 13.2), in our own wording. -->

A function given by a power series or an integral is often defined only on a limited region, for example a disk of convergence or a half-plane, yet the formula behind it makes sense, in a different guise, on a much larger region. Analytic continuation is the process of extending the function there. The identity theorem shows that the extension, if it exists, is unique.

::: {#def-analytic-continuation .definition name="Analytic continuation"}
Let $f$ be analytic on a region $\Omega$ and $\Omega\subseteq\Omega'$. $f$ *can be analytically continued to $\Omega'$* if there is a function $\tilde f$ analytic on $\Omega'$ with $\tilde f=f$ on $\Omega$. One usually writes $f$ again for $\tilde f$.
:::

::: {#thm-continuation-unique .theorem name="Uniqueness of analytic continuation"}
Let $f,g$ be analytic on a connected region $\Omega'$. If $f=g$ on a set with a limit point in $\Omega'$ (for example an open subset, a line segment or a ray), then $f=g$ on all of $\Omega'$. Consequently a function on $\Omega$ has at most one analytic continuation to a connected region $\Omega'\supseteq\Omega$.
:::

::: {.proof}
This is the identity theorem (@thm-identity) for $f-g$. For the corollary, two continuations to $\Omega'$ agree on $\Omega$, which is open and nonempty, so they agree everywhere.
:::

Connectedness is essential: on $\mathbb C\setminus\mathbb R$ the functions equal to $1$ everywhere and equal to $1$ above, $0$ below the real axis are analytic, agree on the upper half-plane and differ below.

::: {#exm-continuation-examples .example name="Continuations"}
1. $f(z)=\sum_{n\ge0}z^n$ converges on $|z|<1$ and equals $\frac1{1-z}$ there. The right side is analytic on $\mathbb C\setminus\{1\}$, so $f$ continues to $\mathbb C\setminus\{1\}$, although the series diverges for $|z|\ge1$.
2. $F(s)=\int_0^\infty e^{3t}e^{-st}\,dt=\dfrac1{s-3}$ for $\operatorname{Re}s>3$ (the integral converges only there). It continues to $\mathbb C\setminus\{3\}$. This is used implicitly whenever one writes an inverse Laplace transform as a sum of residues of $F$ over *all* poles, including those in the half-plane where the integral did not converge.
3. The two branches $f(z)=\log z$ with $0<\arg z<2\pi$ and $g(z)=\log z$ with $-\pi<\arg z<\pi$ agree on the first quadrant but not on the lower half-plane, where they differ by $2\pi i$. This does not contradict the theorem: both are defined on a common region, $\mathbb C\setminus\mathbb R$, which is not connected, and they agree on one component only.
:::

::: {#rmk-analytic-continuation-1 .remark name="Continuation along different paths"}
Continuing a function along two different paths can give different values when the paths enclose a singularity, and this is exactly what multi-valued functions are: continuing $\log$ once around the origin adds $2\pi i$; continuing $\sqrt z$ once around changes its sign. The branch cuts of the earlier notes are the device to forbid such loops, so that the continuation is single-valued.
:::

::: {#fig-analytic-continuation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.1]
\draw[->] (-1.8,0) -- (3.6,0); \draw[->] (0,-1.7) -- (0,1.7);
\fill[regionA] (0,0) circle (1.2); \draw[emph, primary] (0,0) circle (1.2);
\node[hl dot] at (1,0) {}; \node[lab, below right, accent] at (1,0) {$1$};
\node[lab, primary] at (-0.5,0.5) {$\sum z^n$};
\draw[accent] (2,1.4) node[lab] {$\dfrac1{1-z}$ on $\mathbb C\setminus\{1\}$};
\end{tikzpicture}
\end{center}
```

The series (shaded disk) continues to the whole plane except the single point $z=1$.

:::
