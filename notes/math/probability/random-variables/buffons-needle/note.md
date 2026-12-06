---
title: "Buffon's Needle"
sources: [cs70-20.6]
requires: [math/probability/random-variables/continuous-random-variables, math/probability/random-variables/indicator-variables]
aliases: [math/probability/continuous/buffons-needle]   # old ids (moved)
status: draft
---
---
---

<!-- Rewritten 2026-12-06 in review after CS 70 (Fall 2020) Note 20, optional section on Buffon's needle, in our own words; the remark with the second proof turned into prose. -->

Throw a needle of length $\ell$ onto a floor ruled with parallel lines $\ell$ apart. It crosses a line with probability $\frac2\pi$, so counting crossings over many throws estimates $\pi$ (@thm-law-of-large-numbers). There are two proofs: one integrates a joint density, the other uses only linearity of expectation.

::: {#fig-buffons-needle-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.3cm,y=1.3cm]
\foreach \y in {0,2} \draw[emph, muted] (-0.3,\y) -- (4.6,\y);
\draw[bold, accent] (1.626,-0.169) -- (2.774,1.469);
\fill[ink] (2.2,0.65) circle[pt];
\draw[faint, dashed] (2.2,0.65) -- (2.2,1.9);
\draw[<->, primary] (1.300,0) -- node[lab, left] {$Y$} (1.300,0.65);
\draw[faint, dashed] (1.200,0.65) -- (2.2,0.65);
\draw[primary] (2.2,1.15) arc[start angle=90, end angle=55, radius=0.5];
\node[lab, primary] at (2.35,1.4) {$\Theta$};
\draw[<->, muted] (4.3,0) -- node[lab, right] {$\ell$} (4.3,2);
\end{tikzpicture}
\end{center}
```

The position of the needle: the distance $Y$ from its midpoint to the nearest line, and its angle $\Theta$ to the normal. It crosses a line when $Y\le\frac\ell2\cos\Theta$.

:::

::: {#thm-buffons-needle .theorem name="Buffon's needle"}

A needle of length $\ell$ thrown at random onto a floor with parallel lines at distance $\ell$ apart crosses a line with probability $\dfrac2\pi$.

:::

::: {.proof}

1. Let $Y\in[0,\frac\ell2]$ be the distance from the midpoint to the nearest line and $\Theta\in[-\frac\pi2,\frac\pi2]$ the angle to the normal. A random throw means $(Y,\Theta)$ is uniform on this rectangle of area $\frac{\pi\ell}2$, with joint density $\frac2{\pi\ell}$.

2. The ends lie at distance $\frac\ell2\cos\Theta$ from the midpoint along the normal, so the needle crosses a line exactly when $Y\le\frac\ell2\cos\Theta$.

3. Integrating the density over this region (@def-joint-density),
   $$\Pr\Bigl(Y\le\tfrac\ell2\cos\Theta\Bigr)=\int_{-\pi/2}^{\pi/2}\int_0^{(\ell/2)\cos\theta}\frac2{\pi\ell}\,dy\,d\theta=\int_{-\pi/2}^{\pi/2}\frac{\cos\theta}\pi\,d\theta=\frac2\pi.$$

:::

::: {#fig-buffons-needle-2}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.3cm,y=2.4cm]
\fill[shade, domain=-1.5708:1.5708, samples=60] (-1.5708,0) -- plot (\x,{cos(\x r)}) -- (1.5708,0) -- cycle;
\draw[cell frame, fill=none] (-1.5708,0) rectangle (1.5708,1);
\draw[emph, primary, domain=-1.5708:1.5708, samples=60] plot (\x,{cos(\x r)});
\draw[->, muted] (-2,0) -- (2.1,0) node[lab, right] {$\theta$};
\draw[->, muted] (0,0) -- (0,1.3) node[lab, above] {$y$};
\node[tick, below] at (-1.5708,0) {$-\frac\pi2$}; \node[tick, below] at (1.5708,0) {$\frac\pi2$};
\node[tick, left] at (-1.6,1) {$\frac\ell2$};
\node[lab, primary] at (1.4,0.75) {$y=\frac\ell2\cos\theta$};
\end{tikzpicture}
\end{center}
```

$(\Theta,Y)$ is uniform on the rectangle; the needle crosses a line when the point lies in the shaded region, whose share of the rectangle is $\frac2\pi$.

:::

**Second proof: Buffon's noodle.** Take lines at distance $1$ and let $p$ be the crossing probability of a needle of length $1$. Since it crosses at most one line (except with probability $0$), $p$ equals the expected number of crossings (@prp-expectation-of-indicator).

1. Cutting a needle into $m$ equal pieces and using linearity (@thm-linearity-of-expectation), a piece of length $\frac1m$ has $\frac pm$ expected crossings; adding pieces, a needle of any length $\ell$ has $\ell p$.

2. Linearity needs no independence, so the same holds for needles joined end to end at hinges, and in the limit for any curve: the expected number of crossings is its length times $p$.

3. A circle of diameter $1$ has length $\pi$ and crosses the lines exactly twice. So $\pi p=2$, and $p=\frac2\pi$.

The limits in steps 1 and 2 need a continuity argument not given here; the first proof is complete.
