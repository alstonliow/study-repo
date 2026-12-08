::: {.problem #prob-mit18650f16-11-q1 origin="external" source="mit18650f16-11-q1"}
Exponential families

For each of the following families of distributions, tell whether it is an exponential family:

- $\operatorname{Ber}(p)$, $p\in(0,1)$;
- $N(\mu,1)$, $\mu\in\mathbb{R}$;
- $N(\mu,\sigma^2)$, $\mu\in\mathbb{R}$, $\sigma^2>0$;
- $\operatorname{Exp}(\lambda)$, $\lambda>0$;
- $\mathcal U([0,\vartheta])$, $\vartheta>0$;
- $\Gamma(\alpha,\beta)$, $\alpha>0$, $\beta>0$;
- $\operatorname{Poiss}(\lambda)$, $\lambda>0$.

Recall that the Gamma distribution with parameters $\alpha,\beta>0$ has density
$$f(x)=\frac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\beta x},\quad x>0,$$
where $\Gamma$ is the Gamma function.
:::

::: {.problem #prob-mit18650f16-11-q2 origin="external" source="mit18650f16-11-q2"}
One parameter canonical Exponential families

Let $\Theta\subseteq\mathbb{R}$ and consider the family of densities $f_\theta$, $\theta\in\Theta$ defined on a subset $\mathcal X$ of $\mathbb{R}$ (called sample space) by
$$f_\theta(x)=a(x)\exp(-\theta x+b(\theta)),\quad x\in\mathcal X,$$
where $a$ is a positive function defined on $\mathcal X$ and $b$ is a function defined on the space $\Theta$ (called parameter space).

Let $\ell(\theta)=\ln f_\theta(X)$, $\theta\in\Theta$, be the log-likelihood function, where $X$ is a random variable on $\mathcal X$.

1. In the rest of the problem, if $\theta\in\Theta$ and $g$ is a function defined on $\mathbb{R}$, denote by $E_\theta[g(X)]$ (resp. $\operatorname{Var}_\theta[g(X)]$) the expectation (resp. variance) of $g(X)$ under the assumption that $X$ has density $f_\theta$.

   a) Why is it true that
   $$\int_{\mathbb{R}}f_\theta(x)\,dx=1,\quad\forall\theta\in\Theta\ ?$$

   b) Assuming that you can switch expectations and derivatives with respect to $\theta$, prove the following identities:

      1. $E_\theta[\ell'(\theta)]=0$;
      2. $\operatorname{Var}_\theta[\ell'(\theta)]=-E_\theta[\ell''(\theta)]$.

   c) What is the name of the last quantity in the previous question ?

2. Compute $\ell'(\theta)$ and $\ell''(\theta)$ in terms of the functions $a$ and $b$.

3. Using the previous functions, compute $E_\theta[X]$ and $\operatorname{Var}_\theta[X]$, for all $\theta\in\Theta$.

4. Example: Assume that $\Theta=(0,\infty)$ and for $\theta>0$, $f_\theta$ is the density of the Gamma distribution with parameters $\alpha$ and $\theta$, where $\alpha$ is a fixed number.

   a) What is the sample space $\mathcal X$ ?

   b) What are the functions $a$ and $b$ ?

   c) Using the previous questions, compute the expectation and the variance of the Gamma distribution with parameters $\alpha,\beta>0$.
:::

::: {.problem #prob-camii-sms-3-q4 origin="external" source="camii-sms-3-q4"}
Show the following families of distributions are (possibly multi-parameter) exponential families; all parameters are unknown unless noted otherwise. Then find the corresponding natural parameters, sufficient statistics, and cumulant functions.

(a) The normal distribution, $N(\mu,\sigma^2)$:
$$f(y;\mu,\sigma^2)=\frac1{\sqrt{2\pi\sigma^2}}e^{-\frac{(y-\mu)^2}{2\sigma^2}},\quad y\in\mathbb R.$$

(b) The negative binomial distribution (number of failures until $k$ successes are reached in Bernoulli trials), $\mathrm{NegBin}(k,p)$ with fixed $k$:
$$f(y;p)=\binom{y+k-1}{y}p^k(1-p)^y,\quad y=0,1,2,\dots$$
:::

::: {.problem #prob-camii-sms-3-q5 origin="external" source="camii-sms-3-q5"}
Let $Y$ be a real-valued random variable whose moment generating function is finite on an open interval containing zero. Show that the first three cumulants are $\kappa_1=\mathbb E(Y)$, $\kappa_2=\operatorname{Var}(Y)$, $\kappa_3=\mathbb E(Y-\kappa_1)^3$, respectively. Use these to find the mean and variance of the negative binomial distribution $\mathrm{NegBin}(k,p)$ (in terms of $k$ and $p$).
:::

::: {.problem #prob-mit18s096finps-2-q7 origin="external" source="mit18s096finps-2-q7"}
A family of pdfs or pmfs is called an exponential family with parameter $\theta$ ($\theta$ is a vector) if it can be expressed as
$$f(x\mid\theta)=h(x)c(\theta)\exp\left(\sum_{i=1}^kw_i(\theta)t_i(x)\right),$$
where $c(\theta)\ge0$ and $w_1(\theta),\cdots,w_k(\theta)$ are real-valued functions of $\theta$, and $h(x)\ge0$ and $t_1(x),\cdots,t_k(x)$ are real-valued functions that do not depend on $\theta$.

Prove that log-normal distribtuion, Poisson distribution, and exponential distribution are exponential families.
:::

::: {.problem #prob-cmu36705hw-5-q5 origin="external" source="cmu36705hw-5-q5"}
For the following distributions, check that they are in an exponential family by appropriately re-writing their density. List the sufficient statistics and canonical parameters.

(a) The Gamma distribution with shape parameter $k$ and scale $\theta$.

(b) The central $\chi^2$ distribution with $k$ degrees of freedom.

(c) The multinomial distribution (treat the number of trials $n$ as fixed).

In each case, also compute the log-partition function $A$ and differentiate it to obtain the expected value of the sufficient statistics.
:::
