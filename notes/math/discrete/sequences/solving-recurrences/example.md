<!-- Added 2026-12-09: examples after CLRS 3e (Sections 4.4 and 4.5, a recursion tree with shrinking levels and three master theorem cases) in our own words. -->

::: {#exm-recursion-tree-shrinking .example name="A recursion tree with shrinking levels" level="medium"}

*Problem:* Solve $T(n)=3T(n/4)+n^2$ with $T(1)=1$ by adding up the levels of the recursion tree, for $n=4^L$.

*Solution:*

1. Level $i$ of the tree has $3^i$ nodes, each a problem of size $n/4^i$ that costs $(n/4^i)^2$ outside its recursive calls. So level $i$ costs
   $$3^i\Bigl(\frac n{4^i}\Bigr)^2=\Bigl(\frac3{16}\Bigr)^in^2.$$

2. The costs fall by the factor $\frac3{16}$ from one level to the next, so the root dominates. The last level, $i=L$, has $3^L=n^{\log_43}$ leaves of cost $1$ each.

3. *Sum.* The levels $0,\dots,L-1$ cost
   $$n^2\sum_{i=0}^{L-1}\Bigl(\frac3{16}\Bigr)^i<n^2\sum_{i=0}^{\infty}\Bigl(\frac3{16}\Bigr)^i=\frac{n^2}{1-\frac3{16}}=\frac{16}{13}n^2,$$
   and the leaves add $n^{\log_43}\approx n^{0.79}=O(n^2)$. So $T(n)=\Theta(n^2)$: the lower bound $T(n)\ge n^2$ holds because the root alone costs $n^2$.

4. *Numbers for $n=64$* ($L=3$): the levels cost $4096$, $3\cdot16^2=768$, $9\cdot4^2=144$, and the leaves $27\cdot1=27$. The total is $4096+768+144+27=5035$, just below $\frac{16}{13}\cdot4096\approx5041.2$.

5. To turn this into a proof, the guess $T(n)\le dn^2$ is then checked by substitution: $3d(n/4)^2+n^2=\bigl(\frac{3d}{16}+1\bigr)n^2\le dn^2$ as soon as $d\ge\frac{16}{13}$.

:::

::: {#exm-master-theorem-three-cases .example name="Three recurrences by the master theorem" level="easy"}

*Problem:* Solve (a) $T(n)=9T(n/3)+n$, (b) $T(n)=T(2n/3)+1$, (c) $T(n)=3T(n/4)+n\log n$ with @thm-master-theorem.

*Solution:*

1. *(a)* Here $a=9$, $b=3$, so $p=\log_39=2$ and $f(n)=n=O(n^{2-\varepsilon})$ with $\varepsilon=1$. This is case 1, so $T(n)=\Theta(n^2)$.

2. *(b)* Here $a=1$ and $b=\frac32$, so $p=\log_{3/2}1=0$ and $n^p=1$. The function $f(n)=1=\Theta(n^0\log^0n)$ is case 2 with $k=0$, so $T(n)=\Theta(\log n)$.

3. *(c)* Here $a=3$, $b=4$, so $p=\log_43\approx0.793$. Take $\varepsilon=0.2$: then $n^{p+\varepsilon}\approx n^{0.993}\le n\le n\log n$ for $n\ge2$, so $f(n)=\Omega(n^{p+\varepsilon})$. For the regularity condition, $af(n/b)=3\cdot\frac n4\log\frac n4=\frac34n(\log n-2)\le\frac34n\log n=\frac34f(n)$ with $c=\frac34<1$. This is case 3, so $T(n)=\Theta(n\log n)$.

4. In (a) and (c) the answer is the larger of the two competing quantities, the leaves $n^p$ and the root $f(n)$; (b) is the borderline $n^p\approx f(n)$, where a factor $\log n$ appears from the number of levels.

:::
