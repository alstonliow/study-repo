<!-- Added 2026-12-09: examples after CLRS 3e (Section 4.6, the three cases of the recursion tree) in our own words. -->

::: {#exm-dc-three-driving-functions .example name="One recursion, three driving functions" level="medium"}

*Problem:* Let $T(n)=4T(n/2)+f(n)$ with $T(1)=1$ and $n=2^L$. Find $T(n)$ up to $\Theta$ for $f(n)=n$, $f(n)=n^2$ and $f(n)=n^3$, by adding the work of the recursion tree level by level, and compare with @thm-master-theorem.

*Solution:*

1. Here $a=4$ and $b=2$, so $p=\log_24=2$. Level $i$ of the tree ($0\le i<L$) has $4^i$ calls, each on a problem of size $n/2^i$. The bottom level has $4^L=n^2$ calls of size $1$, which cost $\Theta(n^2)$ in all.

2. *Case $f(n)=n$.* Level $i$ costs $4^i\cdot\frac n{2^i}=2^in$. The levels above the bottom add up to
   $$\sum_{i=0}^{L-1}2^in=n(2^L-1)=n(n-1)=\Theta(n^2),$$
   a geometric sum dominated by its last term. With the bottom level, $T(n)=\Theta(n^2)$. Since $n=O(n^{2-\varepsilon})$ with $\varepsilon=1$, this is case 1 of the master theorem: the leaves dominate.

3. *Case $f(n)=n^2$.* Level $i$ costs $4^i\bigl(\frac n{2^i}\bigr)^2=n^2$, the same on every level. There are $L=\log_2n$ levels above the bottom, so
   $$T(n)=n^2\log_2n+\Theta(n^2)=\Theta(n^2\log n).$$
   This is case 2 with $k=0$: every level costs the same.

4. *Case $f(n)=n^3$.* Level $i$ costs $4^i\bigl(\frac n{2^i}\bigr)^3=\frac{n^3}{2^i}$, a geometric sum with ratio $\frac12$:
   $$n^3\le\sum_{i=0}^{L-1}\frac{n^3}{2^i}<2n^3,$$
   and the bottom level $\Theta(n^2)$ is smaller. So $T(n)=\Theta(n^3)=\Theta(f(n))$. This is case 3: $n^3=\Omega(n^{2+\varepsilon})$ with $\varepsilon=1$, and the regularity condition holds, since $4f(n/2)=\frac{n^3}2=\frac12f(n)$ with $c=\frac12<1$.

5. In all three cases the answer is read off from one comparison: whether the level costs shrink, stay equal or grow as $i$ increases, which decides whether the bottom, all levels or the top dominate.

:::
