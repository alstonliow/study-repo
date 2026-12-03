<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-2-q6" status="draft"}
(a) $\phi>0$ is clear. Substituting $z=(x-\mu)/\sigma$ reduces to $\mu=0$, $\sigma=1$. Let $I=\int e^{-z^2/2}dz$. Then
$$I^2=\iint e^{-(x^2+y^2)/2}\,dx\,dy=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2/2}\,r\,dr\,d\theta=2\pi,$$
so $I=\sqrt{2\pi}$ and $\int\phi=1$.

(b) Let $Y=e^X$ with $X\sim N(\mu,\sigma^2)$. Then $EY^k=Ee^{kX}$. Completing the square, $kx-\frac{(x-\mu)^2}{2\sigma^2}=-\frac{(x-\mu-k\sigma^2)^2}{2\sigma^2}+k\mu+\frac{k^2\sigma^2}2$, and by (a) the remaining Gaussian integral equals $1$. So $EY^k=e^{k\mu+k^2\sigma^2/2}$, giving
$$EY=e^{\mu+\sigma^2/2},\qquad\operatorname{Var}Y=e^{2\mu+2\sigma^2}-e^{2\mu+\sigma^2}=\big(e^{\sigma^2}-1\big)e^{2\mu+\sigma^2}.$$
:::

::: {.solution for="prob-mit18s096finps-2-q8" status="draft"}
(a) The gross return over $T$ years is a product of $T$ independent log-normals, so by the product rule $W_T/W_0=e^{G}$ with $G\sim N(\mu T,\sigma^2T)$. Let $z=-\Phi^{-1}(0.001)\approx3.090$. With probability $0.1\%$ the log-return is below $\mu T-z\sigma\sqrt T$, so the fraction of wealth lost at that level is
$$h(T)=1-\exp\big(\mu T-z\sigma\sqrt T\big).$$
With $\mu=\ln1.1$, $\sigma=\ln1.2$ this gives $h(1)\approx37.4\%$, $h(5)\approx54.3\%$, $h(10)\approx56.3\%$, $h(20)\approx45.9\%$. (These differ from the quoted figures, which presumably used another reading of the parameters; the shape of $h$ is the point.)

(b) $h$ is largest when $g(T)=\mu T-z\sigma\sqrt T$ is smallest. $g'(T)=\mu-\frac{z\sigma}{2\sqrt T}=0$ at
$$T^*=\Big(\frac{z\sigma}{2\mu}\Big)^2\approx8.74\text{ years},$$
and $g$ is convex, so this is the minimum. Hence $h$ increases up to $T^*$ and decreases afterwards; it becomes negative (a gain even at the $0.1\%$ level) for $T>(z\sigma/\mu)^2\approx34.9$ years. $h$ is not increasing.

(c) The drift $\mu T$ grows linearly in $T$ while the spread grows like $\sqrt T$, so the low quantile of wealth eventually rises with the horizon. The quoted numbers stop at $T=20$, in the region where $h$ is near its peak, and do not support the general claim that potential loss increases with time. (The fair part of the argument: for horizons up to a decade the extreme loss does grow, and a fixed quantile ignores how large losses beyond it can be.)
:::

::: {.solution for="prob-mit18s096fin-3-q2" status="draft"}
(i) $X=e^Y$ with $Y\sim N(\mu,\sigma^2)$, so $X=e^\mu e^{Y-\mu}$ reduces to $\mu=0$. Completing the square in $\int e^{ky}\frac1{\sigma\sqrt{2\pi}}e^{-y^2/(2\sigma^2)}dy$ gives $e^{k^2\sigma^2/2}$ times the integral of a normal density with mean $k\sigma^2$, which is $1$. Hence $EX^k=e^{k\mu+k^2\sigma^2/2}$, and
$$EX=e^{\mu+\sigma^2/2},\qquad\operatorname{Var}X=e^{2\mu+\sigma^2}\big(e^{\sigma^2}-1\big).$$

(ii) If $X_i=e^{Y_i}$ with $Y_i\sim N(\mu_i,\sigma_i^2)$ independent, then $X_1X_2=e^{Y_1+Y_2}$, and $Y_1+Y_2\sim N(\mu_1+\mu_2,\sigma_1^2+\sigma_2^2)$ (independent normals add, for example by multiplying their moment generating functions). So $X_1X_2$ is log-normal with parameters $\mu_1+\mu_2$ and $\sigma_1^2+\sigma_2^2$.
:::
