<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-9-q1" status="draft"}
(a) Itô with $f(x)=e^x$: $dX_t=e^{B_t}dB_t+\frac12e^{B_t}dt=\frac12X_tdt+X_tdB_t$.

(b) $f(t,x)=x/(1+t)$: $f_t=-x/(1+t)^2$, $f_x=1/(1+t)$, $f_{xx}=0$. So $dX_t=-\frac{B_t}{(1+t)^2}dt+\frac{dB_t}{1+t}=-\frac{X_t}{1+t}dt+\frac{dB_t}{1+t}$.

(c) $d\sin B_t=\cos B_t\,dB_t-\frac12\sin B_t\,dt=-\frac12X_tdt+\cos B_t\,dB_t$. Now $\cos B_t=\sqrt{1-X_t^2}$ exactly when $\cos B_t\ge0$, so the identity holds up to the first time $|B_t|$ reaches $\pi/2$ (after that $\sin B_t$ solves the equation with $-\sqrt{1-X_t^2}$; at $X=\pm1$ the coefficient is not Lipschitz and uniqueness fails).
:::

::: {.solution for="prob-mit18s096finps-9-q2" status="draft"}
Let $f(x)=(a^{1/3}+x/3)^3$, so $X_t=f(B_t)$ and $X_0=f(0)=a$. Then $f'(x)=(a^{1/3}+x/3)^2$ and $f''(x)=\frac23(a^{1/3}+x/3)$. Itô's formula gives
$$dX_t=f'(B_t)dB_t+\tfrac12f''(B_t)dt=\Big(a^{1/3}+\tfrac{B_t}3\Big)^2dB_t+\tfrac13\Big(a^{1/3}+\tfrac{B_t}3\Big)dt=X_t^{2/3}dB_t+\tfrac13X_t^{1/3}dt,$$
using the real cube root $X_t^{1/3}=a^{1/3}+B_t/3$ (and $X_t^{2/3}=(X_t^{1/3})^2$).
:::
