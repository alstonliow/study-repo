<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-9-q3" status="draft"}
1. Let $I_t=\int_0^te^{\beta s}dB_s$, so $dI_t=e^{\beta t}dB_t$, and write $R(t)=e^{-\beta t}\big(R(0)+\frac\alpha\beta(e^{\beta t}-1)+\sigma I_t\big)$.

2. The product rule with the deterministic, differentiable factor $e^{-\beta t}$ (no cross-variation term) gives
$$dR(t)=-\beta R(t)\,dt+e^{-\beta t}\big(\alpha e^{\beta t}dt+\sigma e^{\beta t}dB_t\big)=(\alpha-\beta R(t))\,dt+\sigma\,dB_t .$$

3. At $t=0$ the formula gives $R(0)$. This is the Ornstein–Uhlenbeck solution shifted to the mean level $\alpha/\beta$.
:::
