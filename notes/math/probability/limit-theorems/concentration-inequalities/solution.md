<!-- Solutions marked status="draft" were written by Claude in our own words, checked
     against the official answers; not copied. Owner to review, then remove status. -->

::: {.solution for="prob-cs70hw-12-q3" status="draft"}
(a) True: $E[X^2]=\mathrm{Var}(X)+E[X]^2=9+4=13$ (@prp-expectation-and-variance-1).

(b) False. Let $X=-1$ or $5$ with probability $\frac12$ each: $E[X]=2$, $\mathrm{Var}(X)=9$, $X\le10$, and $\Pr(X=2)=0$.

(c) False. Let $X=-7$ with probability $\frac1{10}$ and $X=3$ with probability $\frac9{10}$: $E[X]=-0.7+2.7=2$, $E[X^2]=4.9+8.1=13$, so $\mathrm{Var}(X)=9$, and $X\le10$. But $\Pr(X\ge2)=\frac9{10}\ne\frac1{10}=\Pr(X\le2)$.

(d) True. $Y=10-X\ge0$ and $E[Y]=8$. By Markov's inequality (@thm-markov-inequality), $\Pr(X\le1)=\Pr(Y\ge9)\le\frac89$.

(e) True. By Chebyshev's inequality (@thm-chebyshev-s-inequality), $\Pr(X\ge6)\le\Pr(|X-2|\ge4)\le\frac9{16}$.
:::

::: {.solution for="prob-cs70hw-12-q4" status="draft"}
(a)

1. Let $B_i$ indicate that card $i$ goes to Yiming; the $B_i$ are independent with $E[B_i]=\frac12$, $\mathrm{Var}(B_i)=\frac14$. Yiming's sum is $S=\sum_ic_iB_i$.

2. $E[S]=\frac12\sum_ic_i=0$ and, by independence, $\mathrm{Var}(S)=\sum_ic_i^2\cdot\frac14=\frac14$ (@thm-variance-of-an-independent-sum).

3. Jonathan's sum is $\sum_ic_i-S=-S$. Flipping every coin swaps the hands and has the same probability, so $S$ and $-S$ have the same distribution: $\Pr(S\ge\alpha)=\Pr(S\le-\alpha)$.

4. By Chebyshev's inequality, $\Pr(S\ge\alpha)+\Pr(S\le-\alpha)=\Pr(|S|\ge\alpha)\le\frac{1}{4\alpha^2}$, so $\Pr(\text{Yiming wins})=\Pr(S\ge\alpha)\le\frac1{8\alpha^2}$.

(b) Take $k=3$ cards $\frac1{\sqrt2},-\frac1{\sqrt2},0$ (sum $0$, squares sum $1$) and $\alpha=\frac1{\sqrt2}$. Yiming's sum is at least $\frac1{\sqrt2}$ exactly when he gets the first card and not the second: probability $\frac14=\frac1{8\alpha^2}$.
:::

::: {.solution for="prob-cs70hw-12-q5" status="draft"}
(a) $\varphi(x)=(x+c)^2$ is non-negative and increasing for $x>0$. So $\Pr(X\ge\alpha)\le\frac{E[(X+c)^2]}{(\alpha+c)^2}$, and $E[(X+c)^2]=E[X^2]+2cE[X]+c^2=\sigma^2+c^2$.

(b) Let $h(c)=\frac{\sigma^2+c^2}{(\alpha+c)^2}$. Then
$$h'(c)=\frac{2c(\alpha+c)-2(\sigma^2+c^2)}{(\alpha+c)^3}=\frac{2(c\alpha-\sigma^2)}{(\alpha+c)^3},$$
which is negative for $c<\frac{\sigma^2}\alpha$ and positive after, so the minimum is at $c=\frac{\sigma^2}\alpha$. There
$$h=\frac{\sigma^2+\sigma^4/\alpha^2}{(\alpha+\sigma^2/\alpha)^2}=\frac{\sigma^2(\alpha^2+\sigma^2)/\alpha^2}{(\alpha^2+\sigma^2)^2/\alpha^2}=\frac{\sigma^2}{\alpha^2+\sigma^2}.$$

(c) The two tails need not be equal, and one of them can carry almost the whole Chebyshev bound. Let $X=3$ with probability $\frac14$ and $X=-1$ with probability $\frac34$: $E[X]=0$, $\mathrm{Var}(X)=\frac94+\frac34=3$. With $\alpha=3$, $\Pr(X\ge3)=\frac14>\frac3{18}=\frac{\mathrm{Var}(X)}{2\alpha^2}$.

(d) Markov: $\Pr(X\ge5)\le\frac35$. Chebyshev: $\Pr(X\ge5)\le\Pr(|X-3|\ge2)\le\frac24=\frac12$. Part (b), applied to $X-3$ (mean $0$, variance $2$) with $\alpha=2$: $\Pr(X\ge5)\le\frac2{4+2}=\frac13$, the best of the three.
:::

::: {.solution for="prob-mit6041f10-9-q2" status="draft"}
Let $a=\sigma^2/c^2\in(0,1]$ and let
$$X=\begin{cases}\mu-c&\text{with probability }a/2,\\\mu&\text{with probability }1-a,\\\mu+c&\text{with probability }a/2.\end{cases}$$

1. By symmetry $E[X]=\mu$.

2. $\mathrm{Var}(X)=c^2\cdot\frac a2+c^2\cdot\frac a2=ac^2=\sigma^2$.

3. $|X-\mu|\ge c$ exactly when $X\ne\mu$, which has probability $a=\sigma^2/c^2$: equality in Chebyshev's inequality.
:::

::: {.solution for="prob-mit18065ps-20-q3" status="draft"}
1. $\overline X=\mathrm{E}[X]=\frac12$, so $X\ge2\overline X$ means $X\ge1$, which has probability $\frac12$.

2. Markov's inequality (@thm-markov-inequality) with $a=2\overline X$: $\Pr(X\ge2\overline X)\le\overline X/(2\overline X)=\frac12$. The bound equals the true probability, so Markov's inequality is exact here: all the probability above the mean sits exactly at $a$, and the rest at $0$.

3. Note: the bound is $\overline X/a$ with $a=2\overline X$, which is $\frac12$; read as $\overline X/2=\frac14$ the claim would be false.
:::

::: {.solution for="prob-eecs126-1-q1" status="draft"}
"Tight" means that equality holds for some $\lambda$.

1. *Bound (1).* Fix $\lambda>0$ and $p\in[0,1/n]$. Let $A_1,\dots,A_n$ be disjoint events with $P(A_i)=p$, and let $X_i=\lambda\mathbf 1_{A_i}$. At most one $X_i$ is non-zero, so $|S_n|=\lambda\mathbf 1_{A_1\cup\dots\cup A_n}$ and $P(|S_n|\ge\lambda)=np$. The right side is $\frac1\lambda\sum_i\lambda p=np$ as well. (Markov is tight exactly for variables taking only the values $0$ and $\lambda$.)

2. *Bound (2).* Fix $\lambda>0$ and $p\in[0,1]$. Let $X_1$ take the values $\pm\lambda$ with probability $p/2$ each and $0$ otherwise, and let $X_2=\dots=X_n=0$. Constants are independent of everything, so the family is pairwise independent with mean $0$. Then $P(|S_n|\ge\lambda)=P(X_1\ne0)=p$ and $\frac1{\lambda^2}\sum_i\mathrm{Var}(X_i)=\frac{p\lambda^2}{\lambda^2}=p$.

3. *A genuinely $n$-variable version of (2).* Take $X_1,\dots,X_n$ pairwise independent with mean $0$, and suppose $S_n$ takes only the values $0$ and $\pm\lambda$. Then $\mathrm{Var}(S_n)=\sum\mathrm{Var}(X_i)$ (pairwise independence), and $E[S_n^2]=\lambda^2P(|S_n|\ge\lambda)$, so (2) holds with equality. For example, $n=2$ with $X_1,X_2$ independent uniform on $\{\pm\tfrac\lambda2\}$ gives $S_2\in\{0,\pm\lambda\}$. Here $P(|S_2|\ge\lambda)=\frac12$ and $\frac{2(\lambda/2)^2}{\lambda^2}=\frac12$.
:::

<!-- Moved from random-variables/variance on 2026-12-12; written with the FIT1058 sample solutions as a reference, not copied. -->

::: {.solution for="prob-probability-2-06"}
1. For one die $X$: $E(X) = \frac72$ and $E(X^2) = \frac{91}6$, so
   $\mathrm{Var}(X) = \frac{91}6 - \frac{49}4 = \frac{35}{12}$.

2. The dice are independent, so the sum $S$ has
   $$\mathrm{Var}(S) = 2\cdot\tfrac{35}{12} = \tfrac{35}6\approx 5.83,$$
   with standard deviation $\sigma\approx 2.415$ and mean $7$.

3. $|S-7|\ge 2\sigma\approx 4.83$ means $|S-7|\ge5$, so $S\in\{2,12\}$:
   $$\Pr(|S-7|\ge2\sigma) = \tfrac2{36} = \tfrac1{18}\approx 0.056.$$

4. Chebyshev's Inequality only guarantees
   $\Pr(|S-7|\ge2\sigma)\le\frac1{2^2} = \frac14$. The bound holds, but it is
   far from the true value, because it applies to every distribution.
:::
