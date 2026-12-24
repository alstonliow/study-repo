<!-- Added 2026-12-24: our own run of the algorithm of note.md on the data of exm-least-squares-line; numbers computed with a script (double precision), shown to 4 significant digits. -->

::: {#exm-householder-qr-least-squares .example name="A line fit by Householder reflections"}

*Problem:* fit $b=C+Dt$ to $(t,b)=(0,1),(1,3),(2,4),(3,4)$, the data of @exm-least-squares-line, by Householder reflections: $m=4$, $n=2$.

*Solution:*

1. $k=1$: $\mathbf x=(1,1,1,1)$, $\lVert\mathbf x\rVert=2$, and before normalising $\mathbf v=(3,1,1,1)$ with $\mathbf v^{\mathsf T}\mathbf v=12$. A column $\mathbf y$ becomes $\mathbf y-2\,(\mathbf v^{\mathsf T}\mathbf y/12)\,\mathbf v$. For the second column $\mathbf v^{\mathsf T}\mathbf y=6$, so $\mathbf v$ is subtracted once; for $\mathbf b$, $\mathbf v^{\mathsf T}\mathbf b=14$, so $\frac73\mathbf v$ is subtracted.

2. $k=2$: now $\mathbf x=(0,1,2)$ (rows $2$ to $4$), $\lVert\mathbf x\rVert=\sqrt5$, $\operatorname{sign}(0)=1$, $\mathbf v=(\sqrt5,1,2)$ and $\mathbf v^{\mathsf T}\mathbf v=10$. For $\mathbf b$, $\mathbf v^{\mathsf T}\mathbf b=6.491$.

| row | $[A\ \ \mathbf b]$ | after $k=1$ | after $k=2$ |
|:---:|:---:|:---:|:---:|
| 1 | 1, 0 ∣ 1 | −2, −3 ∣ −6 | −2, −3 ∣ −6 |
| 2 | 1, 1 ∣ 3 | 0, 0 ∣ 0.6667 | 0, −2.236 ∣ −2.236 |
| 3 | 1, 2 ∣ 4 | 0, 1 ∣ 1.667 | 0, 0 ∣ 0.3685 |
| 4 | 1, 3 ∣ 4 | 0, 2 ∣ 1.667 | 0, 0 ∣ −0.9296 |

3. Back substitution on the first two rows: $D=-2.236/-2.236=1$, then $C=(-6-(-3)\cdot1)/(-2)=1.5$.

4. The rest of column $\mathbf b$ is $\mathbf d=(0.3685,-0.9296)$ with $\lVert\mathbf d\rVert=1$. This is the length of the error vector $(-\frac12,\frac12,\frac12,-\frac12)$ found from the normal equations.

5. A program may hold $\pm10^{-16}$ instead of $0$ in row $2$ of the second column after $k=1$. If it is negative, it takes $\operatorname{sign}(x_1)=-1$ at $k=2$: row $2$ comes out as $0,\ 2.236\mid 2.236$ and rows $3,4$ of $\mathbf b$ as $0.9648,\ 0.2630$. $C$, $D$ and $\lVert\mathbf d\rVert$ do not change.

:::
