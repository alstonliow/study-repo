::: {.problem #prob-mit18212ps-3-q11 origin="external" source="mit18212ps-3-q11"}
Show that the value $I_n(-1)$ of the tree inversion polynomial equals the number $A_n$ of alternating permutations $w\in S_n$, i.e., permutations such that $w_1<w_2>w_3<w_4>\cdots$. (Hint: You can use the result of the previous problem.)
:::

::: {.problem #prob-mit18212ps-3-q12 origin="external" source="mit18212ps-3-q12"}
Let $A_n$ be the number of alternating permutations in $S_n$. (The numbers $A_n$ are known under many different names: Euler numbers, zigzag numbers, up-down numbers, tangent numbers, secant numbers. The problem of calculating $A_n$ is known as André's problem. The numbers $A_n$ are also closely related Bernoulli numbers.)

Show that the exponential generating function for $A_n$ is
$$\sum_{n\ge0}A_n\frac{x^n}{n!}=\tan(x)+\sec(x).$$
:::

::: {.problem #prob-mit18212ps-3-q13 origin="external" source="mit18212ps-3-q13"}
The Bernoulli-Euler triangle is the triangular array of numbers
$$\begin{matrix}
&&&&&1&&&&&\\
&&&&0&&1&&&&\\
&&&1&&1&&0&&&\\
&&0&&1&&2&&2&&\\
&5&&5&&4&&2&&0&\\
0&&5&&10&&14&&16&&16
\end{matrix}$$
Each odd/even row of this triangle is obtained by adding the numbers in the row above it starting from the right/left.

Show that the numbers $1,1,2,5,16,\dots$ that appear on the sides of this triangle are the numbers $A_n$ of alternating permutations in $S_n$.
:::
