::: {.problem #prob-mit18s096finps-5-q3 origin="external" source="mit18s096finps-5-q3"}
**ARCH(1) Model Properties.** Let $y_t=\log(S_t/S_{t-1})$ be the discrete returns of the price of a security/portfolio $\{S_t,t=1,2,\dots\}$, and supppose that $y_t\sim ARCH(1)$, i.e.
$$y_t=\mu_t+\epsilon_t,$$
where $\mu_t$ is the mean return, conditional on $F_{t-1}$, the information available up to time $(t-1)$ and
$$\epsilon_t=Z_t\sigma_t,$$
where $Z_t$ iid with $E[Z_t]=0$, and $var[Z_t]=1$, and
$$\sigma_t^2=\alpha_0+\alpha_1\epsilon_{t-1}^2.$$
Additionally, suppose that $E[Z_t^3]=0$, and $E[Z_t^4]=\kappa$. (The parameter $\kappa$ is the Kurtosis of the $Z_t$ distribution with unit variance; if $Z_t$ is Gaussian/normal, then $\kappa=3$.

Prove that:

3(a) $E[\epsilon_t^2]=\alpha_0/(1-\alpha_1)$

3(b) $E[\epsilon_t^3]=0$

3(c) $E[\epsilon_t^4]=\dfrac{\kappa\alpha_0^2(1+\alpha_1)}{(1-\alpha_1)(1-\kappa\alpha_1^2)}$

3(d) What constraints on $\alpha_0,\alpha_1$ must be made in (c), to maintain 4-th order stationarity (bounded).

3(e) The kurtosis of $\epsilon_t$ is
$$\kappa=E[\epsilon_t^4]/(E[\epsilon_t^2])^2.$$
(The fourth moment is normalized to be scale-free). If the distribution $Z_t$ is Gaussian/normal (i.e., the scaled, conditional error distribution of $\epsilon_t$), does the unconditional distribution of $\epsilon_t$, have a higher than that of the Gaussian distribution, (i.e., heavier tails)?
:::
