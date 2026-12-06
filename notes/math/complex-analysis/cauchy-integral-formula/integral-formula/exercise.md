::: {.problem #prob-mit1804ps-4-q1 origin="external" source="mit1804ps-4-q1"}
[Using the integral formula]

(a) Use Cauchy's integral formula to compute
$$\int_C\frac{\sin(\pi z^2)+\cos(\pi z^2)}{(z-1)(z-2)}\,dz,$$
where $C$ is the circle of radius 4: $|z|=4$.

(b) Compute $\displaystyle\int_C\frac{z^2}{z^2+1}\,dz$, where $C$ is the circle of radius 1 centered at $z=i$.

(c) Let $C$ be the circle of radius 2: $|z|=2$. Use Cauchy's integral formula to compute
$$\int_C\frac{\bar z}{z^2-1}\,dz.$$
Be careful: $\bar z$ is not analytic, but there is a way around this.

(d) Let $\theta=\arg(z)$ Take $C$ to be the wavy contour in the $z$-plane described by $0\le\arg(z)\le\pi$; $|z|=1-0.1\cos(100\theta)$. Compute the integral $\displaystyle\int_C z^2\,dz$.
:::

::: {#fig-integral-formula-2}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.3]
\draw[->] (-1.9,0) -- (2.0,0) node[lab, right] {$\operatorname{Re}(z)$}; \draw[->] (0,-0.3) -- (0,1.8) node[lab, above] {$\operatorname{Im}(z)$};
\draw[primary, emph] (-1.5,0) -- (1.5,0); \draw[primary, emph] (1.5,0) arc (0:180:1.5);
\draw[primary, ->] (-0.9,0) -- (-0.5,0); \draw[primary, ->] (1.5,0) arc (0:50:1.5);
\node[lab, primary] at (0.5,-0.25) {$C_1$}; \node[lab, primary] at (1.2,1.3) {$C_R$}; \node[lab, primary] at (-1.2,1.3) {$C_R$};
\draw (-1.5,0) -- (-1.5,-0.08) node[below, tick] {$-R$}; \draw (1.5,0) -- (1.5,-0.08) node[below, tick] {$R$};
\end{tikzpicture}
\end{center}
```

The closed path of the hint: the segment $C_1$ from $-R$ to $R$ followed by the upper semicircle $C_R$.

:::

::: {.problem #prob-mit1804ps-4-q3 origin="external" source="mit1804ps-4-q3"}
[Integrals on circles and a real integral]

(a) Compute $\displaystyle\int_C\frac{|z|e^z}{z^2}\,dz$ where $C$ is the circle $|z|=2$.

(b) Compute $\displaystyle\int_{-\infty}^\infty\frac{1}{(x^2+1)(x^2+4)}\,dx$.

Hint: integrate over the closed path shown below. Show that as $R$ goes to infinity the contribution of the integral over $C_R$ becomes 0.

@fig-integral-formula-2

(c) Show that $\displaystyle\int_{|z|=2}\frac{1}{z^2(z-1)^3}\,dz=0$ in two different ways.

(i) Use Cauchy's integral formula. You'll need to divide the contour to isolate each of the singularities of the integrand.

(ii) First, show that the integral doesn't change if you replace the contour by the curve $|z|=R$ for $R>2$. Next, show that this integral must go to 0 as $R$ goes to infinity.
:::

::: {.problem #prob-mit1804ps-4-q4 origin="external" source="mit1804ps-4-q4"}
[Zero on the boundary]

Suppose $f$ is analytic on and inside a simple closed curve $C$. Assume $f(z)=0$ for $z$ on $C$. Show $f(z)=0$ for all $z$ inside $C$.
:::

::: {.problem #prob-mit1804ps-4-q5 origin="external" source="mit1804ps-4-q5"}
[Limits of a Cauchy integral at the curve]

Let $\gamma$ be a simple closed curve that goes through the point $1+i$. Let
$$f(z)=\frac1{2\pi i}\int_\gamma\frac{\cos(w)}{w-z}\,dw.$$
Find the following limits:

(i) $\displaystyle\lim_{z\to1+i}f(z)$, where $z$ goes to $1+i$ from outside $\gamma$.

(ii) $\displaystyle\lim_{z\to1+i}f(z)$, where $z$ goes to $1+i$ from inside $\gamma$.
:::

::: {.problem #prob-mit1804ps-4-q8 origin="external" source="mit1804ps-4-q8"}
[A real integral from e to the z over z]

Show $\displaystyle\int_0^\pi e^{\cos\theta}\cos(\sin(\theta))\,d\theta=\pi$. Hint, consider $e^z/z$ over the unit circle.
:::

::: {.problem #prob-mit1804ps-4-q11 origin="external" source="mit1804ps-4-q11"}
[Six more integrals]

(a) Compute $\displaystyle\int_C\frac{\cos(z)}{z}\,dz$, where $C$ is the unit circle.

(b) Compute $\displaystyle\int_C\frac{\sin(z)}{z}\,dz$, where $C$ is the unit circle.

(c) Compute $\displaystyle\int_C\frac{z^2}{z-1}\,dz$, where $C$ is the circle $|z|=2$.

(d) Compute $\displaystyle\int_C\frac{e^z}{z^2}\,dz$, where $C$ is the circle $|z|=1$.

(e) Compute $\displaystyle\int_C\frac{z^2-1}{z^2+1}\,dz$, where $C$ is the circle $|z|=2$.

(f) Compute $\displaystyle\int_C\frac{1}{z^2+z+1}\,dz$ where $C$ is the circle $|z|=2$.
:::
