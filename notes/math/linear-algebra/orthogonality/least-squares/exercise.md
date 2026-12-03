::: {.problem #prob-mit1806s10-6-q1 origin="external" source="mit1806s10-6-q1"}
Write down $E=\lVert A\mathbf{x}-\mathbf{b}\rVert^2$ as a sum of four squares–the last one is $(C+4D-20)^2$. Find the derivative equations $\partial E/\partial C=0$ and $\partial E/\partial D=0$. Divide by 2 to obtain the normal equations $A^{\mathsf T}A\hat{\mathbf{x}}=A^{\mathsf T}\mathbf{b}$.

*Note (these notes):* The four points of the book's example are $(t,b)=(0,0),(1,8),(3,8),(4,20)$. The line is $b=C+Dt$.

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->, faint] (-0.3,0) -- (4.6,0) node[lab, right] {$t$};
\draw[->, faint] (0,-0.2) -- (0,2.8) node[lab, above] {$b$};
\node[dot] at (0,0.00) {}; \node[lab, tick, below] at (0,0) {$0$}; \node[lab, tick, above left] at (0,0.00) {$0$};
\node[dot] at (1,0.96) {}; \node[lab, tick, below] at (1,0) {$1$}; \node[lab, tick, above left] at (1,0.96) {$8$};
\node[dot] at (3,0.96) {}; \node[lab, tick, below] at (3,0) {$3$}; \node[lab, tick, above left] at (3,0.96) {$8$};
\node[dot] at (4,2.40) {}; \node[lab, tick, below] at (4,0) {$4$}; \node[lab, tick, above left] at (4,2.40) {$20$};
\end{tikzpicture}
\end{center}
```
:::

::: {.problem #prob-mit1806s10-6-q2 origin="external" source="mit1806s10-6-q2"}
Find the closest line $b=Dt$, through the origin, to the same four points. An exact fit would solve $D\cdot0=0$, $D\cdot1=8$, $D\cdot3=8$, $D\cdot4=20$. Find the 4 by 1 matrix $A$ and solve $A^{\mathsf T}A\hat{\mathbf{x}}=A^{\mathsf T}\mathbf{b}$. Redraw figure 4.9a showing the best line $b=Dt$ and the $e$'s.

*Note (these notes):* The four points of the book's example are $(t,b)=(0,0),(1,8),(3,8),(4,20)$.
:::

::: {.problem #prob-mit1806s10-6-q3 origin="external" source="mit1806s10-6-q3"}
Form the closest parabola $b=C+Dt+Et^2$ to the same four points, and write down the unsolvable equations $A\mathbf{x}=\mathbf{b}$ in three unknowns $\mathbf{x}=(C,D,E)$. Set up the three normal equations $A^{\mathsf T}A\hat{\mathbf{x}}=A^{\mathsf T}\mathbf{b}$ (solution not required). In figure 4.9a you are now fitting a parabola to 4 points–what is happening in Figure 4.9b?

*Note (these notes):* The four points of the book's example are $(t,b)=(0,0),(1,8),(3,8),(4,20)$. Figure 4.9b is the picture in $\mathbb R^4$ below.

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[regionA] (0,0) -- (3.6,0) -- (4.6,1.4) -- (1.0,1.4) -- cycle;
\node[lab] at (3.7,0.25) {column space of $A$};
\draw[->, emph] (1.2,0.4) -- (2.6,2.6) node[lab, above] {$\mathbf b$};
\draw[->, hl] (1.2,0.4) -- (2.6,0.9) node[lab, below right] {$\mathbf p$};
\draw[dashed] (2.6,0.9) -- node[lab, right] {$\mathbf e$} (2.6,2.6);
\end{tikzpicture}
\end{center}
```
:::

::: {.problem #prob-mit1806s10-6-q4 origin="external" source="mit1806s10-6-q4"}
Find the plane that gives the best fit to the 4 values $\mathbf{b}=(0,1,3,4)$ at the corners $(1,0)$ and $(0,1)$ and $(-1,0)$ and $(0,-1)$ of a square. The equations $C+Dx+Ey=b$ at those 4 points are $A\mathbf{x}=\mathbf{b}$ with 3 unknowns $\mathbf{x}=(C,D,E)$. What is $A$? At the center $(0,0)$ of the square, show that $C+Dx+Ey$ is the average of the $b$'s.
:::

::: {.problem #prob-mit18065ps-10-q12 origin="external" source="mit18065ps-10-q12"}
Problems 12 and 17 use four data points $\mathbf{b}=(0,8,8,20)$ to bring out the key ideas.


With $\mathbf{b}=0,8,8,20$ at $t=0,1,3,4$, set up and solve the normal equations $A^{\mathsf T}A\widehat{\mathbf{x}}=A^{\mathsf T}\mathbf{b}$. For the best straight line in Figure II.3a, find its four heights $p_i$ and four errors $e_i$. What is the minimum squared error $E=e_1^2+e_2^2+e_3^2+e_4^2$?

*Note (these notes):* The four data points:

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->, faint] (-0.3,0) -- (4.6,0) node[lab, right] {$t$};
\draw[->, faint] (0,-0.2) -- (0,2.8) node[lab, above] {$b$};
\node[dot] at (0,0.00) {}; \node[lab, tick, below] at (0,0) {$0$}; \node[lab, tick, above left] at (0,0.00) {$0$};
\node[dot] at (1,0.96) {}; \node[lab, tick, below] at (1,0) {$1$}; \node[lab, tick, above left] at (1,0.96) {$8$};
\node[dot] at (3,0.96) {}; \node[lab, tick, below] at (3,0) {$3$}; \node[lab, tick, above left] at (3,0.96) {$8$};
\node[dot] at (4,2.40) {}; \node[lab, tick, below] at (4,0) {$4$}; \node[lab, tick, above left] at (4,2.40) {$20$};
\end{tikzpicture}
\end{center}
```
:::

::: {.problem #prob-mit18s096finps-1-q10 origin="external" source="mit18s096finps-1-q10"}
(Linear regression) Suppose that a set of $n$ vectors $v_1,v_2,\cdots,v_n\in\mathbb R^m$ and a vector $w\in\mathbb R^m$ is given. We seek reals $x_1,x_2,\cdots,x_n$ that minimizes the following quantity:
$$L=\Big\|\Big(\sum_{i=1}^nx_iv_i\Big)-w\Big\|.$$
Let $A$ be an $m\times n$ matrix whose $i$-th column is the vector $v_i$ and let $x$ be an $n$-dimensional column vector whose $i$-th coordinate is $x_i$. Then the above can be re-wrtten as minimizing
$$L=\|Ax-w\|.$$

(a) Show that the problem can be directly solved if $A$ is a diagonal matrix.

(b) Suppose that the SVD of $A$ is given as $A=U\Sigma V^T$. Then
$$Ax-w=U\Sigma V^Tx-w=U\Sigma V^Tx-UU^Tw=U(\Sigma V^Tx-U^Tw).$$
Use this equation to explain how the general problem reduces to the special case when $A$ is a diagonal matrix.

(c) Suppose that we are given $n$ data points $(x_1,y_1),\cdots,(x_n,y_n)$ in $\mathbb R^2$. Our goal is to find a linear equation $y=ax+b$ that 'best fits' the data. Formally, we would like to find reals $a$ and $b$ that minimizes
$$\sum_{i=1}^n(ax_i+b-y_i)^2.$$
Explain how this problem is a special case of the problem given above.

(d) Extend (c) to describe the problem of finding a quadratic equation $y=ax^2+bx+c$ that 'best fits' the data points $(x_1,y_1),\dots,(x_n,y_n)\in\mathbb R^2$ as a special case of the problem given above.
:::
