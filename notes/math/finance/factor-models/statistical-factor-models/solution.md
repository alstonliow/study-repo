<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-7-q3" status="draft"}
(a) No. $\Sigma=\sum_i\lambda_i\gamma_i\gamma_i^{\mathsf T}$ is unchanged when $\gamma_i$ is replaced by $-\gamma_i$, so the software's choice of sign is arbitrary; only the scores change sign. In both analyses the first component moves all yields in the same direction.

(b) The first component maximises $\gamma^{\mathsf T}\Sigma\gamma$ over unit vectors, so it puts more weight on the variables that contribute most variance. With the covariance matrix, the yield changes with large variance (the 2- to 10-year tenors) get large loadings and the quiet 3-month yield gets a small one ($0.109$ versus $0.42$). After standardising, every variable has variance $1$ and the loadings reflect only the correlation structure; since the yield changes are highly correlated, the weights become nearly equal ($0.21$ to $0.37$ in magnitude).

(c) Correlation case: component 1 has loadings of the same sign and similar size on all tenors, a parallel shift or *level* factor (77% of the standardised variance). Component 2 has positive loadings on short maturities and negative loadings on long ones, a *slope* (tilt) factor (16%). Component 3 is positive at both ends and negative in the middle (1- to 3-year), a *curvature* (bow) factor (3.5%). The covariance case shows the same three shapes (level, then slope with short maturities negative and long positive, then curvature positive at the ends and negative at 2–3 years), but the level factor is dominated by the volatile middle maturities and explains more (85%) because it is weighted towards the largest variances; short maturities are underweighted throughout.

(d) In the covariance analysis the leading components are chosen mostly to explain the most volatile tenors, so the short end of the curve, which moves less in basis points, is represented poorly by a few components. The correlation analysis is scale-free and treats all tenors equally, so a few components (level, slope, curvature) describe the co-movement of the whole curve, which is what a term-structure model needs.
:::

::: {.solution for="prob-mit18s096fin-15-q1" status="draft"}
Read $\mathbf U'$ as the $(m\times T)$ row-orthonormal factor, $\mathbf U'\mathbf U=\mathbf I_m$ (this is what makes $\mathbf X^*=\mathbf{VDU}'$ an $m\times T$ reduced SVD).

1. $\hat\Sigma_x=\frac1T\mathbf X^*\mathbf X^{*\prime}=\frac1T\mathbf{VDU}'\mathbf{UDV}'=\mathbf V\big(\tfrac1T\mathbf D^2\big)\mathbf V'$.

2. $\mathbf V$ is orthogonal and $\frac1T\mathbf D^2$ is diagonal with decreasing entries $d_j^2/T$, so this is an eigenvalue decomposition of $\hat\Sigma_x$: $\hat{\boldsymbol\Lambda}=\frac1T\mathbf D^2$ and $\hat{\boldsymbol\Gamma}=\mathbf V$ (unique up to the signs of the columns, and up to rotations within repeated eigenvalues).

3. $\mathbf P=\hat{\boldsymbol\Gamma}'\mathbf X^*=\mathbf V'\mathbf{VDU}'=\mathbf{DU}'$. So the principal component scores are the right singular vectors scaled by the singular values, and the PCA can be computed from the SVD of the data without forming $\hat\Sigma_x$.
:::
