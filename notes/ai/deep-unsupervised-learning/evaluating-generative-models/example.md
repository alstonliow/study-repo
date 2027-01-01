<!-- Added 2027-01-01: own example, every number computed by script. -->

::: {#exm-evaluating-generative-models-fid .example name="The three scores by hand"}

*Problem:*

1. A classifier with two classes gives, for three samples, $p(y\mid\mathbf x)=(0.9,0.1)$, $(0.2,0.8)$, $(0.5,0.5)$. Compute the inception score.
2. The real features are $(0,0),(2,0),(0,2),(2,2)$ and the generated ones $(1,0),(3,2),(1,1),(3,3)$. Compute the FID.
3. A test vector of three bits has the loss $2.132$ nats (@exm-autoregressive-models-nade). Give its bits per dimension.

*Solution:*

1. The mean of the three rows is $p(y)=(0.5333,0.4667)$.

| $p(y\mid\mathbf x)$ | divergence from $p(y)$ |
|---|---|
| (0.9, 0.1) | 0.3169 |
| (0.2, 0.8) | 0.2350 |
| (0.5, 0.5) | 0.0022 |

The mean divergence is $0.1847$, so $\text{IS}=e^{0.1847}=1.203$.

2. The means are $\boldsymbol\mu_1=(1,1)$, $\boldsymbol\mu_2=(2,1.5)$, and with divisor $3$ the covariances are

$$
\begin{aligned}
\Sigma_1&=\begin{bmatrix}4/3&0\\0&4/3\end{bmatrix},\\
\Sigma_2&=\begin{bmatrix}4/3&4/3\\4/3&5/3\end{bmatrix}.
\end{aligned}
$$

3. Here $R=\Sigma_1^{1/2}$ is a multiple of the identity, so $R\,\Sigma_2R=\tfrac43\Sigma_2$, with the rows $(16/9,16/9)$ and $(16/9,20/9)$. Its eigenvalues are $0.2084$ and $3.792$, with square roots $0.4565$ and $1.947$.

4. The mean part is $1.25$. The covariance part is $\tfrac83+3-2\cdot2.4037=0.8593$. So $\text{FID}=2.109$.

5. $\text{bpd}=2.132/(3\log2)=1.025$.

:::
