<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-6-q1" status="draft"}
Write $\mathbf X_t=\mathbf c+\Phi\mathbf X_{t-1}+\boldsymbol\epsilon_t$ with $\mathbf c=(0.3,0.2)^{\mathsf T}$ and $\Phi=\begin{pmatrix}0.8&0\\0.6&0.4\end{pmatrix}$. $\Phi$ is triangular with eigenvalues $0.8$ and $0.4$, inside the unit circle, so the process is stationary.

(a) $\mu=\mathbf c+\Phi\mu$, so $\mu=(I-\Phi)^{-1}\mathbf c$: $\mu_1=0.3/0.2=1.5$ and $0.6\mu_2=0.2+0.6\mu_1$, $\mu_2=11/6\approx1.833$.

(b) $\Gamma(0)=\Phi\Gamma(0)\Phi^{\mathsf T}+\Sigma$. Entry by entry, with $\Gamma(0)=\begin{pmatrix}a&b\\b&c\end{pmatrix}$:

- $a=0.64a+3$, so $a=25/3\approx8.333$;
- $b=0.8(0.6a+0.4b)-1$, so $0.68b=0.48a-1=3$, $b=75/17\approx4.412$;
- $c=0.36a+0.48b+0.16c+3$, so $0.84c=6+36/17$, $c=1150/119\approx9.664$.

(c) $\mathbf X_t-\mu=\Phi(\mathbf X_{t-1}-\mu)+\boldsymbol\epsilon_t$ and $\boldsymbol\epsilon_t$ is independent of $\mathbf X_{t-1}$, so
$$\Gamma(1)=\Phi\Gamma(0)=\begin{pmatrix}20/3&60/17\\115/17&775/119\end{pmatrix}\approx\begin{pmatrix}6.667&3.529\\6.765&6.513\end{pmatrix}.$$

(d) Iterating, $\mathbf X_t-\mu=\Phi^h(\mathbf X_{t-h}-\mu)+\sum_{j<h}\Phi^j\boldsymbol\epsilon_{t-j}$, and the noise terms are independent of $\mathbf X_{t-h}$. Hence $\Gamma(h)=\Phi\Gamma(h-1)=\Phi^h\Gamma(0)$ for $h\ge1$.
:::

::: {.solution for="prob-mit18s096finps-7-q4" status="draft"}
The variables are daily *changes* in the level, slope and curvature scores. All roots of the characteristic polynomial (as reported, the inverse roots) have modulus below $0.44$, so the fitted VAR is stationary, and the residual correlations are tiny, so the three equations can be read separately.

(a) Comp.1 (level): $R^2=0.013$ and the overall $F$-test has $P=0.054$, so the lagged scores explain almost nothing. Only the lag-1 slope coefficient is significant at 5% ($-0.134$, $P=0.038$); the own lags are $+0.053$ at lag 1 and $-0.053$ at lag 2, both borderline ($P\approx0.06$). Daily level changes are close to unpredictable, consistent with a random walk in the level of yields.

(b) Comp.2 (slope): the own lag-1 coefficient $0.138$ ($t=4.9$, $P<10^{-6}$) is clearly significant and the $F$-test rejects ($P=3.7\times10^{-5}$), though $R^2$ is still only $0.029$. Slope changes are positively autocorrelated.

(c) Comp.3 (curvature): own lags 2 and 3 are negative ($-0.052$, $P=0.064$; $-0.071$, $P=0.012$), and lag 2 of Comp.1 is negative and significant ($P=0.026$); the overall $F$-test is borderline ($P=0.059$) and $R^2=0.013$.

(d) A positive own-lag coefficient on changes means a move tends to be followed by a move in the same direction (momentum); a negative one means it is partly reversed (mean reversion).

- Level: no clear evidence either way; the small positive lag-1 and negative lag-2 coefficients are not significant.
- Slope: momentum: a steepening on one day is followed on average by further steepening (about 14% of the previous change).
- Curvature: mean reversion: changes in curvature are partly undone over the following two to three days.

All effects are economically small: lagged information explains at most 3% of the daily variance.
:::
