<!-- Added 2026-12-24: a run of LU with partial pivoting and the two triangular solves; numbers are our own, computed with exact fractions in Python. -->

::: {#exm-lu-stability-solve .example name="LU with two row exchanges, then the solve"}

*Problem:* Solve $A\mathbf x=\mathbf b$ by LU with partial pivoting (@def-partial-pivoting) for
$$A=\begin{bmatrix}2&1&1\\4&3&3\\8&7&9\end{bmatrix},\qquad\mathbf b=\begin{bmatrix}3\\7\\19\end{bmatrix}.$$

*Solution:* Start with $p=(1,2,3)$ and $U=A$.

1. Column 1 is $(2,4,8)$: the pivot row is $3$. Swap rows $1$ and $3$, so $p=(3,2,1)$. The multipliers are $\ell_{21}=4/8$ and $\ell_{31}=2/8$.

2. Below the diagonal, column 2 is now $(-\tfrac12,-\tfrac34)$: the pivot row is $3$. Swap rows $2$ and $3$ of $U$, of column 1 of $L$, and of $p$. The multiplier is $\ell_{32}=(-\tfrac12)/(-\tfrac34)=\tfrac23$.

3. The last pivot $-\tfrac23$ is not zero.

| after step | $p$ | $L$ (rows) | $U$ (rows) |
|---|---|---|---|
| 1 | (3,2,1) | (1,0,0), $(\tfrac12,1,0)$, $(\tfrac14,0,1)$ | (8,7,9), $(0,-\tfrac12,-\tfrac32)$, $(0,-\tfrac34,-\tfrac54)$ |
| 2 | (3,1,2) | (1,0,0), $(\tfrac14,1,0)$, $(\tfrac12,\tfrac23,1)$ | (8,7,9), $(0,-\tfrac34,-\tfrac54)$, $(0,0,-\tfrac23)$ |

4. The permuted right side is $P\mathbf b=(b_3,b_1,b_2)=(19,3,7)$. Forward substitution $L\mathbf y=P\mathbf b$: $y_1=19$, $y_2=3-\tfrac14\cdot19=-\tfrac74$, $y_3=7-\tfrac12\cdot19-\tfrac23\cdot(-\tfrac74)=-\tfrac43$.

5. Back substitution $U\mathbf x=\mathbf y$: $x_3=(-\tfrac43)/(-\tfrac23)=2$, $x_2=\bigl(-\tfrac74+\tfrac54\cdot2\bigr)/(-\tfrac34)=-1$, $x_1=(19-7\cdot(-1)-9\cdot2)/8=1$.

So $\mathbf x=(1,-1,2)$. A floating-point run gives the same numbers up to rounding.

:::
