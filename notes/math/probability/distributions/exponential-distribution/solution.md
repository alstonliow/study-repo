<!-- Solutions marked status="draft" were written by Claude in our own words, checked
     against the official answers; not copied. Owner to review, then remove status. -->

::: {.solution for="prob-cs70hw-14-q3" status="draft"}
The life span is $T\sim\mathrm{Exp}(\lambda)$ with $\frac1\lambda=50$ (@thm-exponential-mean-variance), so $\Pr(T>t)=e^{-t/50}$ (@prp-exponential-tail).

(a) $\Pr(T\le30)=1-e^{-0.6}\approx0.451$.

(b) A new bulb: $\Pr(T>30)=e^{-0.6}\approx0.549$.

(c) By memorylessness (@prp-exponential-memoryless), $\Pr(T>60\mid T>30)=\Pr(T>30)=e^{-0.6}\approx0.549$.
:::

::: {.solution for="prob-mit1805s22-4-q1" status="draft"}
(a) For $x\ge0$, $P(X\ge x)=\int_x^\infty\lambda e^{-\lambda u}\,du=e^{-\lambda x}$.

(b) Integrating by parts, $E[X]=\int_0^\infty x\lambda e^{-\lambda x}\,dx=\frac1\lambda$ and $E[X^2]=\int_0^\infty x^2\lambda e^{-\lambda x}\,dx=\frac2{\lambda^2}$, so $\mathrm{Var}(X)=\frac1{\lambda^2}$ and the standard deviation is $\frac1\lambda$.

(c) $T\ge t$ exactly when both $X_i\ge t$, so for $t\ge0$, $P(T\ge t)=e^{-\lambda t}e^{-\lambda t}=e^{-2\lambda t}$. Hence $F_T(t)=1-e^{-2\lambda t}$ and $f_T(t)=2\lambda e^{-2\lambda t}$ for $t\ge0$: $T\sim\exp(2\lambda)$.

(d) The lifetimes are $\exp(2)$, $\exp(3)$, $\exp(5)$. As in (c), the first failure time $T$ has $P(T\ge t)=e^{-(2+3+5)t}$, so $T\sim\exp(10)$ and $E[T]=\frac1{10}$ year (about $36.5$ days).
:::

::: {.solution for="prob-mit18s096finps-2-q1" status="draft"}
(a) For $t<\lambda$, $M(t)=\int_0^\infty e^{tx}\lambda e^{-\lambda x}\,dx=\dfrac{\lambda}{\lambda-t}$; for $t\ge\lambda$ the integral diverges.

(b) $M'(t)=\lambda(\lambda-t)^{-2}$ and $M''(t)=2\lambda(\lambda-t)^{-3}$, so $EX=M'(0)=1/\lambda$, $EX^2=M''(0)=2/\lambda^2$ and $\operatorname{Var}X=2/\lambda^2-1/\lambda^2=1/\lambda^2$.

(c) $\mathbb P(X>t)=\int_t^\infty\lambda e^{-\lambda x}dx=e^{-\lambda t}$.

(d) $\{X>s+t\}\subset\{X>s\}$, so $\mathbb P(X>s+t\mid X>s)=e^{-\lambda(s+t)}/e^{-\lambda s}=e^{-\lambda t}=\mathbb P(X>t)$ by (c).

(e) By independence and (c), $\mathbb P(\min_iX_i>t)=\prod_i\mathbb P(X_i>t)=e^{-n\lambda t}$ for $t>0$, which is the tail of an exponential distribution with parameter $n\lambda$.

(f) You start service when the first of the three customers leaves. At that moment, by the memoryless property (d), the remaining service times of the two other customers are again exponential with the same parameter, independent of each other and of yours. So the three of you are in a symmetric situation and each is equally likely to be the last to leave: the probability is $1/3$.
:::
