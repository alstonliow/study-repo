::: {.problem #prob-mit1804ps-6-q9 origin="external" source="mit1804ps-6-q9"}
[Residue theorem computations]

(a) Use the residue theorem to compute $\displaystyle\int_{|z|=3}\frac{e^{iz}}{z^2(z-2)(z+5i)}\,dz$.

(b) Evaluate $\displaystyle\int_{|z|=1}e^{1/z}\sin(1/z)\,dz$.

(c) Explain why Cauchy's integral formula can be viewed as a special case of the residue theorem.
:::

::: {.problem #prob-mit1804ps-6-q10 origin="external" source="mit1804ps-6-q10"}
[Summing 1 over n squared with cot(pi z)]

In this problem we will compute $\displaystyle\sum_{-\infty}^\infty\frac1{n^2}$ using the residue theorem. The techniques learned here are general. In particular, the use of $\cot(\pi z)$ is fairly common.

(a) Let $\phi(z)=\pi\cot(\pi z)=\pi\dfrac{\cos(\pi z)}{\sin(\pi z)}$. At all the singular points give the order of the pole and the residue.

(b) Take the contour $C_N$ which is the square with vertices at $\pm(N+1/2)\pm i(N+1/2)$. Use the Cauchy residue theorem to write an expression for
$$\int_{C_N}\frac{\pi\cot(\pi z)}{z^2}\,dz.$$
You'll need to do some work to compute the residue at $z=0$.

(c) We'll tell you that $|\cot(\pi z)|<2$ along the contour $C_N$. Use this to show that
$$\lim_{N\to\infty}\int_{C_N}\frac{\pi\cot(\pi z)}{z^2}\,dz=0.$$

(d) Use parts (b) and (c) to compute $\displaystyle\sum_{n=1}^\infty\frac1{n^2}$.
:::

::: {.problem #prob-mit1804ps-6-q13 origin="external" source="mit1804ps-6-q13"}
[The bound on cot along the square]

Show $|\cot(\pi z)|<2$ along the contour in problem 10.

Hint, show that along the vertical sides $|\cot(\pi z)|<1$, while along the horizontal sides $|\cot(\pi z)|<2$.

*Note (these notes):* This is Problem Fun 3 of the handout, an unassigned problem.
:::
