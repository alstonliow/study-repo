---
title: "The Argument and Its Branches"
sources: [mit1804-1]
requires: [math/differential-equations/complex-and-sinusoids/complex-numbers]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 1 (sections 1.12 and 1.13), in our own wording. The polar form and the argument of a single number are in @sec-math-differential-equations-complex-and-sinusoids-complex-numbers. -->

The angle of a complex number is only determined up to full turns: $e^{i\theta}=e^{i(\theta+2\pi)}$. This small ambiguity is the root of every "multiple-valued function" in complex analysis, so it is worth understanding it well once. The cure is always the same: make a choice, and pay for it with a cut.

::: {#def-argument .definition name="Argument as a multiple-valued function"}
For $z\neq0$ the *argument* $\arg z$ is the set of all real $\theta$ with $z=|z|e^{i\theta}$. If $\theta_0$ is one value, then
$$
\arg z = \{\theta_0+2\pi k : k\in\mathbb Z\}.
$$
$\arg 0$ is not defined.
:::

A function must take one value at each point, so to use $\arg$ we must say which value we mean.

::: {#def-branch .definition name="Branch and branch cut"}
A *branch* of the argument is a choice, for each $z$ in a domain, of one value $\theta\in\arg z$ so that $z\mapsto\theta$ is continuous on the domain. The usual way to specify a branch is to give a half-open interval of length $2\pi$ for the values, for example $0\le\arg z<2\pi$ or $\alpha<\arg z\le\alpha+2\pi$. The points where the chosen value jumps by $2\pi$ lie on a ray from $0$; removing the ray from the domain is a *branch cut*, and the function is continuous on the plane minus the cut.
:::

::: {#def-principal-argument .definition name="Principal argument"}
The branch $-\pi<\arg z\le\pi$ is the *principal branch*; its value is written $\operatorname{Arg} z$ (capital A). Its branch cut is the negative real axis together with $0$.
:::

::: {#exm-argument-branches .example name="Same point, different branches"}
Take the point $-i$.

1. On the branch $0\le\arg z<2\pi$ it has argument $3\pi/2$.
2. On the principal branch $-\pi<\arg z\le\pi$ it has argument $-\pi/2$.
3. On the branch $\pi/4\le\arg z<9\pi/4$ it has argument $3\pi/2$ again, since $3\pi/2$ already lies in the interval.

The point $1$ has argument $0$ on the first two branches and $2\pi$ on the third. The values on two branches always differ by a multiple of $2\pi$.
:::

::: {#fig-argument-and-branches-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.1]
\foreach \x/\lbl/\cut in {0/{$0\le\arg z<2\pi$}/0, 5.2/{$-\pi<\arg z\le\pi$}/180} {
  \begin{scope}[xshift=\x cm]
  \draw[faint] (0,0) circle (1.4);
  \draw[->] (-1.7,0) -- (1.8,0); \draw[->] (0,-1.7) -- (0,1.8);
  \draw[hl] (0,0) -- ({1.4*cos(\cut)},{1.4*sin(\cut)});
  \node[lab] at (0,-2.1) {\lbl};
  \end{scope}}
\node[lab, accent] at (1.1,0.2) {cut};
\node[lab, accent] at (4.0,0.2) {cut};
\end{tikzpicture}
\end{center}
```

Two branches of the argument. The thick ray is the branch cut: the value jumps by $2\pi$ when it is crossed.

:::

::: {#rmk-argument-and-branches-1 .remark name="Continuity needs a cut"}
No branch of the argument can be continuous on the whole punctured plane. Going once around the origin counterclockwise changes any continuous choice of angle by $2\pi$, so the value after the lap would have to differ from the value at the start although the point is the same. Hence the cut: it forbids the full lap. The cut need not be a straight ray; any curve from $0$ to $\infty$ works, but we only use rays.
:::
