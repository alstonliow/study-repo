---
title: "The Complex Logarithm and Complex Powers"
sources: [mit1804-1]
requires: [math/complex-analysis/complex-numbers-and-functions/argument-and-branches]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 1 (section 1.14), in our own wording; the examples are ours, checked in Python. -->

The real logarithm inverts $e^x$. We want the same for the complex exponential, but $e^{w}=e^{w+2\pi i}$, so each nonzero $z$ is $e^w$ for infinitely many $w$, spaced $2\pi i$ apart. The logarithm is therefore multiple-valued, exactly like the argument, and it inherits the same cure: choose a branch.

::: {#def-complex-logarithm .definition name="Complex logarithm"}
For $z\ne0$,
$$
\log z = \ln|z| + i\arg z,
$$
where $\ln|z|$ is the real natural logarithm of the positive number $|z|$. Choosing a branch of $\arg$ (@def-branch) gives a single-valued branch of $\log$ on the plane minus the cut. The *principal branch* uses $\operatorname{Arg}$ (@def-principal-argument). $\log 0$ is not defined.
:::

::: {#prp-log-inverse .proposition name="The logarithm inverts the exponential"}
For $z\ne 0$, every value of $\log z$ satisfies $e^{\log z}=z$. Conversely, if $e^{w}=z$ then $w$ is one of the values of $\log z$.
:::

::: {.proof}
1. Write $z=|z|e^{i\theta}$ with $\theta\in\arg z$ and let $w=\ln|z|+i\theta$. Then $e^{w}=e^{\ln|z|}e^{i\theta}=|z|e^{i\theta}=z$.

2. Conversely let $w=a+bi$ with $e^{w}=z$. Then $e^{a}e^{ib}=z$, so $e^a=|z|$ and $b$ is an argument of $z$ (equal moduli, arguments equal up to $2\pi$). Hence $a=\ln|z|$ and $b\in\arg z$, which says $w\in\log z$.
:::

::: {#exm-log-values .example name="Computing logarithms"}
1. $\log 1 = 2\pi i k$ for $k\in\mathbb Z$; on the principal branch the value is $0$.
2. $\log i = \ln 1 + i(\pi/2+2\pi k)=i\pi/2+2\pi i k$; principal value $i\pi/2$.
3. For $z=-1-\sqrt3\,i$ we have $|z|=2$ and $\operatorname{Arg}z=-2\pi/3$, so $\log z=\ln2 - 2\pi i/3 + 2\pi i k$, and the principal value is $\ln 2-2\pi i/3$.
:::

::: {#fig-complex-logarithm-and-powers-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.8]
\draw[->] (-1,0) -- (3.2,0) node[lab, right] {$\operatorname{Re}z$}; \draw[->] (0,-1.6) -- (0,1.9) node[lab, above] {$\operatorname{Im}z$};
\node[dot] at (1.5,0) {}; \node[lab, below] at (1.5,-0.05) {$1$};
\node[dot] at (0,1.2) {}; \node[lab, right] at (0.05,1.2) {$i$};
\draw[->, emph] (3.7,0.3) -- (5.1,0.3) node[midway, above, lab] {$\log$};
\begin{scope}[xshift=8.3cm]
\fill[regionA] (-1.7,-1.5) rectangle (2,1.5);
\draw[->] (-1.7,0) -- (2.4,0) node[lab, right] {$\operatorname{Re}w$}; \draw[->] (0,-2.6) -- (0,2.7) node[lab, above] {$\operatorname{Im}w$};
\foreach \y/\l in {1.5/{\pi}, -1.5/{-\pi}} {\draw (0,\y) -- (-0.08,\y) node[left, tick] {$\l$};}
\node[dot] at (0,0) {}; \node[lab, right] at (0.05,-0.25) {$\log 1$};
\node[dot] at (0,0.75) {}; \node[lab, right] at (0.05,0.75) {$\log i$};
\end{scope}
\end{tikzpicture}
\end{center}
```

$\log$ sends the punctured $z$-plane onto the $w$-plane, and the principal branch onto the shaded strip $-\pi<\operatorname{Im}w\le\pi$. The marked values are the principal values of $\log 1=0$ and $\log i=i\pi/2$.

:::

Complex powers are defined through the logarithm, since for real numbers $a^b=e^{b\ln a}$.

::: {#def-complex-power .definition name="Complex power"}
For complex $z\neq 0$ and $a$,
$$
z^a = e^{a\log z}.
$$
This is multiple-valued, because $\log z$ is; a branch of $\log$ gives a branch of $z^a$.
:::

::: {#prp-power-values .proposition name="How many values a power has"}
Let $z\ne0$ and $\log z = L + 2\pi i k$ with $L$ one value.

1. If $a=n$ is an integer, $z^n=e^{nL}e^{2\pi i nk}=e^{nL}$ has one value.
2. If $a=p/q$ is rational in lowest terms with $q\ge1$, $z^{a}$ has exactly $q$ values, $e^{aL}e^{2\pi i kp/q}$ for $k=0,\dots,q-1$.
3. If $a$ is irrational or non-real, $z^a$ has infinitely many values, $e^{aL}e^{2\pi i ak}$, $k\in\mathbb Z$, all different.
:::

::: {.proof}
For every $k$ the value is $e^{a(L+2\pi i k)}=e^{aL}\,e^{2\pi i ak}$, so the values differ by the factor $e^{2\pi iak}$. Two values for $k$ and $k'$ agree exactly when $e^{2\pi i a(k-k')}=1$, that is, for real $a$, when $a(k-k')$ is an integer. In case 1 this always holds. In case 2 it holds iff $q$ divides $k-k'$, giving $q$ classes. In case 3 with $a$ irrational real it never holds for $k\neq k'$. If $a$ has nonzero imaginary part, $|e^{2\pi i a m}|=e^{-2\pi m\operatorname{Im}a}\neq1$ for $m\neq0$, so again all values differ.
:::

::: {#exm-powers .example name="Powers computed"}
1. $\sqrt{2i}=(2i)^{1/2}$: $\log(2i)=\ln2+i\pi/2+2\pi ik$, so $(2i)^{1/2}=e^{\frac12\ln 2}e^{i\pi/4+i\pi k}=\sqrt2e^{i\pi/4}(-1)^k=\pm(1+i)$. The principal value is $1+i$.
2. $i^{1/3}$: $\log i=i\pi/2+2\pi ik$, so $i^{1/3}=e^{i\pi/6+2\pi ik/3}$, three values $e^{i\pi/6},e^{i5\pi/6},e^{i3\pi/2}=-i$. The principal value is $e^{i\pi/6}=\frac{\sqrt3}{2}+\frac i2$.
3. $1^{i}=e^{i\log 1}=e^{i\cdot 2\pi ik}=e^{-2\pi k}$ for $k\in\mathbb Z$: infinitely many real values, and the principal one is $1$.
:::
