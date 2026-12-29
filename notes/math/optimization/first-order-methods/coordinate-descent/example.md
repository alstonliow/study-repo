<!-- Added 2026-12-28: our own numbers, computed by a script; the block was in note.md without numbers before. -->

::: {#exm-coordinate-descent-lasso .example name="Lasso by coordinate descent"}

*Problem:* minimise $\frac12\lVert Ax-b\rVert^2+\lambda\lVert x\rVert_1$ for
$$
A=\begin{pmatrix}1&1\\0&1\\1&0\end{pmatrix},\qquad b=\begin{pmatrix}3\\2\\2\end{pmatrix},\qquad\lambda=1 .
$$

*Solution:* both columns have $\lVert a_i\rVert^2=2$.

1. Start with $x=(0,0)$ and $r=(3,2,2)$. For $x_1$: $\rho=3+2=5$, so $x_1=\frac{5-1}2=2$ and $r=(1,2,0)$.

2. For $x_2$: $\rho=1+2=3$, so $x_2=\frac{3-1}2=1$ and $r=(0,1,0)$. The first cycle ends with $F=\frac12+3=3.5$.

3. Second cycle, $x_1$: $\rho=0+0+2\cdot2=4$, so $x_1=1.5$ and $r=(0.5,1,0.5)$. For $x_2$: $\rho=1.5+2=3.5$, so $x_2=1.25$.

4. The values of $x$ after the cycles are $(2,1)$, $(1.5,1.25)$, $(1.375,1.3125),\dots$ with $F=3.5,\,3.1875,\,3.168,\dots$ They approach $(\frac43,\frac43)$ with $F=\frac{19}6\approx3.167$.

5. *Test* by @prp-lasso-optimality: at $(\frac43,\frac43)$ the residual is $(\frac13,\frac23,\frac23)$, and $a_1^{\mathsf T}r=a_2^{\mathsf T}r=1=\lambda$. So this is the minimum.

6. Without the penalty the solution is $(\frac53,\frac53)$. Since $A^{\mathsf T}b=(5,5)$, the lasso gives $x=0$ for every $\lambda\ge5$.

:::
