---
title: "Roots of Unity and de Moivre's Formula"
sources: [mit1804-1]
requires: [math/differential-equations/complex-and-sinusoids/complex-numbers]
status: draft
---

<!-- Added 2026-12-07 from MIT 18.04 (Spring 2018), topic 1 (sections 1.8 and 1.9), in our own wording; proofs written out in steps. Complex numbers, polar form and the complex exponential are in @sec-math-differential-equations-complex-and-sinusoids-complex-numbers. -->

Polar form turns multiplication of complex numbers into two simpler operations: lengths multiply and angles add. Everything in this note is a consequence of that single fact. It answers two natural questions: what happens when we multiply a number by itself $n$ times, and conversely, which numbers have a given $n$-th power?

::: {#thm-de-moivre .theorem name="de Moivre's formula"}
For every integer $n$ and every real $\theta$,
$$
(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta).
$$
:::

::: {.proof}
1. By Euler's formula, $\cos\theta + i\sin\theta = e^{i\theta}$ (@def-complex-exponential).

2. The rules of the complex exponential (@prp-complex-exponential-rules) give $(e^{i\theta})^n = e^{in\theta}$.

3. Applying Euler's formula to the real number $n\theta$, we get $e^{in\theta} = \cos(n\theta) + i\sin(n\theta)$. Chaining the three equalities proves the formula.
:::

The formula is older than Euler's formula; before it, the identity had to be proved by induction with the addition formulas for sine and cosine. Written with the exponential, it is one line.

::: {#rmk-roots-and-de-moivre-1 .remark name="Multiplication as a rotation-stretch"}
Write $z = a+bi$ and attach to it the real matrix $\begin{pmatrix} a & -b\\ b & a\end{pmatrix}$. Multiplying two complex numbers corresponds to multiplying their matrices, since both sides give $(ac-bd)+i(ad+bc)$ for $(a+bi)(c+di)$. In polar form $z = re^{i\theta}$ the matrix is $r\begin{pmatrix}\cos\theta & -\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}$: a stretch by $r$ after a rotation by $\theta$. In particular $i$ is the rotation by a quarter turn, and $i^2=-1$ says that two quarter turns make a half turn. This picture explains why $|zw|=|z||w|$ and $\arg(zw)=\arg z+\arg w$.
:::

Now the converse question. To solve $z^n = w$ we ask for all complex numbers whose $n$-th power is $w$.

::: {#thm-nth-roots .theorem name="The $n$-th roots of a complex number"}
Let $n\ge 1$ be an integer and $w = Re^{i\varphi}\neq 0$ with $R>0$. The equation $z^n = w$ has exactly $n$ solutions,
$$
z_k = R^{1/n}\,e^{i(\varphi+2\pi k)/n},\qquad k=0,1,\dots,n-1,
$$
where $R^{1/n}$ is the positive real $n$-th root. They are the vertices of a regular $n$-gon centred at $0$.
:::

::: {.proof}
1. Write an unknown solution as $z=\rho e^{i\theta}$ with $\rho>0$. Then $z^n=\rho^n e^{in\theta}$, so $z^n=w$ means $\rho^n e^{in\theta}=Re^{i\varphi}$.

2. Two nonzero complex numbers are equal exactly when their moduli are equal and their arguments differ by a multiple of $2\pi$. Hence $\rho^n=R$ and $n\theta=\varphi+2\pi k$ for some integer $k$.

3. The first condition gives $\rho=R^{1/n}$, because $\rho>0$. The second gives $\theta=(\varphi+2\pi k)/n$ with $k\in\mathbb Z$.

4. Two values of $k$ give the same point exactly when the resulting angles differ by a multiple of $2\pi$, that is when $k$ and $k'$ differ by a multiple of $n$. So $k=0,\dots,n-1$ gives all the distinct solutions, and they are different from each other, because their angles lie in $[\varphi/n,\varphi/n+2\pi)$ and are distinct there.

5. Consecutive roots differ by the factor $e^{2\pi i/n}$, a rotation by $2\pi/n$. So the roots are equally spaced on the circle of radius $R^{1/n}$.
:::

For $w=1$ the solutions are the *$n$-th roots of unity* $e^{2\pi ik/n}$. All roots of $w$ are one root times these: $z_k = z_0\,e^{2\pi ik/n}$.

::: {#exm-roots-1 .example name="Roots computed"}
1. The fourth roots of $-16=16e^{i\pi}$ are $2e^{i(\pi+2\pi k)/4}$ for $k=0,1,2,3$, that is
$$
2e^{i\pi/4}=\sqrt2(1+i),\quad 2e^{3i\pi/4}=\sqrt2(-1+i),\quad 2e^{5i\pi/4}=\sqrt2(-1-i),\quad 2e^{7i\pi/4}=\sqrt2(1-i).
$$
Check for the first: $(\sqrt2(1+i))^4 = 4\,(1+i)^4 = 4\,(2i)^2=-16$.
2. The square roots of $i=e^{i\pi/2}$ are $e^{i\pi/4}$ and $e^{i5\pi/4}=-e^{i\pi/4}$, that is $\pm\frac{1+i}{\sqrt2}$.
:::

::: {#fig-roots-and-de-moivre-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.5]
\draw[->] (-1.4,0) -- (1.5,0) node[lab, right] {$\operatorname{Re}$};
\draw[->] (0,-1.4) -- (0,1.5) node[lab, above] {$\operatorname{Im}$};
\draw[faint] (0,0) circle (1);
\draw[emph, primary] (1,0) -- ({cos(72)},{sin(72)}) -- ({cos(144)},{sin(144)}) -- ({cos(216)},{sin(216)}) -- ({cos(288)},{sin(288)}) -- cycle;
\foreach \k in {0,...,4} {\node[dot] at ({cos(72*\k)},{sin(72*\k)}) {};}
\node[lab, right] at (1,0) {$1$};
\node[lab, above right] at ({cos(72)},{sin(72)}) {$\zeta$};
\node[lab, above left] at ({cos(144)},{sin(144)}) {$\zeta^2$};
\node[lab, below left] at ({cos(216)},{sin(216)}) {$\zeta^3$};
\node[lab, below right] at ({cos(288)},{sin(288)}) {$\zeta^4$};
\draw[accent] (0.35,0) arc (0:72:0.35); \node[lab, accent] at (0.5,0.28) {$\tfrac{2\pi}{5}$};
\end{tikzpicture}
\end{center}
```

The fifth roots of unity, $\zeta=e^{2\pi i/5}$, are the vertices of a regular pentagon on the unit circle.

:::
