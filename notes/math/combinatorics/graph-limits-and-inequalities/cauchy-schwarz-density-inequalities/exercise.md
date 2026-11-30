::: {.problem #prob-mit18225ps-f-q2 origin="external" source="mit18225ps-f-q2"}
Prove that $Q_3$, the skeleton of the $3$-cube, shown below, is Sidorenko.

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.9]
\node[dot] (a1) at (-1.2,-1.2) {}; \node[dot] (a2) at (1.2,-1.2) {}; \node[dot] (a3) at (1.2,1.2) {}; \node[dot] (a4) at (-1.2,1.2) {};
\node[dot] (b1) at (-0.45,-0.45) {}; \node[dot] (b2) at (0.45,-0.45) {}; \node[dot] (b3) at (0.45,0.45) {}; \node[dot] (b4) at (-0.45,0.45) {};
\draw (a1)--(a2)--(a3)--(a4)--(a1); \draw (b1)--(b2)--(b3)--(b4)--(b1);
\draw (a1)--(b1); \draw (a2)--(b2); \draw (a3)--(b3); \draw (a4)--(b4);
\end{tikzpicture}
\end{center}
```
:::

::: {.problem #prob-mit18225ps-f-q3 origin="external" source="mit18225ps-f-q3"}
Prove that $K_4^-$ is common, where $K_4^-$ is $K_4$ with one edge removed (a.k.a. diamond).
:::

::: {.problem #prob-mit18225ps-f-q11 origin="external" source="mit18225ps-f-q11"}
Prove there is a function $f:[0,1]\to[0,1]$ with $f(x)\ge x^2$ and $\lim_{x\to0}f(x)/x^2=\infty$ such that
$$t(K_4^-,G)\ge f\bigl(t(K_3,G)\bigr)$$
for all graphs $G$. Here $K_4^-$ is $K_4$ with one edge removed.
:::
