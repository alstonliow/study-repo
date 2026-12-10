<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18650f16-11-q1" status="draft"}
We write each density in the form $b(y)\exp(\eta^{\mathsf T}T(y)-a(\eta))$ of @def-exponential-family.

1. $\operatorname{Ber}(p)$: yes, $\eta=\log\frac p{1-p}$, $T(y)=y$ (@exm-exponential-family-members).

2. $N(\mu,1)$: yes, $\eta=\mu$, $T(y)=y$.

3. $N(\mu,\sigma^2)$: yes, a two-parameter family: $\frac1{\sqrt{2\pi\sigma^2}}e^{-(y-\mu)^2/(2\sigma^2)}=\exp\bigl(\frac\mu{\sigma^2}y-\frac1{2\sigma^2}y^2-\frac{\mu^2}{2\sigma^2}-\frac12\log(2\pi\sigma^2)\bigr)$, with $\eta=(\mu/\sigma^2,-1/(2\sigma^2))$ and $T(y)=(y,y^2)$.

4. $\operatorname{Exp}(\lambda)$: yes, $\lambda e^{-\lambda y}=\exp(-\lambda y+\log\lambda)$ on $y>0$: $\eta=-\lambda$, $T(y)=y$, $b(y)=\mathbf 1\{y>0\}$.

5. $\mathcal U([0,\vartheta])$: no. In an exponential family the set $\{y:p(y;\eta)>0\}=\{y:b(y)>0\}$ is the same for every parameter, but the support $[0,\vartheta]$ changes with $\vartheta$.

6. $\Gamma(\alpha,\beta)$: yes, a two-parameter family: $\frac{\beta^\alpha}{\Gamma(\alpha)}y^{\alpha-1}e^{-\beta y}=\exp\bigl((\alpha-1)\log y-\beta y-\log\Gamma(\alpha)+\alpha\log\beta\bigr)$ on $y>0$, with $\eta=(\alpha-1,-\beta)$ and $T(y)=(\log y,y)$. (For fixed $\alpha$ it is a one-parameter family in $\beta$.)

7. $\operatorname{Poiss}(\lambda)$: yes, $\eta=\log\lambda$, $T(y)=y$, $b(y)=1/y!$.
:::

::: {.solution for="prob-mit18650f16-11-q2"}
Throughout, $\partial_\theta$ denotes differentiation in $\theta$, and $\ell(\theta)=\ln f_\theta(X)$.

1. a) $f_\theta$ is a probability density on $\mathcal X$ for every $\theta\in\Theta$ (extended by $0$ outside $\mathcal X$), so it integrates to $1$:
   $$\int_{\mathbb R}f_\theta(x)\,dx=1,\quad\forall\theta\in\Theta.$$

   b) Assume, as the problem allows, that $\partial_\theta$ can be exchanged with $\int dx$ and with $E_\theta$.

      1. *Mean zero.* Differentiating the identity of part a) in $\theta$ gives
         $$\int\partial_\theta f_\theta(x)\,dx=\frac{d}{d\theta}\int f_\theta(x)\,dx=0.$$
         Since $\ell'(\theta)=\partial_\theta f_\theta(x)/f_\theta(x)$, we have $\partial_\theta f_\theta=f_\theta\,\ell'(\theta)$, hence
         $$0=\int f_\theta(x)\,\ell'(\theta)\,dx=E_\theta[\ell'(\theta)].$$

      2. *Variance equals minus the mean curvature.* Differentiate $\partial_\theta f_\theta=f_\theta\,\ell'(\theta)$ once more, with the product rule:
         $$\partial_\theta^2f_\theta=(\partial_\theta f_\theta)\,\ell'(\theta)+f_\theta\,\ell''(\theta)=f_\theta\bigl[(\ell'(\theta))^2+\ell''(\theta)\bigr].$$
         Integrating over $x$ and exchanging derivative and integral again,
         $$0=\frac{d^2}{d\theta^2}\int f_\theta\,dx=\int f_\theta\bigl[(\ell')^2+\ell''\bigr]dx=E_\theta\bigl[(\ell'(\theta))^2\bigr]+E_\theta[\ell''(\theta)],$$
         so $E_\theta[(\ell')^2]=-E_\theta[\ell'']$. By step 1,
         $$\operatorname{Var}_\theta[\ell'(\theta)]=E_\theta\bigl[(\ell')^2\bigr]-\bigl(E_\theta[\ell']\bigr)^2=E_\theta\bigl[(\ell')^2\bigr]-0=-E_\theta[\ell''(\theta)].\qquad\blacksquare$$

   c) The quantity $-E_\theta[\ell''(\theta)]=\operatorname{Var}_\theta[\ell'(\theta)]$ is the Fisher information $I(\theta)$ (@def-fisher-information); this is @prp-score-identities.

2. Taking the logarithm of $f_\theta(X)=a(X)\exp(-\theta X+b(\theta))$,
   $$\ell(\theta)=\ln a(X)-\theta X+b(\theta),$$
   and differentiating in $\theta$ (the term $\ln a(X)$ does not depend on $\theta$),
   $$\ell'(\theta)=-X+b'(\theta),\qquad \ell''(\theta)=b''(\theta).$$

3. From $E_\theta[\ell'(\theta)]=0$:
   $$0=-E_\theta[X]+b'(\theta)\quad\Longrightarrow\quad E_\theta[X]=b'(\theta).$$

   From $\operatorname{Var}_\theta[\ell'(\theta)]=-E_\theta[\ell''(\theta)]$: since $b'(\theta)$ is a constant, adding it does not change the variance, so
   $$\operatorname{Var}_\theta(X)=\operatorname{Var}_\theta\bigl(-X+b'(\theta)\bigr)=-E_\theta[b''(\theta)]=-b''(\theta).$$

   In short, for $f_\theta(x)=a(x)\exp(-\theta x+b(\theta))$: $E_\theta[X]=b'(\theta)$ and $\operatorname{Var}_\theta[X]=-b''(\theta)$.

4. Here $\Theta=(0,\infty)$ and $f_\theta$ is the Gamma density with fixed shape $\alpha$ and rate $\theta$.

   a) The density is positive exactly for $x>0$, so $\mathcal X=(0,\infty)$.

   b) Rewrite
      $$f_\theta(x)=\frac{\theta^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\theta x}=\frac{x^{\alpha-1}}{\Gamma(\alpha)}\exp\bigl(-\theta x+\alpha\ln\theta\bigr),$$
      so
      $$a(x)=\frac{x^{\alpha-1}}{\Gamma(\alpha)},\qquad b(\theta)=\alpha\ln\theta.$$

   c) By step 3, with $b'(\theta)=\alpha/\theta$ and $b''(\theta)=-\alpha/\theta^2$,
      $$E_\theta[X]=b'(\theta)=\frac{\alpha}{\theta},\qquad \operatorname{Var}_\theta(X)=-b''(\theta)=\frac{\alpha}{\theta^2}.$$
      For the Gamma distribution with parameters $\alpha,\beta>0$ (shape $\alpha$, rate $\beta$) take $\theta=\beta$: the mean is $\alpha/\beta$ and the variance is $\alpha/\beta^2$.
:::

::: {.solution for="prob-mit18s096finps-2-q7" status="draft"}
1. Log-normal, $\theta=(\mu,\sigma^2)$: for $x>0$,
$$f(x\mid\theta)=\frac{1}{x\sigma\sqrt{2\pi}}e^{-(\ln x-\mu)^2/(2\sigma^2)}=\underbrace{\tfrac{\mathbf 1\{x>0\}}{x}}_{h(x)}\ \underbrace{\tfrac{e^{-\mu^2/(2\sigma^2)}}{\sigma\sqrt{2\pi}}}_{c(\theta)}\exp\Big(\tfrac{\mu}{\sigma^2}\ln x-\tfrac1{2\sigma^2}(\ln x)^2\Big),$$
with $w_1=\mu/\sigma^2$, $t_1=\ln x$, $w_2=-1/(2\sigma^2)$, $t_2=(\ln x)^2$.

2. Poisson, $\theta=\lambda$: $f(k\mid\lambda)=\frac1{k!}\,e^{-\lambda}\exp(k\ln\lambda)$, so $h(k)=1/k!$ on $k\in\{0,1,\dots\}$, $c=e^{-\lambda}$, $w_1=\ln\lambda$, $t_1=k$.

3. Exponential, $\theta=\lambda$: $f(x\mid\lambda)=\mathbf 1\{x\ge0\}\cdot\lambda\cdot\exp(-\lambda x)$, so $h=\mathbf 1\{x\ge0\}$, $c=\lambda$, $w_1=-\lambda$, $t_1=x$.

In each case $h$ and $t_i$ do not involve the parameter, and $c\ge0$.
:::
