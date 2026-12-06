::: {#fig-integrals-over-the-real-line-2}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.3]
\draw[->] (-1.2,0) -- (2.0,0) node[lab, right] {$\operatorname{Re}(z)$}; \draw[->] (0,-0.3) -- (0,1.7) node[lab, above] {$\operatorname{Im}(z)$};
\draw[primary, emph] (0,0) -- (1.5,0); \draw[primary, emph] (1.5,0) arc (0:120:1.5); \draw[primary, emph] (120:1.5) -- (0,0);
\draw[primary, ->] (0.4,0) -- (0.9,0); \draw[primary, ->] (1.5,0) arc (0:50:1.5); \draw[primary, ->] (120:1.5) -- (120:0.9);
\draw (1.5,0) -- (1.5,-0.08) node[below, tick] {$R$};
\end{tikzpicture}
\end{center}
```

Circular sector with vertex angle $2\pi/3$.

:::

::: {.problem #prob-mit1804ps-7-q2 origin="external" source="mit1804ps-7-q2"}
[Rational integrals and a sector contour]

(a) Compute $\displaystyle\int_{-\infty}^\infty\frac{dx}{x^2+2x+2}$. (Answer: $\pi$).

(b) Compute $\displaystyle\int_{-\infty}^\infty\frac{x^2}{(x^2+1)(x^2+4)}\,dx$. (Answer: $\pi/3$.)

(c) Show $\displaystyle\int_0^\infty\frac1{x^3+1}\,dx=\frac{2\pi\sqrt3}9$ by integrating around the boundary of the circular sector shown and letting $R\to\infty$. The vertex angle of the sector is $2\pi/3$.

@fig-integrals-over-the-real-line-2
:::

::: {.problem #prob-mit1804ps-7-q10 origin="external" source="mit1804ps-7-q10"}
[A principal value that needs none]

Compute $\operatorname{p.v.}\displaystyle\int_{-\infty}^\infty\frac{x^2}{(x^2+1)^2}\,dx$.

Is this the same as the integral $\displaystyle\int_{-\infty}^\infty\frac{x^2}{(x^2+1)^2}\,dx$ without the principal value?

*Note (these notes):* This is Problem Fun.3 of the handout, an unassigned problem.
:::
