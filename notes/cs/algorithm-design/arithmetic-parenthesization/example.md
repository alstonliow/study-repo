<!-- Added 2026-12-09: examples after CLRS 3e (Figure 15.5, matrix-chain multiplication) in our own words. -->

::: {#exm-matrix-chain-table .example name="Matrix-chain order, six matrices" level="medium"}

*Problem:* Matrices $A_1,\dots,A_6$ have sizes $30\times35$, $35\times15$, $15\times5$, $5\times10$, $10\times20$, $20\times25$; write $d_0,\dots,d_6=30,35,15,5,10,20,25$, so $A_i$ is $d_{i-1}\times d_i$. Multiplying a $p\times q$ matrix by a $q\times r$ matrix costs $pqr$ scalar multiplications. Find the cheapest parenthesization of $A_1A_2\cdots A_6$. The subproblems are intervals, as in @exm-arithmetic-parenthesization.

*Solution:*

1. Let $m(i,j)$ be the least cost of computing $A_i\cdots A_j$. The last product splits the interval at some $k$ with $i\le k<j$: the left factor is a $d_{i-1}\times d_k$ matrix and the right one is $d_k\times d_j$, so
   $$m(i,j)=\min_{i\le k<j}\bigl\{m(i,k)+m(k+1,j)+d_{i-1}d_kd_j\bigr\}\quad(i<j),$$
   with $m(i,i)=0$.

2. Length $2$: $m(1,2)=30\cdot35\cdot15=15750$, $m(2,3)=35\cdot15\cdot5=2625$, $m(3,4)=15\cdot5\cdot10=750$, $m(4,5)=5\cdot10\cdot20=1000$, $m(5,6)=10\cdot20\cdot25=5000$.

3. Length $3$, one cell in full: $m(2,4)$ has two splits. For $k=2$ the cost is $0+m(3,4)+d_1d_2d_4=750+35\cdot15\cdot10=750+5250=6000$. For $k=3$ it is $m(2,3)+0+d_1d_3d_4=2625+35\cdot5\cdot10=2625+1750=4375$. So $m(2,4)=4375$ with $k=3$. The other cells are $m(1,3)=7875$ ($k=1$), $m(3,5)=2500$ ($k=3$), $m(4,6)=3500$ ($k=5$).

4. Length $4$: $m(1,4)=9375$, $m(2,5)=7125$, $m(3,6)=5375$, each with $k=3$. Length $5$: $m(1,5)=11875$ and $m(2,6)=10500$, again with $k=3$.

5. The answer cell $m(1,6)$ has five splits, with $d_0d_kd_6=30\cdot d_k\cdot25$:

   | $k$ | $m(1,k)$ | $m(k+1,6)$ | $d_0d_kd_6$ | total |
   |---|---|---|---|---|
   | 1 | 0 | 10500 | 26250 | 36750 |
   | 2 | 15750 | 5375 | 11250 | 32375 |
   | 3 | 7875 | 3500 | 3750 | 15125 |
   | 4 | 9375 | 5000 | 7500 | 21875 |
   | 5 | 11875 | 0 | 15000 | 26875 |

   The least is $m(1,6)=15125$, at $k=3$.

6. Reading the recorded splits back: $k=3$ gives $(A_1A_2A_3)(A_4A_5A_6)$; the left part splits at $k=1$ and the right part at $k=5$. The optimal order is
   $$\bigl(A_1(A_2A_3)\bigr)\bigl((A_4A_5)A_6\bigr),$$
   with $15125$ multiplications. The naive left-to-right order $((((A_1A_2)A_3)A_4)A_5)A_6$ costs $15750+30\cdot15\cdot5+30\cdot5\cdot10+30\cdot10\cdot20+30\cdot20\cdot25=15750+2250+1500+6000+15000=40500$.

7. The table has $5+4+3+2+1=15$ cells above the diagonal, and a cell of length $\ell$ tries $\ell-1$ splits, $35$ candidates in all. For $n$ matrices this is $O(n^2)$ cells with $O(n)$ work each, $O(n^3)$, the same count as in @exm-arithmetic-parenthesization.

:::
