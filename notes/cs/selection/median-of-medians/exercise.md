::: {.problem #prob-clrs3e-9-q2 origin="external" source="clrs3e-9-q2"}
**Weighted median**

For $n$ distinct elements $x_1,x_2,\dots,x_n$ with positive weights $w_1,w_2,\dots,w_n$ such that $\sum_{i=1}^nw_i=1$, the *weighted (lower) median* is the element $x_k$ satisfying
$$\sum_{x_i<x_k}w_i<\frac12$$
and
$$\sum_{x_i>x_k}w_i\le\frac12\,.$$
For example, if the elements are $0.1,0.35,0.05,0.1,0.15,0.05,0.2$ and each element equals its weight (that is, $w_i=x_i$ for $i=1,2,\dots,7$), then the median is $0.1$, but the weighted median is $0.2$.

**a.** Argue that the median of $x_1,x_2,\dots,x_n$ is the weighted median of the $x_i$ with weights $w_i=1/n$ for $i=1,2,\dots,n$.

**b.** Show how to compute the weighted median of $n$ elements in $O(n\lg n)$ worst-case time using sorting.

**c.** Show how to compute the weighted median in $\Theta(n)$ worst-case time using a linear-time median algorithm such as SELECT from Section 9.3.

The *post-office location problem* is defined as follows. We are given $n$ points $p_1,p_2,\dots,p_n$ with associated weights $w_1,w_2,\dots,w_n$. We wish to find a point $p$ (not necessarily one of the input points) that minimizes the sum $\sum_{i=1}^nw_id(p,p_i)$, where $d(a,b)$ is the distance between points $a$ and $b$.

**d.** Argue that the weighted median is a best solution for the 1-dimensional post-office location problem, in which points are simply real numbers and the distance between points $a$ and $b$ is $d(a,b)=|a-b|$.

**e.** Find the best solution for the 2-dimensional post-office location problem, in which the points are $(x,y)$ coordinate pairs and the distance between points $a=(x_1,y_1)$ and $b=(x_2,y_2)$ is the *Manhattan distance* given by $d(a,b)=|x_1-x_2|+|y_1-y_2|$.
:::

::: {.problem #prob-clrs3e-9-q3 origin="external" source="clrs3e-9-q3"}
**Small order statistics**

We showed that the worst-case number $T(n)$ of comparisons used by SELECT to select the $i$th order statistic from $n$ numbers satisfies $T(n)=\Theta(n)$, but the constant hidden by the $\Theta$-notation is rather large. When $i$ is small relative to $n$, we can implement a different procedure that uses SELECT as a subroutine but makes fewer comparisons in the worst case.

**a.** Describe an algorithm that uses $U_i(n)$ comparisons to find the $i$th smallest of $n$ elements, where
$$U_i(n)=\begin{cases}T(n)&\text{if }i\ge n/2\,,\\\lfloor n/2\rfloor+U_i(\lceil n/2\rceil)+T(2i)&\text{otherwise}\,.\end{cases}$$
(*Hint:* Begin with $\lfloor n/2\rfloor$ disjoint pairwise comparisons, and recurse on the set containing the smaller element from each pair.)

**b.** Show that, if $i<n/2$, then $U_i(n)=n+O(T(2i)\lg(n/i))$.

**c.** Show that if $i$ is a constant less than $n/2$, then $U_i(n)=n+O(\lg n)$.

**d.** Show that if $i=n/k$ for $k\ge2$, then $U_i(n)=n+O(T(2n/k)\lg k)$.
:::
