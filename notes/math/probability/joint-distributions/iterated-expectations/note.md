---
title: "Iterated Expectations"
sources: [mit6041-12]
requires: [math/probability/random-variables/conditional-expectation, math/probability/joint-distributions/joint-distributions]
aliases: [math/probability/continuous/iterated-expectations]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-20 from MIT 6.041 (Fall 2010), Lecture 12, in our own wording; proofs written out in steps. Reviewed 2026-12-07: motivation after MIT 6.041 (Fall 2010) Lecture 12 (section means); random sums moved to math/probability/joint-distributions/random-sums (owner-approved split, block ids unchanged); two figures dropped. -->

Two class sections of $10$ and $20$ students have mean scores $90$ and $60$. The overall mean is $\frac13\cdot90+\frac23\cdot60=70$, the average of the section means, but the overall variance also contains the spread between the sections. Writing $Y$ for a student's section, both facts come from the conditional expectation given an event (@def-conditional-expectation), viewed as a random variable $E[X\mid Y]$ that takes the section mean in each section.

::: {#def-conditional-expectation-random-variable .definition name="Conditional expectation and variance given a random variable"}

For random variables $X$ and $Y$ let $g(y)=E[X\mid Y=y]$. The *conditional expectation of $X$ given $Y$* is the random variable
$$E[X\mid Y]=g(Y).$$
Likewise $\mathrm{Var}(X\mid Y)$ is the random variable $v(Y)$, where $v(y)=E\bigl[(X-g(y))^2\mid Y=y\bigr]$.

:::

::: {#thm-iterated-expectations .theorem name="Law of iterated expectations" generalizes="thm-total-expectation"}

$$E\bigl[E[X\mid Y]\bigr]=E[X].$$

:::

::: {.proof}

1. For discrete $Y$, $E[g(Y)]=\sum_yg(y)\,p_Y(y)=\sum_yE[X\mid Y=y]\Pr(Y=y)$.

2. The events $\{Y=y\}$ partition the sample space, so the law of total expectation (@thm-total-expectation) gives $E[X]$.

3. For continuous $Y$ the same computation with integrals reads $\int E[X\mid Y=y]f_Y(y)\,dy=\iint xf_{X\mid Y}(x\mid y)f_Y(y)\,dx\,dy=\iint xf_{X,Y}(x,y)\,dx\,dy=E[X]$.

:::

::: {#thm-total-variance .theorem name="Law of total variance"}

$$\mathrm{Var}(X)=E\bigl[\mathrm{Var}(X\mid Y)\bigr]+\mathrm{Var}\bigl(E[X\mid Y]\bigr).$$

:::

::: {.proof}

1. Given $Y=y$, $\mathrm{Var}(X\mid Y=y)=E[X^2\mid Y=y]-g(y)^2$, so $\mathrm{Var}(X\mid Y)=E[X^2\mid Y]-g(Y)^2$.

2. Take expectations and use @thm-iterated-expectations: $E[\mathrm{Var}(X\mid Y)]=E[X^2]-E[g(Y)^2]$.

3. Also $\mathrm{Var}(g(Y))=E[g(Y)^2]-(E[g(Y)])^2=E[g(Y)^2]-(E[X])^2$.

4. Adding the two lines, $E[g(Y)^2]$ cancels and the sum is $E[X^2]-(E[X])^2=\mathrm{Var}(X)$.

:::

::: {#fig-iterated-expectations-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (5.6,0) node[lab, right] {group};
\draw[->] (0,0) -- (0,3.2) node[lab, above] {$x$};
\draw[emph] (1.0,0.30) -- (1.0,1.50);
\draw (0.88,0.30) -- (1.12,0.30) (0.88,1.50) -- (1.12,1.50);
\node[hl dot] at (1.0,0.9) {};
\draw[emph] (2.6,1.40) -- (2.6,3.20);
\draw (2.48,1.40) -- (2.72,1.40) (2.48,3.20) -- (2.72,3.20);
\node[hl dot] at (2.6,2.3) {};
\draw[emph] (4.2,1.00) -- (4.2,2.00);
\draw (4.08,1.00) -- (4.32,1.00) (4.08,2.00) -- (4.32,2.00);
\node[hl dot] at (4.2,1.5) {};
\draw[faint, dashed] (0,1.57) -- (5.2,1.57) node[tick, right] {$E[X]$};
\end{tikzpicture}
\end{center}
```

The law of total variance: the spread of $X$ splits into the spread within each group (bars, $E[\operatorname{Var}(X\mid Y)]$) and the spread of the group means (dots, $\operatorname{Var}(E[X\mid Y])$)

:::

In words: total spread = average spread within the groups $\{Y=y\}$ + spread of the group means.

::: {#exm-stick-breaking .example name="Breaking a stick twice"}

Break a stick of length $\ell$ at a uniform point $Y$, keep the piece $[0,Y]$, and break it again at a uniform point $X$ of $[0,Y]$. Given $Y$, $X$ is uniform on $[0,Y]$, so $E[X\mid Y]=Y/2$ and $\mathrm{Var}(X\mid Y)=Y^2/12$. Hence
$$E[X]=E[Y]/2=\ell/4,\qquad\mathrm{Var}(X)=\frac{E[Y^2]}{12}+\frac{\mathrm{Var}(Y)}4=\frac{\ell^2}{36}+\frac{\ell^2}{48}=\frac{7\ell^2}{144}.$$

:::
