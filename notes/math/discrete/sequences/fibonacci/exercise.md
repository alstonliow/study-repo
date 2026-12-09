<!-- Migrated from 1058note exercises/chapters (CN end-of-chapter exercises). -->

::: {.problem #prob-sequences-07 origin="external" source="fit1058-cn-6.16-q7"}
The *Lucas sequence* is defined by
$$l_1=1,\quad l_2=3,\quad l_n=l_{n-1}+l_{n-2}\ (n\ge3).$$
Adapt the approach of §6.7.4 to develop a formula for $l_n$, and then prove
by induction that it works.
:::

::: {.problem #prob-clrs3e-31-q3 origin="external" source="clrs3e-31-q3"}
**Three algorithms for Fibonacci numbers**

This problem compares the efficiency of three methods for computing the $n$th Fibonacci number $F_n$, given $n$. Assume that the cost of adding, subtracting, or multiplying two numbers is $O(1)$, independent of the size of the numbers.

**a.** Show that the running time of the straightforward recursive method for computing $F_n$ based on recurrence (3.22) is exponential in $n$. (See, for example, the $\textsc{Fib}$ procedure on page 775.)

**b.** Show how to compute $F_n$ in $O(n)$ time using memoization.

**c.** Show how to compute $F_n$ in $O(\lg n)$ time using only integer addition and multiplication. (Hint: Consider the matrix
$$\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$$
and its powers.)

**d.** Assume now that adding two $\beta$-bit numbers takes $\Theta(\beta)$ time and that multiplying two $\beta$-bit numbers takes $\Theta(\beta^2)$ time. What is the running time of these three methods under this more reasonable cost measure for the elementary arithmetic operations?
:::

::: {.problem #prob-clrs3e-4-q4 origin="external" source="clrs3e-4-q4"}
**Fibonacci numbers**

This problem develops properties of the Fibonacci numbers, which are defined by recurrence (3.22). We shall use the technique of generating functions to solve the Fibonacci recurrence. Define the *generating function* (or *formal power series*) $\mathcal F$ as
$$\mathcal F(z)=\sum_{i=0}^{\infty}F_iz^i=0+z+z^2+2z^3+3z^4+5z^5+8z^6+13z^7+21z^8+\cdots\,,$$
where $F_i$ is the $i$th Fibonacci number.

**a.** Show that $\mathcal F(z)=z+z\mathcal F(z)+z^2\mathcal F(z)$.

**b.** Show that
$$\mathcal F(z)=\frac{z}{1-z-z^2}=\frac{z}{(1-\phi z)(1-\hat\phi z)}=\frac1{\sqrt5}\left(\frac1{1-\phi z}-\frac1{1-\hat\phi z}\right),$$
where
$$\phi=\frac{1+\sqrt5}2=1.61803\ldots$$
and
$$\hat\phi=\frac{1-\sqrt5}2=-0.61803\ldots\,.$$

**c.** Show that
$$\mathcal F(z)=\sum_{i=0}^{\infty}\frac1{\sqrt5}\left(\phi^i-\hat\phi^i\right)z^i\,.$$

**d.** Use part (c) to prove that $F_i=\phi^i/\sqrt5$ for $i>0$, rounded to the nearest integer. (*Hint:* Observe that $|\hat\phi|<1$.)
:::
