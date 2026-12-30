<!-- 2026-12-29: our own matrices; all numbers computed by a script. -->

::: {#exm-gpu-memory-and-arithmetic-intensity-tiled-run .example name="A tiled product of two 4 by 4 matrices" level="easy"}

*Problem:* Run the tiled matrix product with $n=4$, $t=2$ on
$$
\begin{aligned}
A&=\begin{pmatrix}1&2&0&1\\0&1&3&2\\2&0&1&1\\1&1&0&2\end{pmatrix},\\
B&=\begin{pmatrix}1&0&2&1\\2&1&0&0\\0&3&1&2\\1&1&1&0\end{pmatrix}.
\end{aligned}
$$

*Solution:*

1. The starts $i_0,j_0,k_0$ each take the values $0$ and $2$, so there are $8$ tile steps, with $k_0$ running fastest.

2. Each step adds the product of a $2\times2$ tile of $A$ and one of $B$ to a tile of $C$. A tile is written row by row, with rows separated by a semicolon.

| $i_0$ | $j_0$ | $k_0$ | added | tile of $C$ after |
|---|---|---|---|---|
| 0 | 0 | 0 | 5 2; 2 1 | 5 2; 2 1 |
| 0 | 0 | 2 | 1 1; 2 11 | 6 3; 4 12 |
| 0 | 2 | 0 | 2 1; 0 0 | 2 1; 0 0 |
| 0 | 2 | 2 | 1 0; 5 6 | 3 1; 5 6 |
| 2 | 0 | 0 | 2 0; 3 1 | 2 0; 3 1 |
| 2 | 0 | 2 | 1 4; 2 2 | 3 4; 5 3 |
| 2 | 2 | 0 | 4 2; 2 1 | 4 2; 2 1 |
| 2 | 2 | 2 | 2 2; 2 0 | 6 4; 4 1 |

3. The result, the same as with the triple loop, is
$$
C=\begin{pmatrix}6&3&3&1\\4&12&5&6\\3&4&6&4\\5&3&4&1\end{pmatrix}.
$$

4. Every step loads two tiles of $4$ numbers, $64$ numbers in all, which is $2n^3/t$. One thread per entry would read $2n^3=128$.

:::
