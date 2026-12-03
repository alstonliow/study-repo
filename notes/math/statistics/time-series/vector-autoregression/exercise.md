::: {.problem #prob-mit18s096finps-6-q1 origin="external" source="mit18s096finps-6-q1"}
Suppose $\mathbf X_t=\begin{pmatrix}X_{1,t}\\X_{2,t}\end{pmatrix}$ follows a $VAR(1)$ model where
$$\begin{aligned}X_{1,t}&=0.3+.8\cdot X_{1,t-1}+\epsilon_{1,t}\\X_{2,t}&=0.2+.6\cdot X_{1,t-1}+.4\cdot X_{2,t-1}+\epsilon_{2,t}\end{aligned}$$
where $(\epsilon_{1,t},\epsilon_{2,t})^T$ are i.i.d. $N(\mathbf 0_2,\Sigma)$, and
$$\Sigma=\begin{pmatrix}3&-1\\-1&3\end{pmatrix}.$$

1(a) Compute $\mu=E[\mathbf X_t]$.

1(b) Compute $\Gamma(0)=Cov[\mathbf X_t]$.

1(c) Compute $\Gamma(1)=Cov[\mathbf X_t,\mathbf X_{t-1}]$

1(d) Derive a formula for computing $\Gamma(h)=Cov[\mathbf X_t,\mathbf X_{t-h}]$, $h\ge1$.
:::

::: {.problem #prob-mit18s096finps-7-q4 origin="external" source="mit18s096finps-7-q4"}
For the correlation-matrix case of the principal components analysis in problem 3, an order-3 vector autoregression was fit to the first 3 principal component variables ("scores"). The results are as follows:

```
  VAR Estimation Results:
  =========================
  Endogenous variables: Comp.1, Comp.2, Comp.3
  Deterministic variables: const
  Sample size: 1245
  Log Likelihood: -5903.314
  Roots of the characteristic polynomial:
  0.4383 0.4383 0.3602 0.3529 0.3529 0.3364 0.3298 0.3298 0.1959
  Call:
  VAR(y = obj.princomp0.cor$scores[, 1:3], p = 3)
  Estimation results for equation Comp.1:
=======================================
Comp.1 = Comp.1.l1 + Comp.2.l1 + Comp.3.l1 + Comp.1.l2 + Comp.2.l2 + Comp.3.l2 +
          Estimate Std. Error t value Pr(>|t|)
Comp.1.l1 0.05268     0.02835   1.858   0.0634
Comp.2.l1 -0.13399    0.06451 -2.077    0.0380
Comp.3.l1 -0.13215    0.13173 -1.003    0.3160
Comp.1.l2 -0.05296    0.02833 -1.869    0.0618
Comp.2.l2 -0.05416    0.06440 -0.841    0.4005
Comp.3.l2 0.18253     0.13138   1.389   0.1650
Comp.1.l3 -0.01690    0.02820 -0.599    0.5490
Comp.2.l3 0.01300     0.06335   0.205   0.8375
Comp.3.l3 0.08300     0.13131   0.632   0.5274
const     -0.01140    0.07379 -0.154    0.8772
Residual standard error: 2.603 on 1235 degrees of freedom
Multiple R-Squared: 0.01337,    Adjusted R-squared: 0.006181
F-statistic: 1.86 on 9 and 1235 DF, p-value: 0.05411
Estimation results for equation Comp.2:
=======================================
Comp.2 = Comp.1.l1 + Comp.2.l1 + Comp.3.l1 + Comp.1.l2 + Comp.2.l2 + Comp.3.l2 +
           Estimate Std. Error t value Pr(>|t|)
Comp.1.l1 -0.020291   0.012327 -1.646     0.100
Comp.2.l1 0.138152    0.028048   4.926 9.55e-07
Comp.3.l1 -0.083300   0.057279 -1.454     0.146
Comp.1.l2 -0.007222   0.012320 -0.586     0.558
Comp.2.l2 0.037021    0.028001   1.322    0.186
Comp.3.l2 -0.019483   0.057123 -0.341     0.733
Comp.1.l3 -0.008461   0.012260 -0.690     0.490
Comp.2.l3 -0.040270   0.027546 -1.462     0.144
Comp.3.l3 0.014819    0.057093   0.260    0.795
const      0.012147   0.032083   0.379    0.705
Residual standard error: 1.132 on 1235 degrees of freedom
Multiple R-Squared: 0.0288,     Adjusted R-squared: 0.02173
F-statistic:   4.07 on 9 and 1235 DF,   p-value: 3.656e-05
Estimation results for equation Comp.3:
=======================================
Comp.3 = Comp.1.l1 + Comp.2.l1 + Comp.3.l1 + Comp.1.l2 + Comp.2.l2 + Comp.3.l2 +
            Estimate Std. Error t value Pr(>|t|)
Comp.1.l1 -0.0029211 0.0060770 -0.481     0.6308
Comp.2.l1 -0.0142645 0.0138269 -1.032     0.3024
Comp.3.l1 0.0162730 0.0282366     0.576   0.5645
Comp.1.l2 -0.0135254 0.0060731 -2.227     0.0261
Comp.2.l2 -0.0037062 0.0138035 -0.268     0.7884
Comp.3.l2 -0.0522528 0.0281599 -1.856     0.0638
Comp.1.l3 -0.0019415 0.0060438 -0.321     0.7481
Comp.2.l3 -0.0030298 0.0135795 -0.223     0.8235
Comp.3.l3 -0.0711803 0.0281452 -2.529     0.0116
const      0.0001768 0.0158157    0.011   0.9911
Residual standard error: 0.558 on 1235 degrees of freedom
Multiple R-Squared: 0.01317,    Adjusted R-squared: 0.005976
F-statistic: 1.831 on 9 and 1235 DF, p-value: 0.05868
Covariance matrix of residuals:
         Comp.1   Comp.2    Comp.3
Comp.1 6.777587 0.07254 0.001976
Comp.2 0.072540 1.28138 -0.013479
Comp.3 0.001976 -0.01348 0.311395
Correlation matrix of residuals:
        Comp.1   Comp.2   Comp.3
Comp.1 1.00000 0.02462 0.00136
Comp.2 0.02462 1.00000 -0.02134
Comp.3 0.00136 -0.02134 1.00000
```

4(a) Interpret the estimation results for equation Comp.1

4(b) Interpret the estimation results for equation Comp.2

4(c) Interpret the estimation results for equation Comp.3

4(d) For each equation, comment on whether there is evidence of mean-reversion or momentum in the model for the principal component variable. Explain your reasoning.
:::
