::: {.problem #prob-mit1804ps-3-q2 origin="external" source="mit1804ps-3-q2"}
[Integrals of the conjugate]

(a) Let $C$ be the unit circle traversed counterclockwise. Directly from the definition of complex line integrals compute $\displaystyle\int_C\bar z\,dz$. Is this the same as $\displaystyle\int_C z\,dz$?

(b) Compute $\displaystyle\int_C\bar z^2\,dz$ for each of the following paths from $0$ to $1+i$.

(i) The straight line connecting the two points.

(ii) The path consisting of the line from $0$ to $1$ followed by the line from $1$ to $1+i$.
:::

::: {#fig-complex-line-integrals-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.2]
\draw[->] (-1.5,0) -- (1.7,0) node[lab, right] {$\operatorname{Re}z$}; \draw[->] (0,-0.6) -- (0,1.5) node[lab, above] {$\operatorname{Im}z$};
\draw[primary, emph] (1,0) arc (0:100:1); \draw[primary, emph] (100:1) arc (100:180:1);
\draw[primary, ->] (1,0) arc (0:50:1);
\node[lab, primary] at (0.6,0.95) {$C$};
\draw (1,0) -- (1,-0.08) node[below, tick] {$1$}; \draw (-1,0) -- (-1,-0.08) node[below, tick] {$-1$};
\end{tikzpicture}
\end{center}
```

The unit upper semicircle $C$ from $1$ to $-1$, counterclockwise.

:::

::: {.problem #prob-mit1804ps-3-q5 origin="external" source="mit1804ps-3-q5"}
[Cube root on a semicircle]

(a) Compute $\displaystyle\int_C z^{1/3}\,dz$, where $C$ the unit semicircle shown. Use the principal branch of $\arg(z)$ to compute the cube root.

@fig-complex-line-integrals-1

(b) Repeat using the branch with $\pi\le\arg(z)<3\pi$.
:::

::: {.problem #prob-mit1804ps-3-q7 origin="external" source="mit1804ps-3-q7"}
[Real part of an integral]

Does $\operatorname{Re}\left(\displaystyle\int_C f(z)\,dz\right)=\displaystyle\int_C\operatorname{Re}(f(z))\,dz$? If so prove it, if not give a counterexample.
:::
