::: {#fig-complex-logarithm-and-powers-2}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.8]
\draw[faint] (0,0) circle (2.5);
\foreach \a in {0,10,...,350} {\draw[faint] ({2.5*cos(\a)},{2.5*sin(\a)}) -- ({2.4*cos(\a)},{2.4*sin(\a)});}
\draw[->] (-2.8,0) -- (2.9,0) node[lab, right] {Re}; \draw[->] (0,-2.8) -- (0,2.9) node[lab, above] {Im};
\foreach \t in {-2,-1,1,2} {\draw (\t,0) -- (\t,-0.08) node[below, tick] {$\t$}; \draw (0,\t) -- (-0.08,\t) node[left, tick] {$\t$};}
\draw[primary, emph] (0,0) -- (70:2.5) node[midway, right, lab] {$2.5$};
\node[dot] at (70:2.5) {}; \node[lab, right] at (70:2.5) {$z$};
\end{tikzpicture}
\end{center}
```

The figure of the problem: the point $z$ with $|z|=2.5$ on a circle with tick marks every $10^\circ$ (here $z$ is drawn at $70^\circ$).

:::

::: {.problem #prob-mit1804ps-1-q1 origin="external" source="mit1804ps-1-q1"}
[Powers, roots and a figure]

(a) Let $z_1 = 1+i$, $z_2 = 1+3i$. Compute $z_1z_2$, $z_1/z_2$, $z_1^{z_2}$ (use the principal branch of log). *(Give $z_1z_2$ and $z_1/z_2$ in standard rectangular form and $z_1^{z_2}$ in polar form.)*

(b) Compute all the values of $i^i$. Say which one comes from the principal branch of log. *(Give all your answers in standard form.)* Is it surprising that $i^i$ is real?

(c) Let $z = 1+i\sqrt3$.

(i) Compute $z^8$. *(Give your answer in standard form.)*

(ii) Find all the 4th roots of $z$.

(d) Copy the following figure and add all the 5th roots of $z$ to it. (The figure indicates that $|z| = 2.5$. The circle on the outside is a handy protractor marked off in $10^\circ$ increments.)

@fig-complex-logarithm-and-powers-2
:::

::: {.problem #prob-mit1804ps-2-q3 origin="external" source="mit1804ps-2-q3"}
[Log of an exponential]

Why does $\log(e^z)$ not always equal $z$?

Hint: This is true for any branch of log. Start with the principal branch.
:::
