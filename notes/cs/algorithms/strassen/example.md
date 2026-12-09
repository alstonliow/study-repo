<!-- Added 2026-12-09: examples after CLRS 3e (Section 4.2, the cost of Strassen's method) in our own words. -->

::: {#exm-strassen-operation-count .example name="Counting the operations of Strassen's method" level="medium"}

*Problem:* Take the seven products of @thm-strassen and recurse all the way down to $1\times1$ matrices. Count the multiplications and additions for $n=2^k$, and compare with the definition, which uses $n^3$ multiplications and $n^2(n-1)$ additions. From which $n$ on is Strassen's method cheaper in total?

*Solution:*

1. *Additions in one level.* Forming the factors of $M_1,\dots,M_7$ takes $2,1,1,1,1,2,2$ additions or subtractions of $\frac n2\times\frac n2$ matrices: $M_1$ needs $A_{11}+A_{22}$ and $B_{11}+B_{22}$; $M_2$ needs $A_{21}+A_{22}$; $M_3$ needs $B_{12}-B_{22}$; $M_4$ needs $B_{21}-B_{11}$; $M_5$ needs $A_{11}+A_{12}$; $M_6$ needs $A_{21}-A_{11}$ and $B_{11}+B_{12}$; $M_7$ needs $A_{12}-A_{22}$ and $B_{21}+B_{22}$. That is $10$ in all. Combining the products takes $3,1,1,3$ for $C_{11},C_{12},C_{21},C_{22}$, which is $8$ more.

2. One level therefore costs $18$ matrix additions of size $\frac n2\times\frac n2$, that is $18\bigl(\frac n2\bigr)^2$ scalar additions.

3. *Recurrences.* Let $M(n)$ and $A(n)$ count multiplications and additions. Then $M(1)=1$, $A(1)=0$ and
   $$M(n)=7M(n/2),\qquad A(n)=7A(n/2)+18\Bigl(\frac n2\Bigr)^2.$$

4. *Solve.* For $n=2^k$ we get $M(n)=7^k$. The first additions are $A(2)=18$ and $A(4)=7\cdot18+18\cdot4=198$, which fit $A(2^k)=6(7^k-4^k)$. To verify the formula, insert it into the recurrence, using $\bigl(\frac n2\bigr)^2=4^{k-1}$:
   $$7\cdot6\bigl(7^{k-1}-4^{k-1}\bigr)+18\cdot4^{k-1}=6\cdot7^k-24\cdot4^{k-1}=6\cdot7^k-6\cdot4^k.$$

5. *Total.* Strassen needs $7^k+6(7^k-4^k)=7^{k+1}-6\cdot4^k$ operations, the definition needs $n^3+n^2(n-1)=2n^3-n^2$:

   | $n$ | Strassen | definition |
   |---|---|---|
   | $2$ | $25$ | $12$ |
   | $8$ | $2017$ | $960$ |
   | $64$ | $798967$ | $520192$ |
   | $512$ | $280902385$ | $268173312$ |
   | $1024$ | $1971035287$ | $2146435072$ |

6. So with recursion down to single numbers Strassen's method wins only from $n=1024$ on. The exponent $\log_27\approx2.81$ beats $3$ only slowly, because the $18$ additions per level carry a large constant $6$ in front of $n^{\log_27}$. This is why practical versions stop the recursion at a moderate block size and multiply those blocks by the definition.

:::
