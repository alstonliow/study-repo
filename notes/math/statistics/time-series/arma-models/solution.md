<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-4-q1" status="draft"}
(a) Take expectations: $\mu=\phi_0+\phi_1\mu+\phi_2\mu$, so $\mu=\phi_0/(1-\phi_1-\phi_2)$ (the denominator is non-zero: $1$ is not a root of the characteristic polynomial of a stationary AR(2)).

(b) Subtract $\mu$: $\tilde X_t=\phi_1\tilde X_{t-1}+\phi_2\tilde X_{t-2}+\eta_t$. Multiply by $\tilde X_{t-k}$ and take expectations. For $k\ge1$, $X_{t-k}$ is a function of $\eta_{t-k},\eta_{t-k-1},\dots$ (the causal representation of the stationary process), so $E[\eta_t\tilde X_{t-k}]=0$, leaving $\gamma(k)=\phi_1\gamma(k-1)+\phi_2\gamma(k-2)$ (with $\gamma(-1)=\gamma(1)$).

(c) Divide (b) by $\gamma(0)>0$.

(d) The matrix has determinant $1-\rho_1^2>0$ (as $|\rho_1|<1$), so
$$\phi_1=\frac{\rho_1(1-\rho_2)}{1-\rho_1^2},\qquad\phi_2=\frac{\rho_2-\rho_1^2}{1-\rho_1^2}.$$

(e) The first equation gives $\rho_1=\dfrac{\phi_1}{1-\phi_2}$, and then $\rho_2=\phi_1\rho_1+\phi_2=\dfrac{\phi_1^2}{1-\phi_2}+\phi_2$.

(f) For $k\ge0$, $\rho_k=C_1G_1^k+C_2G_2^k$ with $G_{1,2}$ the inverse characteristic roots and $C_{1,2}$ as in problem 4(b):
$$\rho_k=\frac{G_1(1-G_2^2)G_1^k-G_2(1-G_1^2)G_2^k}{(G_1-G_2)(1+G_1G_2)}\quad(G_1\ne G_2),$$
and $\rho_k=\big(1+k\frac{1-G^2}{1+G^2}\big)G^k$ when $G_1=G_2=G$ (from $\rho_k=(C_1+C_2k)G^k$ with $\rho_0=1$, $\rho_1=2G/(1+G^2)$).
:::

::: {.solution for="prob-mit18s096finps-4-q2" status="draft"}
Assume the process is stationary and causal, so $X_s$ depends only on $\eta_s,\eta_{s-1},\dots$; for (d) assume also that $\eta_t$ is independent of the past (i.i.d. innovations), so that $E[\eta_{t^*+h}\mid X_0,\dots,X_{t^*}]=0$ for $h\ge1$.

(a) Take expectations in the AR equation: $\mu(1-\sum_i\phi_i)=\phi_0$.

(b) Extend $\gamma$ to negative arguments by $\gamma(-t)=\gamma(t)$, which is $Cov(X_{-t},X_0)$ by stationarity. For $t\ge1$, multiply $X_t-\mu=\sum_i\phi_i(X_{t-i}-\mu)+\eta_t$ by $X_0-\mu$ and take expectations; $\eta_t$ is uncorrelated with $X_0$, so $\gamma(t)-\sum_i\phi_i\gamma(t-i)=0$, i.e. $\phi(L)\gamma(t)=0$. (At $t=0$ the same computation gives $\sigma^2$ instead of $0$, so "for all $t$" means $t\ge1$.)

(c) Divide (b) by $\gamma(0)$.

(d) Condition the equation $X_{t^*+h}=\phi_0+\sum_i\phi_iX_{t^*+h-i}+\eta_{t^*+h}$ on the observations. For $h-i\le0$ the value $X_{t^*+h-i}$ is observed and equals $\hat x_{t^*}(h-i)$; for $h-i>0$ its conditional expectation is $\hat x_{t^*}(h-i)$ by definition; and the innovation has conditional mean $0$. Linearity of conditional expectation gives the recursion for every $h\ge1$.

(e) With $\phi_0=0$, (d) says $g_{t^*}(t)-\sum_i\phi_ig_{t^*}(t-i)=0$ for $t\ge1$, where $g_{t^*}(s)=x_{t^*+s}$ for $s\le0$; that is $\phi(L)g_{t^*}(t)=0$.
:::

::: {.solution for="prob-mit18s096finps-4-q3" status="draft"}
The characteristic polynomial is $\phi(z)=1-\sum_{i=1}^p\phi_iz^i$ (the exponent in the displayed formula should be $i$).

(a) $L^ig(t)=g(t-i)=Ce^{\lambda t}(e^{-\lambda})^i$, so
$$\phi(L)g(t)=Ce^{\lambda t}\Big(1-\sum_i\phi_i(e^{-\lambda})^i\Big)=Ce^{\lambda t}\phi(e^{-\lambda}),$$
which is $0$ for all $t$ when $\phi(e^{-\lambda})=0$.

(b) The same computation with $G^{t-i}=G^t(G^{-1})^i$ ($G\ne0$, possibly negative or complex) gives $\phi(L)\,CG^t=CG^t\phi(G^{-1})=0$.

(c) $\phi(L)$ is linear, so it maps a linear combination of solutions to the same combination of zeros. (When the roots are distinct these $p$ solutions are linearly independent and give all solutions, since a solution is fixed by $p$ consecutive values.)

(d) If $|z_i|>1$ then $|G_i|=1/|z_i|<1$, so $|CG_i^t|=|C||G_i|^t\le|C|$ for $t\ge0$, and it tends to $0$. A finite sum of such terms is bounded as well.
:::

::: {.solution for="prob-mit18s096finps-4-q4" status="draft"}
Assume the process is stationary ($|G_1|,|G_2|<1$) and $\phi_2\ne0$.

(a) $1-\phi_1z-\phi_2z^2=0$ gives
$$z_{1,2}=\frac{-\phi_1\pm\sqrt{\phi_1^2+4\phi_2}}{2\phi_2}.$$
The roots are distinct and real if $\phi_1^2+4\phi_2>0$, coincident if $\phi_1^2+4\phi_2=0$, and complex conjugates if $\phi_1^2+4\phi_2<0$ (which needs $\phi_2<0$). The inverses $G=1/z$ solve $G^2-\phi_1G-\phi_2=0$, so $G_1+G_2=\phi_1$ and $G_1G_2=-\phi_2$.

(b) 1. By 1(c), $\rho_k$ satisfies $\phi(L)\rho_k=0$ for $k\ge2$, a second-order recursion; its values for $k\ge0$ are fixed by $\rho_0,\rho_1$. By problem 3, $C_1G_1^k+C_2G_2^k$ satisfies the same recursion, and $C_1,C_2$ can be chosen to match $\rho_0$, $\rho_1$; so the two agree for all $k\ge0$.

2. The conditions are $C_1+C_2=\rho_0=1$ and $C_1G_1+C_2G_2=\rho_1=\frac{\phi_1}{1-\phi_2}=\frac{G_1+G_2}{1+G_1G_2}$. Subtracting $G_2$ times the first from the second,
$$C_1(G_1-G_2)=\frac{G_1+G_2}{1+G_1G_2}-G_2=\frac{G_1(1-G_2^2)}{1+G_1G_2},$$
and symmetrically $C_2=-\frac{G_2(1-G_1^2)}{(G_1-G_2)(1+G_1G_2)}$. This gives
$$\rho_k=\frac{G_1(1-G_2^2)G_1^k-G_2(1-G_1^2)G_2^k}{(G_1-G_2)(1+G_1G_2)}.$$
(The first factor in the displayed formula should read $1-G_2^2$; with $(1-G_2)^2$ the formula gives $\rho_0\ne1$.)

(c) With real $|G_i|<1$, $|\rho_k|\le|C_1||G_1|^k+|C_2||G_2|^k\le(|C_1|+|C_2|)\,g^k$ where $g=\max|G_i|<1$; and $\gamma(k)=\gamma(0)\rho_k$.

(d) 1. If $\phi_1>0$ the ACF is positive for all $k$. Let $G_1$ be the root of larger absolute value; as $G_1+G_2=\phi_1>0$, $G_1>0$ and $|G_2|<G_1$. The denominator is positive ($G_1>G_2$, $G_1G_2>-1$), and in the numerator $G_1^{k+1}(1-G_2^2)>|G_2|^{k+1}(1-G_1^2)$ because $G_1>|G_2|$ and $1-G_2^2>1-G_1^2$. So $\rho_k>0$.

2. If $\phi_1<0$, the process $Y_t=(-1)^tX_t$ is an AR(2) with coefficients $(-\phi_1,\phi_2)$ and the same white noise variance, and its ACF is $(-1)^k\rho_k$. By step 1 that is positive, so $\rho_k$ alternates in sign, $\operatorname{sgn}\rho_k=(-1)^k$.

3. If $\phi_1=0$, $\rho_k=0$ for odd $k$ and $\rho_k=\phi_2^{k/2}$ for even $k$.

(e) Let $s=\operatorname{sgn}\phi_1$ and $\theta=2\pi f_0\in(0,\pi/2)$. Since $G_1G_2=|G_1|^2=-\phi_2$ and $G_1+G_2=2\operatorname{Re}G_1=\phi_1$, we can write $G_{1,2}=s\,d\,e^{\pm i\theta}$ with $d=\sqrt{-\phi_2}$ and $\cos\theta=|\phi_1|/(2d)$. Substituting in (b), with $G_1-G_2=2isd\sin\theta$ and $1+G_1G_2=1+d^2$:
$$\rho_k=s^kd^k\,\frac{\sin((k+1)\theta)-d^2\sin((k-1)\theta)}{(1+d^2)\sin\theta}=s^kd^k\,\frac{(1-d^2)\cos\theta\sin k\theta+(1+d^2)\sin\theta\cos k\theta}{(1+d^2)\sin\theta}.$$
With $\cot F=\frac{(1-d^2)\cos\theta}{(1+d^2)\sin\theta}$, i.e. $\tan F=\frac{1+d^2}{1-d^2}\tan\theta$, the fraction is $\cot F\sin k\theta+\cos k\theta=\sin(k\theta+F)/\sin F$. The ACF is a damped sinusoid.
:::

::: {.solution for="prob-mit18s096finps-4-q5" status="draft"}
Consider the stationary version (ignore the start-up value $\eta_0=0$, which only affects $t=1$).

(a) $\gamma(0)=\sigma^2(1+\theta_1^2)$, $\gamma(1)=E[(\eta_t+\theta_1\eta_{t-1})(\eta_{t-1}+\theta_1\eta_{t-2})]=\theta_1\sigma^2$, and $\gamma(k)=0$ for $k\ge2$ (no common noise terms). So
$$\rho_1=\frac{\theta_1}{1+\theta_1^2},\qquad\rho_k=0\ (k\ge2).$$

(b) $\theta_1=0.5$: $\rho_1=0.5/1.25=0.4$; $\theta_1=2$: $\rho_1=2/5=0.4$. The two models have the same ACF.

(c) $\rho_1\theta_1^2-\theta_1+\rho_1=0$, so for $0<|\rho_1|<\frac12$
$$\theta_1=\frac{1\pm\sqrt{1-4\rho_1^2}}{2\rho_1},$$
two solutions whose product is $1$ ($\theta_1$ and $1/\theta_1$). It is not unique, except for $\rho_1=\pm\frac12$ ($\theta_1=\pm1$) and $\rho_1=0$ ($\theta_1=0$). No MA(1) has $|\rho_1|>\frac12$.

(d) The inversion is $(1+\theta_1L)^{-1}X_t=\eta_t$ (the sign in the displayed formula should be $+$); the series $\sum_j(-\theta_1L)^j$ converges iff $|\theta_1|<1$.

- $\theta_1=0.5$: invertible, $\eta_t=\sum_{j\ge0}(-0.5)^jX_{t-j}$, i.e. $X_t=0.5X_{t-1}-0.25X_{t-2}+0.125X_{t-3}-\cdots+\eta_t$.
- $\theta_1=2$: not invertible; the coefficients $(-2)^j$ blow up. The same ACF is produced by the invertible model with $\theta_1=0.5$ and noise variance $4\sigma^2$, which is the one usually chosen.
:::

::: {.solution for="prob-mit18s096finps-4-q6" status="draft"}
Let $|\phi_1|<1$ and $\tilde X_t=X_t-\mu$, so $\tilde X_t=\phi_1\tilde X_{t-1}+\eta_t+\theta_1\eta_{t-1}$, and $\tilde X_s$ is a function of $\eta_s,\eta_{s-1},\dots$.

(a) Expectations: $\mu-\phi_1\mu=\phi_0$.

(b) 1. $E[\tilde X_t\eta_t]=\sigma^2$, and $E[\tilde X_{t-1}\eta_{t-1}]=\sigma^2$.

2. Taking the variance of both sides, with $\tilde X_{t-1}$ uncorrelated with $\eta_t$:
$$\gamma_0=\phi_1^2\gamma_0+\sigma^2(1+\theta_1^2)+2\phi_1\theta_1E[\tilde X_{t-1}\eta_{t-1}]=\phi_1^2\gamma_0+\sigma^2(1+\theta_1^2+2\phi_1\theta_1).$$

3. Solve for $\gamma_0$; then use $1+\theta_1^2+2\phi_1\theta_1=(1-\phi_1^2)+(\theta_1+\phi_1)^2$ for the second form.

(c) Multiply the model by $\tilde X_{t-k}$ and take expectations. For $k=1$: $\gamma_1=\phi_1\gamma_0+\theta_1E[\eta_{t-1}\tilde X_{t-1}]=\phi_1\gamma_0+\theta_1\sigma^2$; divide by $\gamma_0$. For $k\ge2$, both $\eta_t$ and $\eta_{t-1}$ are uncorrelated with $\tilde X_{t-k}$, so $\gamma_k=\phi_1\gamma_{k-1}$.

(d) An AR(1) has $\rho_k=\phi_1^k$, so its whole ACF is fixed by $\phi_1$, and $\rho_1=\phi_1$. In the ARMA(1,1), $\rho_k=\rho_1\phi_1^{k-1}$ with $\rho_1$ set separately by $\theta_1$. So the ARMA(1,1) can have:

- a first autocorrelation of the opposite sign to $\phi_1$ (for example $\phi_1>0$ and $\theta_1$ strongly negative: all autocorrelations negative, decaying slowly);
- small autocorrelations that decay very slowly ($\phi_1$ close to $1$ and $\theta_1$ close to $-\phi_1$), which an AR(1) cannot have: a small $\rho_1$ forces fast decay.

An economic index with the second pattern looks almost like white noise from one period to the next, but contains a small, very persistent predictable component (it behaves like a slowly moving AR(1) signal observed with noise), so deviations from the mean last a long time even though short-run correlations are weak.
:::

::: {.solution for="prob-mit18s096finps-6-q2" status="draft"}
(a) Expanding the geometric series, $w_t=5\sum_{i\ge0}0.5^i\epsilon_{t-i}$ and $v_t=4\sum_{i\ge0}0.4^i\epsilon_{t-i}$. So $x_t=\epsilon_t+\sum_{i\ge1}\theta_i\epsilon_{t-i}$ (the intended sum) with
$$\theta_i=5\cdot0.5^i-4\cdot0.4^i,$$
and $\theta_0=5-4=1$.

(b) Apply $(1-0.5L)(1-0.4L)$:
$$(1-0.5L)(1-0.4L)x_t=5(1-0.4L)\epsilon_t-4(1-0.5L)\epsilon_t=(1-2L+2L)\epsilon_t=\epsilon_t .$$
So $x_t$ satisfies an AR(2) equation whose characteristic roots $2$ and $2.5$ lie outside the unit circle, and the MA($\infty$) of (a) is its stationary causal solution.

(c) $(1-0.5L)(1-0.4L)=1-0.9L+0.2L^2$, so $\phi_1=0.9$, $\phi_2=-0.2$.

(d) Let $\phi(L)=(1-G_1L)(1-G_2L)$ with $|G_i|<1$ (stationarity). If $G_1\ne G_2$, partial fractions give
$$\frac1{(1-G_1L)(1-G_2L)}=\frac1{G_1-G_2}\Big(\frac{G_1}{1-G_1L}-\frac{G_2}{1-G_2L}\Big),$$
as one checks by putting the right side over a common denominator: $G_1(1-G_2L)-G_2(1-G_1L)=G_1-G_2$. Hence $x_t=\phi(L)^{-1}\epsilon_t=w_t-v_t$ with $w_t=\frac{G_1}{G_1-G_2}(1-G_1L)^{-1}\epsilon_t$ and $v_t=\frac{G_2}{G_1-G_2}(1-G_2L)^{-1}\epsilon_t$, two MA($\infty$) processes on the same innovations (here $G_1=0.5$, $G_2=0.4$ give the $5$ and $4$ above). For complex conjugate roots the two processes have complex coefficients but their difference is real. If $G_1=G_2=G$, $x_t=\sum_i(i+1)G^i\epsilon_{t-i}$ is itself one MA($\infty$) (minus the zero process).
:::
