::: {.problem #prob-mit1804ps-8-q3 origin="external" source="mit1804ps-8-q3"}
[A Dirichlet problem on the right half-plane]

Suppose you want to find a function $u$ harmonic on the right half-plane that takes the values $u(0,y)=y/(1+y^2)$ on the imaginary axis. The first obvious guess is $u(z)=\operatorname{Im}\bigl(z/(1-z^2)\bigr)$. But this fails because $z/(1-z^2)$ has a singularity at $z=1$. Find a valid $u$ using the following steps.

So, forget about this guess and go back to only knowing that $u$ is harmonic and $u(0,y)=y/(1+y^2)$.

(a) Show that rotation by $\alpha$ is a fractional linear transformation which corresponds to the matrix $\begin{pmatrix}e^{i\alpha/2}&0\\0&e^{-i\alpha/2}\end{pmatrix}$.

(This is not hard, it's just here in case you need it in part (b).)

(b) Find a fractional linear transformation that maps the right half-plane to the unit disk, so that $u$ is transformed to a function $\phi$ with $\phi(e^{i\theta})=\sin(\theta)/2$.

Hint: make sure $1$ is mapped to $0$. If your transformation still doesn't transform $u$ to the correct $\phi$ try composing with a rotation.

(c) Show that $\phi(w)=\dfrac12\operatorname{Im}(w)$.

(d) Use the fractional linear transform to take $\phi$ back to $u$ on the right half-plane.
:::

::: {#fig-dirichlet-problem-by-conformal-maps-2}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.3]
\draw[->] (-1.5,0) -- (1.8,0) node[lab, right] {$\operatorname{Re}(z)$}; \draw[->] (0,-1.4) -- (0,1.5) node[lab, above] {$\operatorname{Im}(z)$};
\draw[emph, accent] (45:1) arc (45:315:1); \draw[emph, primary] (-45:1) arc (-45:45:1);
\node[dot] at (45:1) {}; \node[dot] at (-45:1) {};
\node[lab, right] at (45:1.05) {$e^{i\pi/4}$}; \node[lab, right] at (-45:1.05) {$e^{-i\pi/4}$};
\node[lab, accent] at (-1.35,0.3) {$u=1$}; \node[lab, primary] at (1.4,0.2) {$u=0$};
\end{tikzpicture}
\end{center}
```

The boundary values on the unit circle: $u=0$ on the arc $-\pi/4<\theta<\pi/4$ and $u=1$ on the rest.

:::

::: {#fig-dirichlet-problem-by-conformal-maps-3}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.6]
\fill[neutral] (0,0) -- (2.1,0) -- (2.1,2.1) -- cycle;
\draw[->] (-0.3,0) -- (2.4,0) node[lab, right] {$\operatorname{Re}(z)$}; \draw[->] (0,-0.3) -- (0,2.2) node[lab, above] {$\operatorname{Im}(z)$};
\draw[emph, primary] (0,0) -- (1,0); \draw[emph, accent] (1,0) -- (2.2,0);
\draw[emph, primary] (0,0) -- (45:1); \draw[emph, accent] (45:1) -- (45:3.0);
\node[dot] at (1,0) {}; \node[lab, below] at (1,-0.05) {$1$};
\node[dot] at (45:1) {}; \node[lab, right] at (45:1.02) {$e^{i\pi/4}$};
\node[lab, primary] at (0.5,-0.3) {$u=0$}; \node[lab, accent] at (1.7,-0.3) {$u=1$};
\node[lab, primary] at (0.25,0.6) {$u=0$}; \node[lab, accent] at (1.1,1.5) {$u=1$};
\end{tikzpicture}
\end{center}
```

The infinite wedge of angle $\pi/4$ with its boundary values: $u=0$ on the segments of length $1$ along both sides, and $u=1$ beyond.

:::

::: {.problem #prob-mit1804ps-8-q5 origin="external" source="mit1804ps-8-q5"}
[Dirichlet problems on a half-plane, a disk and a wedge]

(a) Find a harmonic function $u$ on the upper half-plane that has the following boundary values.
$$u(x,0)=\begin{cases}1&\text{for }x<-1\\0&\text{for }-1<x<1\\1&\text{for }1<x\end{cases}$$

(b) Find a harmonic function, $u(x,y)$, on the unit disk that boundary values indicated in the figure.

@fig-dirichlet-problem-by-conformal-maps-2

That is,
$$u(e^{i\theta})=\begin{cases}1&\text{for }-\pi<\theta<-\pi/4\\0&\text{for }-\pi/4<\theta<\pi/4\\1&\text{for }\pi/4<\theta<\pi\end{cases}$$

(c) Find a harmonic function, $u(x,y)$, on the infinite wedge with angle $\pi/4$ shown. Such that $u$ has the boundary values indicated in the figure.

@fig-dirichlet-problem-by-conformal-maps-3
:::
