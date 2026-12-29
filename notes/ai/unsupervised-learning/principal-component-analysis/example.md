<!-- Added 2026-12-28: our own numbers, computed by a script. The points are those of exm-pca-five-points. -->

::: {#exm-pca-svd .example name="PCA by the singular value decomposition"}

*Problem:* compute the first principal direction of the points $(1,2),(2,3),(3,3),(4,5),(5,7)$ from the SVD of the centred data, rebuild the first point from its score, and repeat with standardised features.

*Solution:*

1. The mean is $(3,4)$. The rows of the centred matrix are $(-2,-2),(-1,-1),(0,-1),(1,1),(2,3)$.

2. Its singular values are $\sigma_1\approx5.037$ and $\sigma_2\approx0.794$, and the first column of $V$ is $(0.615,0.788)$. Then $\sigma_1^2/5\approx5.074$ and $\sigma_2^2/5\approx0.126$, the eigenvalues found in @exm-pca-five-points from the covariance.

3. The score of the first point is $-2\cdot0.615-2\cdot0.788\approx-2.81$. Its approximation is $(3,4)-2.81\,(0.615,0.788)\approx(1.27,1.79)$, close to $(1,2)$. Over all five points the squared errors add to $\sigma_2^2\approx0.631$.

4. The standard deviations are $\sqrt2\approx1.414$ and $\sqrt{3.2}\approx1.789$. After division by them the first direction is $(0.707,0.707)$ and explains $1.949/2\approx97.4\%$. For two standardised features with positive correlation it is always this direction; the scale of the features no longer plays a part.

:::
