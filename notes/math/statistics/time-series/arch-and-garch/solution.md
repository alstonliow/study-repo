<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-5-q3" status="draft"}
Assume $\alpha_0>0$, $\alpha_1\ge0$ and that the process is stationary with the moments involved finite. $\sigma_t$ is $F_{t-1}$-measurable and $Z_t$ is independent of $F_{t-1}$, so $E[\epsilon_t^k]=E[\sigma_t^k]E[Z_t^k]$.

(a) $E\epsilon_t^2=E\sigma_t^2=\alpha_0+\alpha_1E\epsilon_{t-1}^2$. Stationarity gives $m_2=\alpha_0+\alpha_1m_2$, so $m_2=\alpha_0/(1-\alpha_1)$ (requires $\alpha_1<1$).

(b) $E\epsilon_t^3=E[\sigma_t^3]E[Z_t^3]=0$.

(c) $m_4=E\epsilon_t^4=\kappa E\sigma_t^4=\kappa E(\alpha_0+\alpha_1\epsilon_{t-1}^2)^2=\kappa(\alpha_0^2+2\alpha_0\alpha_1m_2+\alpha_1^2m_4)$. So
$$m_4(1-\kappa\alpha_1^2)=\kappa\alpha_0^2\Big(1+\frac{2\alpha_1}{1-\alpha_1}\Big)=\kappa\alpha_0^2\frac{1+\alpha_1}{1-\alpha_1},$$
which is the formula.

(d) $\alpha_0>0$, $\alpha_1\ge0$ and $\kappa\alpha_1^2<1$, i.e. $0\le\alpha_1<1/\sqrt\kappa$ (for normal $Z_t$, $\alpha_1<1/\sqrt3\approx0.577$). Since $\kappa\ge1$ this also gives $\alpha_1<1$.

(e) Dividing (c) by the square of (a),
$$\frac{E\epsilon_t^4}{(E\epsilon_t^2)^2}=\kappa\,\frac{1-\alpha_1^2}{1-\kappa\alpha_1^2}.$$
For $\kappa=3$ this is $3\frac{1-\alpha_1^2}{1-3\alpha_1^2}>3$ whenever $\alpha_1>0$. So yes: even with Gaussian shocks the unconditional returns are leptokurtic (heavier tails than the normal), because they are a mixture of normals with random variance.
:::
