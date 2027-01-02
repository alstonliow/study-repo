<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-clrs3e-9-q2" status="draft"}
In sorted order, the two conditions say that $x_k$ is the first element at which the running sum of the weights reaches $\frac12$. So the weighted median exists and is unique.

**a.** Let $x_k$ be the median, of rank $\lfloor(n+1)/2\rfloor$. The elements below it weigh $\frac{\lfloor(n+1)/2\rfloor-1}{n}<\frac12$. Those above it weigh $\frac{n-\lfloor(n+1)/2\rfloor}{n}\le\frac12$.

**b.** Sort the elements ($O(n\lg n)$), then add up the weights from the smallest on and return the first element at which the sum reaches $\frac12$ ($O(n)$).

**c.** Find the first element of $S$ at which the running sum reaches a target $t$; start with $t=\frac12$.

1. Take the median $x$ of $S$ with SELECT and partition $S$ into $L=\{y<x\}$ and $R=\{y>x\}$.

2. Let $w(L)$ be the total weight of $L$. If $w(L)\ge t$, search $L$ with target $t$.

3. Otherwise, if $w(L)+w(x)\ge t$, return $x$.

4. Otherwise search $R$ with target $t-w(L)-w(x)$.

Each call takes $\Theta(\lvert S\rvert)$ time and halves the size, so $T(n)=T(n/2)+\Theta(n)=\Theta(n)$.

**d.** Let $f(p)=\sum_iw_i\lvert p-x_i\rvert$, let $x_k$ be the weighted median, and write $W(\cdot)$ for the total weight of the points with the stated property.

1. For $p>x_k$: each point $x_i\le x_k$ gets farther by $p-x_k$, and each other point gets nearer by at most $p-x_k$. So
$$f(p)-f(x_k)\ge(p-x_k)\big(W(x_i\le x_k)-W(x_i>x_k)\big)\ge0,$$
since $W(x_i>x_k)\le\frac12$.

2. For $p<x_k$, in the same way,
$$f(p)-f(x_k)\ge(x_k-p)\big(W(x_i\ge x_k)-W(x_i<x_k)\big)>0,$$
since $W(x_i<x_k)<\frac12$.

3. So $x_k$ minimises $f$. Equal points cause no trouble: the argument never used that they differ.

**e.** The sum splits into two independent one-dimensional problems:
$$\sum_iw_i\big(\lvert x-x_i\rvert+\lvert y-y_i\rvert\big)=\sum_iw_i\lvert x-x_i\rvert+\sum_iw_i\lvert y-y_i\rvert.$$
So take $x$ the weighted median of the $x_i$ and $y$ the weighted median of the $y_i$, each with the weights $w_i$.
:::
