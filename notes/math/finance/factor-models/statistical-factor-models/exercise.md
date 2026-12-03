::: {.problem #prob-mit18s096finps-7-q3 origin="external" source="mit18s096finps-7-q3"}
Consider the daily yield rate data for constant maturity US Treasury securities, taken from the Federal Reserve Economic Database (FRED); see case study for the lecture on factor modeling. To analyze changes in yields, the daily changes in yield, in basis point units; 1 basis point (BP) $=0.01\times1\%$ were computed for the 9 securities.

Two principal components analyses are conducted on the data for 2001-2005, the first using the sample covariance matrix and the second using the sample correlation matrix. The results are:

```
US Tresaury Yield Data:  2001-2005

Principal Components Analysis of Yield Changes Covariance Matrix

         Summary:
Importance of components:
                          Comp.1     Comp.2     Comp.3     Comp.4      Comp.5
Standard deviation     0.1618033 0.05323436 0.02988340 0.01918045 0.013461432
Proportion of Variance 0.8494434 0.09194833 0.02897475 0.01193650 0.005879525
Cumulative Proportion  0.8494434 0.94139169 0.97036644 0.98230294 0.988182464
                            Comp.6      Comp.7      Comp.8      Comp.9
Standard deviation     0.011196400 0.009568498 0.009009979 0.008131889
Proportion of Variance 0.004067397 0.002970621 0.002633948 0.002145570
Cumulative Proportion  0.992249861 0.995220482 0.997854430 1.000000000

         Loadings:

Loadings:
       Comp.1 Comp.2 Comp.3 Comp.4 Comp.5 Comp.6 Comp.7 Comp.8 Comp.9
DGS3MO  0.109 -0.523  0.543 -0.541  0.211  0.287
DGS6MO  0.158 -0.482  0.251  0.256 -0.258 -0.734
DGS1    0.253 -0.411         0.669         0.524 -0.167
DGS2    0.390 -0.207 -0.475         0.453         0.503  0.285  0.181
DGS3    0.420        -0.402 -0.296        -0.205 -0.555 -0.420 -0.190
DGS5    0.421  0.108        -0.210 -0.593  0.184 -0.182  0.478  0.345
DGS7    0.401  0.229  0.148        -0.217         0.387        -0.753
DGS10   0.370  0.284  0.271                       0.290 -0.619  0.486
DGS20   0.310  0.362  0.394  0.232  0.529 -0.152 -0.375  0.347
--------------------------

Principal Components Analysis of Yield Changes Correlation Matrix

         Summary:
Importance of components:
                          Comp.1    Comp.2     Comp.3     Comp.4      Comp.5
Standard deviation     2.6327753 1.1887500 0.56497709 0.39691846 0.26927753
Proportion of Variance 0.7707849 0.1571400 0.03549501 0.01751896 0.00806317
Cumulative Proportion  0.7707849 0.9279249 0.96341989 0.98093885 0.98900202
                            Comp.6      Comp.7     Comp.8      Comp.9
Standard deviation     0.207897889 0.148434327 0.13658957 0.122439822
Proportion of Variance 0.004806244 0.002450046 0.00207463 0.001667059
Cumulative Proportion  0.993808264 0.996258311 0.99833294 1.000000000

         Loadings:

Loadings:
       Comp.1 Comp.2 Comp.3 Comp.4 Comp.5 Comp.6 Comp.7 Comp.8 Comp.9
DGS3MO -0.208  0.629  0.583 -0.410  0.228
DGS6MO -0.283  0.515         0.490 -0.629  0.118
DGS1   -0.337  0.270 -0.407  0.378  0.664 -0.233
DGS2   -0.363        -0.401 -0.360         0.471 -0.377  0.408 -0.216
DGS3   -0.366        -0.272 -0.400 -0.161  0.135  0.343 -0.621  0.284
DGS5   -0.367 -0.162        -0.172 -0.192 -0.528  0.430  0.301 -0.468
DGS7   -0.361 -0.230  0.144               -0.278 -0.221  0.347  0.735
DGS10  -0.352 -0.266  0.255  0.126        -0.175 -0.599 -0.475 -0.331
DGS20  -0.329 -0.334  0.413  0.338  0.195  0.552  0.378
```

3(a) Compare the loadings (eigen-vectors) of the first principal component variable for the two cases. The loadings are all positive for the covariance case and all negative for the correlation case. Is the difference in sign meaningful? (Hint: consider the eigen-vector/value decomposition of the matrices; does the decomposition change if any eigen-vector is multiplied by $-1$?)

3(b) The magnitudes of the loadings for the first principal component has a larger range from smallest to largest for the covariance matrix case compared to the correlation matrix case. The loading on the least variable yield change (DGS3MO) is higher in magnitude for the correlation matrix case. Also, the loadings on the highly variable yield changes are lower in magnitude for correlation matrix case.

Provide a logical explanation for why the range of magnitudes is larger for the covariance case. (Recall that the first principal component variable is the normalized weighted average of the yield-change variables which has the highest variance (the normalized weights have sum-of-squares equal to 1). For the covariance matrix case, the yield-change variables are the original variables while for the correlation matrix case, these yield-change variables have been scaled to have mean 0 and variance 1.)

3(c) Provide an interpretion of the first three principal component variables for the correlation matrix case. Compare these to an interpretation of those for the covariance matrix case.

3(d) If the analysis objective is to model dynamics of the term-structure of interest rates across all tenors, argue why the principal components analysis of the correlation matrix might be preferred to that of the covariance matrix.
:::

::: {.problem #prob-mit18s096fin-15-q1 origin="external" source="mit18s096fin-15-q1"}
**PCA Using Singular Value Decomposition**

Consider the Singular Value Decomposition (SVD) of the de-meaned matrix:
$$\mathbf X^*=\mathbf{VDU}'$$
where

- $\mathbf V$: $(m\times m)$ orthogonal matrix, $\mathbf{VV}'=\mathbf I_m$.
- $\mathbf U$: $(m\times T)$ row-orthonormal matrix, $\mathbf{UV}'=\mathbf I_m$.
- $\mathbf D$: $(m\times m)$ diagonal matrix, $\mathbf D=diag(d_1,\dots,d_m)$ with $d_1\ge d_2\ge\cdots\ge0$.

**Exercise:** Show that
$$\hat{\boldsymbol\Lambda}=\frac1T\mathbf D^2\qquad\hat{\boldsymbol\Gamma}=\mathbf V\qquad\mathbf P=\hat{\boldsymbol\Gamma}'\mathbf X^*=\mathbf{DU}'$$

*Note (these notes):* From the preceding slide: $\mathbf X^*$ is the de-meaned $(m\times T)$ data matrix, $\hat\Sigma_x=\frac1T\mathbf X^*(\mathbf X^*)'$, its eigendecomposition is $\hat\Sigma_x=\hat{\boldsymbol\Gamma}\hat{\boldsymbol\Lambda}\hat{\boldsymbol\Gamma}'$, and the sample principal components are $\mathbf P=\hat{\boldsymbol\Gamma}'\mathbf X^*$.
:::
