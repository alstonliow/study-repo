::: {.problem #prob-mit18225ps-f-q12 origin="external" source="mit18225ps-f-q12"}
Let $F$ be the $3$-graph with $10$ vertices and $6$ edges illustrated below (with each line denoting an edge). Prove that the hypergraph Turán density of $F$ is $2/9$.

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.1]
\coordinate (A) at (0,2); \coordinate (B) at (-1.75,-1); \coordinate (C) at (1.75,-1);
\coordinate (M1) at (-0.875,0.5); \coordinate (M2) at (0.875,0.5); \coordinate (M3) at (0,-1);
\coordinate (O) at (0,0); \coordinate (I1) at (0,1); \coordinate (I2) at (-0.875,-0.5); \coordinate (I3) at (0.875,-0.5);
\draw (A)--(B)--(C)--cycle;
\draw (A)--(O); \draw (B)--(O); \draw (C)--(O);
\foreach \p in {A,B,C,M1,M2,M3,O,I1,I2,I3}{\node[dot] at (\p) {};}
\end{tikzpicture}
\end{center}
```
:::

::: {.problem #prob-mit18225ps-f-q13 origin="external" source="mit18225ps-f-q13"}
*Cliquey edges.* Let $n,r,t$ be nonnegative integers. Show that every $n$-vertex graph with at least $(1-\frac1r)\frac{n^2}2+t$ edges contains at least $rt$ edges that belong to a $K_{r+1}$.
:::

::: {.problem #prob-mit18225ps-f-q14 origin="external" source="mit18225ps-f-q14"}
*Maximizing $K_{1,2}$ density.* Prove that, for every $p\in[0,1]$, among all graphons $W$ with $t(K_2,W)=p$, the maximum possible value of $t(K_{1,2},W)$ is attained by either a "clique" or a "hub" graphon, illustrated below.

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.8]
\begin{scope}
\draw[cell frame] (0,0) rectangle (1,1);
\fill[shade] (0,0.4) rectangle (0.6,1);
\draw[cell frame] (0,0.4) rectangle (0.6,1);
\node[tick] at (0.3,0.7) {$1$}; \node[tick] at (0.7,0.2) {$0$};
\node[tick] at (0.5,-0.25) {clique graphon, $W=1_{\max\{x,y\}\le a}$};
\end{scope}
\begin{scope}[xshift=2.6cm]
\draw[cell frame] (0,0) rectangle (1,1);
\fill[shade] (0,0.7) rectangle (1,1); \fill[shade] (0,0) rectangle (0.3,1);
\draw[cell frame] (0.3,0) rectangle (1,0.7);
\node[tick] at (0.65,0.35) {$0$}; \node[tick] at (0.5,0.85) {$1$};
\node[tick] at (0.5,-0.25) {hub graphon, $W=1_{\min\{x,y\}\le a}$};
\end{scope}
\end{tikzpicture}
\end{center}
```
:::
