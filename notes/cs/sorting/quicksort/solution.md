<!-- Solutions marked status="draft" were written by Claude in our own words, checked
     against the official answers; not copied. Owner to review, then remove status. -->

::: {.solution for="prob-mit6046s15-4-q2" status="draft"}
(a) The pivot is uniform among the $m$ elements. If its rank is between $\frac m4$ and $\frac{3m}4$ (at least half of the ranks), both sides of the partition have at most $\frac34m$ elements, so either the pivot is $x_i$ or $x_i$'s next subarray has at most $\frac34m$ elements.

(b) Call a recursive call containing $x_i$ *good* if it has the property in (a); each call is good with probability at least $\frac12$, whatever happened before. After $c\lg n$ good calls with $c=\frac1{\lg(4/3)}\approx2.41$, the size is at most $(\frac34)^{c\lg n}n=1$, so $x_i$ is in at most $c\lg n$ good calls (or is a pivot sooner). Every call compares $x_i$ with one pivot. By the Claim with $\alpha=2$, among $3(2+c)\lg n$ calls at least $c\lg n$ are good with probability at least $1-\frac1{n^2}$ (good calls dominate independent fair coin tosses). So with that probability $x_i$ is compared at most $d\lg n$ times, $d=3(2+c)\approx13.2$.

(c) Every comparison is between some element and a pivot, so the total is $\sum_i(\text{comparisons of }x_i)$. By the union bound over the $n$ elements, all of them satisfy (b) with probability at least $1-n\cdot\frac1{n^2}=1-\frac1n$, and then the total is at most $dn\lg n$: $d'=d\approx13.2$.

(d) Use the Claim with $\alpha+1$ in (b): each $x_i$ has at most $3(\alpha+1+c)\lg n$ comparisons with probability $1-\frac1{n^{\alpha+1}}$, and the union bound gives at most $3(\alpha+1+c)\,n\lg n$ comparisons in total with probability at least $1-\frac1{n^\alpha}$.
:::

::: {.solution for="prob-clrs3e-8-q4" status="draft"}
**a.** Take the red jugs one at a time and compare each with the remaining blue jugs until one holds the same amount; set the pair aside. This uses at most $n+(n-1)+\cdots+1=n(n+1)/2$ comparisons, which is $\Theta(n^2)$.

**b.**

1. Any of the $n!$ one-to-one pairings of red with blue jugs can be the correct answer.

2. A deterministic algorithm is a decision tree in which every comparison has $3$ outcomes (less, equal, more). Different correct pairings must end in different leaves.

3. A tree of height $h$ has at most $3^h$ leaves, so $3^h\ge n!$ and
$$h\ge\log_3n!=\Omega(n\lg n).$$

**c.** *Algorithm*, on a set of red jugs and the set of blue jugs matching them:

1. Pick a red jug $r$ at random and compare it with every blue jug. This finds its partner $b$ and splits the other blue jugs into smaller and larger ones.

2. Compare $b$ with every other red jug, which splits the red jugs in the same way.

3. Pair $r$ with $b$, and recurse on the smaller jugs and on the larger jugs.

*Expected comparisons.* Let $z_1<\cdots<z_n$ be the volumes.

1. For $i<j$, the jugs of volumes $z_i$ and $z_j$ stay in the same subproblem until a pivot is taken from $z_i,\dots,z_j$. The first such pivot is equally likely to be any of these $j-i+1$ volumes.

2. A red jug of one of the two volumes is compared with a blue jug of the other only if that first pivot is $z_i$ or $z_j$, with probability $\frac2{j-i+1}$. Then both crossed pairs are compared, once each.

3. Matching pairs are compared at most once each, $n$ comparisons. Hence
$$\mathbb E[\text{comparisons}]\le n+\sum_{i<j}\frac{4}{j-i+1}\le n+4n\sum_{k=2}^{n}\frac1k\le n+4n\ln n=O(n\lg n).$$

This is the argument for randomized quicksort (@thm-randomized-quicksort).

*Worst case:* every pivot is the smallest or largest volume. A subproblem of size $m$ costs $2m-1$, in all $\sum_{m=1}^n(2m-1)=n^2$ comparisons.
:::
