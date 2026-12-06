---
title: "Branch Cuts and Composition"
sources: [mit1804-2]
requires: [math/complex-analysis/analytic-functions/elementary-functions]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 2 (section 2.10), in our own wording. -->

A composite $f(g(z))$ is analytic wherever $g$ is analytic at $z$ and $f$ is analytic at $g(z)$ (chain rule). When $f$ is a branch of a multiple-valued function, the second condition has a geometric meaning: $g(z)$ must avoid the branch cut of $f$. The procedure is always the same, so it is worth stating once.

::: {#prp-composition-domain .proposition name="Where a composite is analytic"}
Let $g$ be analytic on an open set $U$ and let $f$ be analytic on the open set $V=\mathbb C\setminus K$, where $K$ is a branch cut. Then $f\circ g$ is analytic on $\{z\in U:g(z)\notin K\}$, with $(f\circ g)'=f'(g(z))\,g'(z)$.
:::

The proof is just the chain rule (@prp-derivative-rules) applied at each such $z$. The work is in finding the set $\{g(z)\in K\}$, as the examples show.

::: {#exm-composition-sqrt-1-z .example name="Where is $\sqrt{1-z}$ analytic?"}
Use the principal branch of the square root, analytic off $K=\{w\le0\}$ ($w$ real). We need $1-z\notin K$. Now $1-z$ is real and $\le0$ exactly when $z$ is real and $z\ge1$. So $\sqrt{1-z}$ is analytic on $\mathbb C\setminus[1,\infty)$: the cut $(-\infty,0]$ of the square root has been moved and flipped to $[1,\infty)$ by $z\mapsto1-z$.
:::

::: {#exm-composition-sqrt-exp .example name="Where is $\sqrt{1+e^z}$ analytic?"}
Again $K=\{w\le0\}$, so we must remove the $z$ with $1+e^z$ real and $\le0$, equivalently $e^z$ real and $\le-1$. Write $e^z=e^x e^{iy}$. It is real iff $y\in\pi\mathbb Z$; it is negative iff $y$ is an odd multiple of $\pi$; and then $e^x\ge1$ iff $x\ge0$. So the function is analytic on $\mathbb C$ minus the half-lines $\{x\ge0,\ y=(2k+1)\pi\}$, $k\in\mathbb Z$.
:::

::: {#fig-branch-cuts-and-composition-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.8]
\draw[->] (-2.5,0) -- (3.2,0) node[lab, right] {$x$}; \draw[->] (0,-3.9) -- (0,3.9) node[lab, above] {$y$};
\foreach \y/\l in {1.5/{\pi},-1.5/{-\pi}} {\draw[hl] (0,\y) -- (3,\y); \draw (0,\y) -- (-0.08,\y) node[left, tick] {$\l$};}
\end{tikzpicture}
\end{center}
```

The cuts of $\sqrt{1+e^z}$: half-lines to the right at heights that are odd multiples of $\pi$ (only $\pm\pi$ are shown).

:::

::: {#rmk-branch-cuts-and-composition-1 .remark name="The derivative can have a bigger domain"}
The principal $\log$ is analytic on $\mathbb C\setminus(-\infty,0]$, but its derivative $1/z$ is analytic on all of $\mathbb C\setminus\{0\}$. The cut belongs to the function, not to the formula for its derivative. The reverse cannot happen: a derivative of an analytic function is analytic where the function is (see @sec-math-complex-analysis-cauchy-integral-formula-formula-for-derivatives).
:::
