<!-- Added 2026-12-24 in our own words. -->

::: {#exm-comparison-sorting-comparators .example name="Three comparators for points" level="easy"}

*Problem:* Which of these tests $(a,b)\prec(a',b')$ on points are strict weak orders (@def-strict-weak-order)? (i) $a<a'$, or $a=a'$ and $b>b'$. (ii) $a\le a'$. (iii) $a<a'$ and $b<b'$.

*Solution:*

1. (i) is one. It compares the tuples $(a,-b)$ lexicographically, and tuples are totally ordered (@prp-strict-weak-order-key and the paragraph after it). It sorts by $a$ increasingly and, for equal $a$, by $b$ decreasingly; in C++ the body is `return x.a != y.a ? x.a < y.a : x.b > y.b;`.

2. (ii) is not: $a\le a$, so $x\prec x$ holds.

3. (iii) is not. It satisfies conditions 1 and 2, but ties are not transitive: $(1,2)\sim(2,1)$, since $1<2$ and $2>1$, and $(2,1)\sim(2,3)$, since neither first entry is smaller, yet $(1,2)\prec(2,3)$.

:::

::: {#exm-comparison-sorting-isolated .example name="Intervals that meet no other" level="easy"}

*Problem:* Which of the intervals $[7,9],[1,4],[11,12],[2,3],[6,8]$ meet no other of them?

*Solution:*

1. Sort by left end: $[1,4],[2,3],[6,8],[7,9],[11,12]$, the order of @fig-comparison-sorting-4.

2. $M_1,\dots,M_5=-\infty,4,4,8,9$. By @prp-left-end-sweep, interval $j$ meets no earlier one exactly when $l_j>M_j$: this holds for $[1,4]$, $[6,8]$ and $[11,12]$.

3. A later interval $k$ has $l_k\ge l_j$, so it meets interval $j$ exactly when $l_k\le r_j$. The smallest later left end is $l_{j+1}$, so it is enough to check $l_{j+1}\le r_j$. So $[1,4]$ ($2\le4$) and $[6,8]$ ($7\le8$) meet a later interval, and $[11,12]$ is last.

4. Only $[11,12]$ meets no other interval. The whole computation is one sort and one pass, $O(n\log n)$.

:::
