::: {.problem #prob-mit1804ps-7-q3 origin="external" source="mit1804ps-7-q3"}
[Cosine integrals]

(a) Compute $\displaystyle\int_{-\infty}^\infty\frac{\cos(2x)}{x^2+1}\,dx$.

(b) Compute $\displaystyle\int_{-\infty}^\infty\frac{\cos(2x)}{(x^2+1)^2}\,dx$. (Answer: $3\pi/(2e^2)$.)
:::

::: {.problem #prob-mit1804ps-7-q4 origin="external" source="mit1804ps-7-q4"}
[Principal values with a pole off or near the axis]

(a) Compute $\operatorname{p.v.}\displaystyle\int_{-\infty}^\infty\frac{e^{3ix}}{x-2i}\,dx$.

(b) Derive the formula
$$\operatorname{p.v.}\int_{-\infty}^\infty\frac{\cos(x)}{x-w}\,dx=\begin{cases}\pi ie^{iw}&\text{if }\operatorname{Im}(w)>0\\-\pi ie^{-iw}&\text{if }\operatorname{Im}(w)<0.\end{cases}$$

*Note (these notes):* The handout defines the principal value of an integral over the whole $x$-axis when $f$ is continuous except at two points $x_1<x_2$ by $\displaystyle\operatorname{p.v.}\!\int_{-\infty}^\infty=\lim\left[\int_{-R}^{x_1-r_1}f\,dx+\int_{x_1+r_1}^{x_2-r_2}f\,dx+\int_{x_2+r_2}^{R}f\,dx\right]$, the limit taken as $R\to\infty$, $r_1\to0$, $r_2\to0$.
:::

::: {.problem #prob-mit1804ps-7-q7 origin="external" source="mit1804ps-7-q7"}
[Fourier transform of a box]

Let $f(x)=\begin{cases}1&\text{for }-1<x<1\\0&\text{elsewhere.}\end{cases}$

(a) Compute the Fourier transform $\hat f(\omega)=\displaystyle\int_{-\infty}^\infty f(x)e^{-i\omega x}\,dx$.

(b) Show the formula for the Fourier inverse gives $f(x)$. That is, show
$$f(x)=\frac1{2\pi}\int_{-\infty}^\infty\hat f(\omega)e^{i\omega x}\,d\omega.$$
Hint: this will require an indented contour around 0.
:::

::: {.problem #prob-mit1804ps-7-q8 origin="external" source="mit1804ps-7-q8"}
[Fourier transform of a Gaussian]

(a) Let $f(x)=e^{-x^2}$. Let $\omega>0$ and $I=\displaystyle\int_0^\infty f(x)e^{i2\omega x}\,dx$. Use the rectangle with vertices at $0$, $R$, $R+i\omega$ and $i\omega$ and the known integral $\displaystyle\int_0^\infty e^{-x^2}\,dx=\sqrt\pi/2$ to show that $I=e^{-\omega^2}\sqrt\pi/2+iB$. Here $B$ is the imaginary part and we are not concerned with its value.

(b) Now use part (a) and symmetry to show that the Fourier transform $\hat f(\omega)=\displaystyle\int_{-\infty}^\infty f(x)e^{-i\omega x}\,dx=\sqrt\pi\,e^{-\omega^2/4}$.

*Note (these notes):* This is Problem Fun.1 of the handout, an unassigned problem.
:::
