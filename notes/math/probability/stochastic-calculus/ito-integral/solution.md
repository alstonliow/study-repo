<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-8-q7" status="draft"}
By the Itô isometry, $\mathbb EX_t^2=\int_0^t\mathbb E[B_s^2]\,ds=\int_0^ts\,ds=\dfrac{t^2}2$. (Check: $X_t=\frac12(B_t^2-t)$, and $\operatorname{Var}(B_t^2)=2t^2$.)
:::

::: {.solution for="prob-mit18s096finps-8-q8" status="draft"}
Let $h$ be a deterministic $C^1$ function.

(i) Apply Itô's formula to $f(t,x)=h(t)x$: $f_t=h'(t)x$, $f_x=h(t)$, $f_{xx}=0$. So $d(h(t)B_t)=h'(t)B_t\,dt+h(t)\,dB_t$. Integrating from $0$ to $t$ and using $B_0=0$ gives the formula.

(ii) 1. Take $h(s)=s$: $\int_0^Ts\,dB_s=TB_T-\int_0^TB_s\,ds$, so
$$\int_0^TB_s\,ds=TB_T-\int_0^Ts\,dB_s=\int_0^T(T-s)\,dB_s .$$

2. For a deterministic integrand $g\in L^2[0,T]$, $\int_0^Tg\,dB$ is normal with mean $0$ and variance $\int_0^Tg^2$: for a step function it is a finite sum of independent normal increments; a general $g$ is an $L^2$ limit of step functions, the integrals converge in $L^2$ by the isometry, and an $L^2$ limit of centred normals is normal (characteristic functions $e^{-v_n\xi^2/2}$ converge).

3. Hence $\int_0^TB_s\,ds\sim N\big(0,\int_0^T(T-s)^2ds\big)=N(0,T^3/3)$.
:::
