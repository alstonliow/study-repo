<!-- Added 2026-12-09: examples after CLRS 3e (Section 15.1, the price table and the table of best revenues) in our own words. -->

::: {#exm-rod-cutting-price-table .example name="Rod of length 10 with a larger price table" level="easy"}

*Problem:* A piece of length $1,\dots,10$ sells for $v(1),\dots,v(10)=1,5,8,9,10,17,17,20,24,30$. Compute the best revenue $x(\ell)$ for every $\ell\le10$ with the relation of @exm-rod-cutting, and read off the cuts for $\ell=7$.

*Solution:*

1. Base case: $x(0)=0$. For $\ell=1$ the only first piece is $1$, so $x(1)=v(1)+x(0)=1$.

2. For $\ell=2$: $x(2)=\max\{v(1)+x(1),\,v(2)+x(0)\}=\max\{2,5\}=5$, best first piece $2$.

3. For $\ell=3$: $x(3)=\max\{1+5,\,5+1,\,8+0\}=8$, first piece $3$. For $\ell=4$: $x(4)=\max\{1+8,\,5+5,\,8+1,\,9+0\}=10$, first piece $2$; two pieces of length $2$ beat the whole rod, which sells for only $9$.

4. For $\ell=5$: the candidates are $1+10,\ 5+8,\ 8+5,\ 9+1,\ 10+0$, that is $11,13,13,10,10$, so $x(5)=13$ with first piece $2$. For $\ell=6$: the values $v(p)+x(6-p)$ for $p=1,\dots,6$ are $14,15,16,14,11,17$, hence $x(6)=17$ with $p=6$.

5. For $\ell=7$: the values $v(p)+x(7-p)$ for $p=1,\dots,7$ are $1+17,\ 5+13,\ 8+10,\ 9+8,\ 10+5,\ 17+1,\ 17+0$, that is $18,18,18,17,15,18,17$, so $x(7)=18$ (several ties; we take the first, $p=1$).

6. The same computation gives $x(8)=22$ with $p=2$ ($5+x(6)=22$, while $v(8)=20$), $x(9)=25$ with $p=3$ ($8+x(6)=25$), and $x(10)=30$ with $p=10$ (the best of the others is $27$).

7. Resulting table:

| $\ell$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $x(\ell)$ | 0 | 1 | 5 | 8 | 10 | 13 | 17 | 18 | 22 | 25 | 30 |

8. Cuts for $\ell=7$: with $p=1$ we sell a piece of length $1$ and continue with $x(6)$, whose best first piece is $6$ (sold whole). So the rod is cut into $1+6$ for revenue $1+17=18$. Another optimal answer is $2+2+3$ ($5+5+8=18$), reached by choosing $p=2$ at $\ell=7$ ($x(5)$ starts with a piece $2$, and $x(3)$ is a piece $3$).

The whole rod is already optimal for $\ell=1,2,3,6,10$; for $\ell=4,5,7,8,9$ cutting strictly helps.

:::
