<!-- Added 2026-12-09: examples after Sipser 3e (Examples 7.3, 7.4, 7.6) in our own words. -->

::: {#exm-big-o-witnesses .example name="Finding the constants in a big-O bound" level="easy"}

*Problem:* Show that $f(n)=5n^3+2n^2+22n+6$ is $O(n^3)$ and $O(n^4)$ but not $O(n^2)$.

*Solution:*

1. *The leading term.* Drop the coefficient of the highest power: the candidate bound is $n^3$. We need $c$ and $n_0$ with $f(n)\le cn^3$ for all $n\ge n_0$.

2. *Choosing $c=6$, $n_0=10$.* The claim $f(n)\le 6n^3$ is the same as $2n^2+22n+6\le n^3$. For $n\ge10$ we have $22n\le 2.2n^2$ and $6\le 0.06n^2$, so
$$
2n^2+22n+6\le (2+2.2+0.06)\,n^2\le 10\,n^2\le n\cdot n^2=n^3 .
$$

3. *A weaker bound.* For $n\ge1$ we have $n^3\le n^4$, so the same constants give $f(n)\le 6n^4$, and $f(n)=O(n^4)$.

4. *Not $O(n^2)$.* Since $f(n)\ge 5n^3$, we get $f(n)/n^2\ge 5n\to\infty$. For any $c$ the inequality $f(n)\le cn^2$ fails once $n>c/5$, whatever $n_0$ is chosen.

:::

::: {#exm-log-bases-and-orders .example name="Logarithms and iterated logarithms in bounds" level="easy"}

*Problem:* Show that $g(n)=3n\log_2 n+5n\log_2\log_2 n+2$ is $O(n\log n)$, and that $2^{O(\log n)}$ means a polynomial bound.

*Solution:*

1. *The base does not matter.* Since $\log_b n=\log_2 n/\log_2 b$, changing the base multiplies by a constant, which big-O absorbs. So we write $O(\log n)$ with no base.

2. *Dominant term.* For $n\ge4$ we have $\log_2\log_2 n\le\log_2 n$ (because $\log_2 n\le n$). Hence $5n\log_2\log_2 n\le 5n\log_2 n$, and also $2\le n\log_2 n$. Altogether $g(n)\le (3+5+1)\,n\log_2 n$, so $g(n)=O(n\log n)$.

3. *Exponents.* A term $2^{c\log_2 n}$ equals $(2^{\log_2 n})^c=n^c$. So $2^{O(\log n)}$ is a bound $n^c$ for some constant $c$, which is the same as $n^{O(1)}$.

4. *Contrast.* In $2^{n^\delta}$ with $\delta>0$ the exponent is not logarithmic; such a bound is exponential and cannot be bounded by any $n^c$.

:::

::: {#exm-small-o-chain .example name="Strict comparisons with small-o" level="medium"}

*Problem:* Check that $n\log\log n=o(n\log n)$ and $n\log n=o(n^2)$, and that $f(n)=o(f(n))$ never holds.

*Solution:*

1. *First limit.* $\dfrac{n\log\log n}{n\log n}=\dfrac{\log\log n}{\log n}$. Put $u=\log_2 n\to\infty$; then the ratio is $\log_2 u/u\to0$, because $\log_2u\le\sqrt u$ for large $u$, so the ratio is at most $1/\sqrt u$.

2. *Second limit.* $\dfrac{n\log n}{n^2}=\dfrac{\log_2 n}{n}$. Since $\log_2 n\le\sqrt n$ for large $n$, the ratio is at most $1/\sqrt n\to0$.

3. *Never $o$ of itself.* $f(n)/f(n)=1$, so the limit is $1\ne0$. In the definition, $c=\tfrac12$ would require $f(n)<\tfrac12f(n)$ for large $n$, which is false for positive $f$.

:::
