::: {.problem #prob-mit18225ps-g-q1 origin="external" source="mit18225ps-g-q1"}
*Fourier uniformity does not control $4$-AP counts.* Let
$$A=\{x\in\mathbb F_5^n:x\cdot x=0\}.$$
Prove that

(a) $|A|=(5^{-1}+o(1))5^n$ and $|\widehat{1_A}(r)|=o(1)$ for all $r\ne0$;

(b) $|\{(x,y)\in\mathbb F_5^n\times\mathbb F_5^n:x,x+y,x+2y,x+3y\in A\}|\ne(5^{-4}+o(1))5^{2n}$.

*Hint:* Gauss sum.
:::

::: {.problem #prob-mit18225ps-g-q3 origin="external" source="mit18225ps-g-q3"}
*Linearity testing.* Show that for every prime $p$ there is some $C_p>0$ such that if $f:\mathbb F_p^n\to\mathbb F_p$ satisfies
$$\mathbb P_{x,y\in\mathbb F_p^n}\bigl(f(x)+f(y)=f(x+y)\bigr)=1-\epsilon$$
then there exists some $a\in\mathbb F_p^n$ such that
$$\mathbb P_{x\in\mathbb F_p^n}\bigl(f(x)=a\cdot x\bigr)\ge1-C_p\epsilon.$$
In the above $\mathbb P$ expressions $x$ and $y$ are chosen i.i.d. uniform from $\mathbb F_p^n$.
:::

::: {.problem #prob-mit18225ps-g-q5 origin="external" source="mit18225ps-g-q5"}
*Gowers $U^3$ uniformity norm.* Let $f:\mathbb F_p^n\to\mathbb C$. Define
$$\|f\|_{U^3}:=\Bigl(\mathbb E_{x,y_1,y_2,y_3}f(x)f(x+y_1)f(x+y_2)f(x+y_3)\cdot f(x+y_1+y_2)f(x+y_1+y_3)f(x+y_2+y_3)f(x+y_1+y_2+y_3)\Bigr)^{1/8}.$$
Alternatively, for each $y\in\mathbb F_p^n$, define the multiplicative finite difference $\Delta_yf:\mathbb F_p^n\to\mathbb C$ by $\Delta_yf(x):=f(x)f(x+y)$. We can rewrite the above expression in terms of the $U^2$ uniformity norm, $\|f\|_{U^2}:=\bigl(\mathbb E_{x,y,y'}f(x)f(x+y)f(x+y')f(x+y+y')\bigr)^{1/4}$, as
$$\|f\|_{U^3}^8=\mathbb E_{y\in\mathbb F_p^n}\|\Delta_yf\|_{U^2}^4.$$
You should convince yourself that the above two definitions for $\|f\|_{U^3}$ coincide and give well-defined nonnegative real numbers.

(a) (Monotonicity) Also, show that $\|f\|_{U^2}\le\|f\|_{U^3}$.

(b) (Separation of norms) Let $p$ be odd and $f:\mathbb F_p^n\to\mathbb C$ be defined by $f(x)=e^{2\pi i\,x\cdot x/p}$. Prove that $\|f\|_{U^3}=1$ and $\|f\|_{U^2}=p^{-n/4}$.

(c) (Triangle inequality) Prove that $\|f+g\|_{U^3}\le\|f\|_{U^3}+\|g\|_{U^3}$. Conclude that $\|\cdot\|_{U^3}$ is a norm.

(d) ($U^3$ norm controls $4$-APs) Let $p\ge5$ be a prime, and $f_1,f_2,f_3,f_4:\mathbb F_p^n\to\mathbb C$ all taking values in the unit disk. We write
$$\Lambda(f_1,f_2,f_3,f_4):=\mathbb E_{x,y\in\mathbb F_p^n}f_1(x)f_2(x+y)f_3(x+2y)f_4(x+3y).$$
Prove that
$$|\Lambda(f_1,f_2,f_3,f_4)|\le\min_s\|f_s\|_{U^3}.$$
Furthermore, deduce that if $f,g:\mathbb F_p^n\to[0,1]$, then
$$|\Lambda(f,f,f,f)-\Lambda(g,g,g,g)|\le4\|f-g\|_{U^3}.$$
*Hint:* Re-parameterize and repeatedly apply Cauchy–Schwarz.
:::
