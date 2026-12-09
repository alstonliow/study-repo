::: {.problem #prob-clrs3e-3-q3 origin="external" source="clrs3e-3-q3"}
**Ordering by asymptotic growth rates**

**a.** Rank the following functions by order of growth; that is, find an arrangement $g_1,g_2,\dots,g_{30}$ of the functions satisfying $g_1=\Omega(g_2)$, $g_2=\Omega(g_3)$, \dots, $g_{29}=\Omega(g_{30})$. Partition your list into equivalence classes such that functions $f(n)$ and $g(n)$ are in the same class if and only if $f(n)=\Theta(g(n))$.

$$\begin{array}{llllll}
\lg(\lg^*n) & 2^{\lg^*n} & (\sqrt2)^{\lg n} & n^2 & n! & (\lg n)!\\
(\tfrac32)^n & n^3 & \lg^2n & \lg(n!) & 2^{2^n} & n^{1/\lg n}\\
\ln\ln n & \lg^*n & n\cdot2^n & n^{\lg\lg n} & \ln n & 1\\
2^{\lg n} & (\lg n)^{\lg n} & e^n & 4^{\lg n} & (n+1)! & \sqrt{\lg n}\\
\lg^*(\lg n) & 2^{\sqrt{2\lg n}} & n & 2^n & n\lg n & 2^{2^{n+1}}
\end{array}$$

**b.** Give an example of a single nonnegative function $f(n)$ such that for all functions $g_i(n)$ in part (a), $f(n)$ is neither $O(g_i(n))$ nor $\Omega(g_i(n))$.
:::

::: {.problem #prob-clrs3e-3-q6 origin="external" source="clrs3e-3-q6"}
**Iterated functions**

We can apply the iteration operator $^*$ used in the $\lg^*$ function to any monotonically increasing function $f(n)$ over the reals. For a given constant $c\in\mathbb R$, we define the iterated function $f_c^*$ by
$$f_c^*(n)=\min\{i\ge0:f^{(i)}(n)\le c\}\,,$$
which need not be well defined in all cases. In other words, the quantity $f_c^*(n)$ is the number of iterated applications of the function $f$ required to reduce its argument down to $c$ or less.

For each of the following functions $f(n)$ and constants $c$, give as tight a bound as possible on $f_c^*(n)$.

|    | $f(n)$ | $c$ | $f_c^*(n)$ |
|----|----------|-----|-----|
| a. | $n-1$ | $0$ |   |
| b. | $\lg n$ | $1$ |   |
| c. | $n/2$ | $1$ |   |
| d. | $n/2$ | $2$ |   |
| e. | $\sqrt n$ | $2$ |   |
| f. | $\sqrt n$ | $1$ |   |
| g. | $n^{1/3}$ | $2$ |   |
| h. | $n/\lg n$ | $2$ |   |
:::
