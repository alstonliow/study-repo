<!-- Solutions marked status="draft" were written by Claude with the FIT1058
     sample solutions as a reference; not copied. Owner to review, then remove status. -->

::: {.solution for="prob-sequences-07"}
**Finding the formula.** As for the Fibonacci numbers, look for solutions
$l_n = x^n$ of $l_n = l_{n-1} + l_{n-2}$. This needs $x^2 = x + 1$, so
$$x = \varphi = \frac{1+\sqrt5}2\quad\text{or}\quad x = \psi = \frac{1-\sqrt5}2.$$
Try $l_n = A\varphi^n + B\psi^n$ and fit the first two terms. Since
$\varphi + \psi = 1$ and $\varphi\psi = -1$,
$$\varphi^2 + \psi^2 = (\varphi+\psi)^2 - 2\varphi\psi = 3,$$
so $A = B = 1$ works: $\varphi + \psi = 1 = l_1$ and $\varphi^2 + \psi^2 = 3 = l_2$.
The conjecture is
$$l_n = \varphi^n + \psi^n.$$

**Proof by induction.** Let $P(n)$ be the statement $l_n = \varphi^n + \psi^n$.

1. *Base cases.* $P(1)$ and $P(2)$ were checked above.

2. *Inductive step.* Let $n\ge3$ and assume $P(n-1)$ and $P(n-2)$. Then
   $$l_n = l_{n-1} + l_{n-2} = \varphi^{n-2}(\varphi + 1) + \psi^{n-2}(\psi + 1).$$

3. Since $\varphi^2 = \varphi + 1$ and $\psi^2 = \psi + 1$, this is
   $\varphi^n + \psi^n$, which is $P(n)$.

4. By (strong) induction, $P(n)$ holds for all $n\ge1$.

Since $|\psi|<1$, $l_n$ is the integer nearest to $\varphi^n$ for $n\ge2$.
:::

::: {.solution for="prob-clrs3e-4-q4" status="draft"}
Here $F_0=0$, $F_1=1$ and $F_i=F_{i-1}+F_{i-2}$ for $i\ge2$, so $F_i$ is the $f_i$ of @def-fibonacci-sequence for $i\ge1$. The series are formal: two are equal when all their coefficients are.

**a.** The coefficient of $z^i$ in $z+z\mathcal F(z)+z^2\mathcal F(z)$ is

1. $0=F_0$ for $i=0$;

2. $1+F_0=F_1$ for $i=1$;

3. $F_{i-1}+F_{i-2}=F_i$ for $i\ge2$.

**b.**

1. From (a), $\mathcal F(z)\,(1-z-z^2)=z$.

2. Since $\phi+\hat\phi=1$ and $\phi\hat\phi=-1$, we have $(1-\phi z)(1-\hat\phi z)=1-z-z^2$.

3. Bringing to a common denominator,
$$\frac1{1-\phi z}-\frac1{1-\hat\phi z}=\frac{(\phi-\hat\phi)\,z}{(1-\phi z)(1-\hat\phi z)},$$
and $\phi-\hat\phi=\sqrt5$.

**c.** Expand both fractions as geometric series, $\dfrac1{1-az}=\sum_{i\ge0}a^iz^i$:
$$\mathcal F(z)=\frac1{\sqrt5}\sum_{i\ge0}\big(\phi^i-\hat\phi^i\big)z^i.$$

**d.** By (c), comparing coefficients, $F_i=\phi^i/\sqrt5-\hat\phi^i/\sqrt5$ (@thm-binet). For $i\ge1$,
$$\Big\lvert\frac{\hat\phi^i}{\sqrt5}\Big\rvert\le\frac{\lvert\hat\phi\rvert}{\sqrt5}<\frac{0.62}{2.23}<\frac12.$$
So $F_i$ is an integer at distance less than $\frac12$ from $\phi^i/\sqrt5$: it is that number rounded to the nearest integer.
:::
