::: {.problem #prob-mit18212ps-1-q18 origin="external" source="mit18212ps-1-q18"}
(Bonus problem.) Prove that the number of set-partitions $\pi$ of the set $[n]:=\{1,\dots,n\}$ such that, for any $i=1,\dots,n-1$, the consecutive numbers $i$ and $i+1$ do not belong to the same block of $\pi$ equals the number of set-partitions of the set $[n-1]$.
:::

::: {.problem #prob-mit18212ps-2-q1 origin="external" source="mit18212ps-2-q1"}
Show that the number of non-crossing partitions of the set $\{1,\dots,n\}$ equals the Catalan number $C_n=\frac1{n+1}\binom{2n}{n}$. (A bijective proof is preferable. For example, you can use the fact that $C_n$ is equal to the number of Dyck paths with $2n$ steps.)
:::

::: {.problem #prob-mit18212ps-2-q3 origin="external" source="mit18212ps-2-q3"}
The Bell number $B(n)$ is the total number of partitions of an $n$ element set, i.e., $B(n)=S(n,1)+S(n,2)+\dots+S(n,n)$.

Show that the Bell numbers can be calculated using the Bell triangle:
$$\begin{matrix}
&&&&1&&&&\\
&&&1&&2&&&\\
&&2&&3&&5&&\\
&5&&7&&10&&15&\\
15&&20&&27&&37&&52
\end{matrix}$$
In this triangle, the first number in each row (except the first row) equals the last number in the previous row; and any other number equals the sum of the two numbers to the left and above it. The Bell numbers $B(0)=1$, $B(1)=1$, $B(2)=2$, $B(3)=5$, $B(4)=15$, $B(5)=52,\dots$ appear as the first entries (and also the last entries) in rows of this triangle.
:::

::: {.problem #prob-mit18212ps-2-q4 origin="external" source="mit18212ps-2-q4"}
Show that the Bell number $B(n)$ is given by
$$B(n)=\frac1e\sum_{k=0}^{\infty}\frac{k^n}{k!}.$$
:::
