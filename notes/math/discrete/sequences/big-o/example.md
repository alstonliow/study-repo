<!-- Added 2026-12-09: examples after CLRS 3e (Section 3.1, finding the constants of a tight bound) in our own words. -->

::: {#exm-theta-constants .example name="Finding the constants of a tight bound" level="easy"}

*Problem:* Show that $f(n)=\frac12n^2-3n=\Theta(n^2)$ by finding constants $c_1,c_2>0$ and $N$ with $c_1n^2\le f(n)\le c_2n^2$ for all $n\ge N$ (@def-big-omega-big-theta-extra).

*Solution:*

1. Divide the required inequalities by $n^2$ (positive): we need
   $$c_1\le\frac12-\frac3n\le c_2.$$

2. *Upper bound.* For every $n\ge1$ we have $\frac12-\frac3n\le\frac12$, so $c_2=\frac12$ works.

3. *Lower bound.* The middle term $\frac12-\frac3n$ grows with $n$. It is positive when $n>6$, and at $n=7$ it equals $\frac12-\frac37=\frac{7-6}{14}=\frac1{14}$. For all $n\ge7$ we have $\frac3n\le\frac37$, so $\frac12-\frac3n\ge\frac1{14}$. Take $c_1=\frac1{14}$.

4. So $\frac1{14}n^2\le\frac12n^2-3n\le\frac12n^2$ for all $n\ge N=7$, and $f(n)=\Theta(n^2)$ by definition. Other choices also work, for instance $c_1=\frac1{10}$ from $N=8$ on, since $\frac12-\frac38=\frac18\ge\frac1{10}$; only the existence of some constants matters.

:::

::: {#exm-not-big-o .example name="A function that is not $O(n^2)$" level="easy"}

*Problem:* Show that $6n^3\ne O(n^2)$.

*Solution:*

1. Suppose, for contradiction, that there are $c>0$ and $N$ with $6n^3\le cn^2$ for all $n\ge N$ (@def-big-o).

2. Divide by $n^2>0$: this says $6n\le c$ for all $n\ge N$.

3. But the left side grows without bound: for $n=\max(N,\lceil c/6\rceil+1)$ we get $6n>c$, a contradiction.

4. So no constants exist, and $6n^3\ne O(n^2)$. The same argument shows that any function with a larger exponent is not $O$ of a function with a smaller one, which is why $\Theta$ distinguishes $n^2$ from $n^3$ while it ignores the factor $\frac12$ and the lower term $-3n$ of the first example.

:::
