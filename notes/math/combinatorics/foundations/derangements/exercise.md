::: {.problem #prob-cs70-10-q2 origin="external" source="cs70-10.6-q2"}
Using (3) and the boundary conditions $D_1 = 0$ and $D_2 = 1$, derive (4). [Hint: For $n \ge 2$, define $Q_n = D_n - nD_{n-1}$ and obtain a recursion for $Q_n$.]

*Note (these notes):* (3) is the recurrence $D_n=(n-1)(D_{n-1}+D_{n-2})$ (@prp-derangement-recurrence) and (4) is the formula $D_n=n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}$ (@thm-derangement-count).
:::

::: {.problem #prob-mcs-14-q53 origin="external" source="mcs-14-q53"}
A *derangement* is a permutation $(x_1,x_2,\dots,x_n)$ of the set $\{1,2,\dots,n\}$ such that $x_i\ne i$ for all $i$. For example, $(2,3,4,5,1)$ is a derangement, but $(2,1,3,5,4)$ is not because 3 appears in the third position. The objective of this problem is to count derangements.

It turns out to be easier to start by counting the permutations that are *not* derangements. Let $S_i$ be the set of all permutations $(x_1,x_2,\dots,x_n)$ that are not derangements because $x_i=i$. So the set of non-derangements is

$$
\bigcup_{i=1}^{n}S_i.
$$

**(a)** What is $|S_i|$?

**(b)** What is $\left|S_i\cap S_j\right|$ where $i\ne j$?

**(c)** What is $\left|S_{i_1}\cap S_{i_2}\cap\cdots\cap S_{i_k}\right|$ where $i_1,i_2,\dots,i_k$ are all distinct?

**(d)** Use the inclusion-exclusion formula to express the number of non-derangements in terms of sizes of possible intersections of the sets $S_1,\dots,S_n$.

**(e)** How many terms in the expression in part (d) have the form

$$
\left|S_{i_1}\cap S_{i_2}\cap\cdots\cap S_{i_k}\right|?
$$

**(f)** Combine your answers to the preceding parts to prove the number of non-derangements is:

$$
n!\left(\frac{1}{1!}-\frac{1}{2!}+\frac{1}{3!}-\cdots\pm\frac{1}{n!}\right).
$$

Conclude that the number of derangements is

$$
n!\left(1-\frac{1}{1!}+\frac{1}{2!}-\frac{1}{3!}+\cdots\pm\frac{1}{n!}\right).
$$

**(g)** As $n$ goes to infinity, the number of derangements approaches a constant fraction of all permutations. What is that constant? *Hint:*

$$
e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots
$$
:::
