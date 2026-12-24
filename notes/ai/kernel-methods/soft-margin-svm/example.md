<!-- Added 2026-12-24: our own run of def-smo; numbers computed with a script, shown to 6 decimals where they end earlier. -->

::: {#exm-soft-margin-svm-smo-run .example name="SMO on three points"}

*Problem:* run SMO on the three points of @exm-svm-three-points: $(2,2)$ and $(3,0)$ labelled $+1$, $(0,0)$ labelled $-1$, with the linear kernel, $C=1$, $\epsilon=10^{-3}$. Values of $F$ within $10^{-12}$ count as equal.

*Solution:*

1. $K=\begin{bmatrix}8&6&0\\6&9&0\\0&0&0\end{bmatrix}$, and $\boldsymbol\alpha=\mathbf 0$, $F=(-1,-1,1)$, $W=0$.

2. Each row is one step: the pair $(i,j)$ chosen from the row above, $\eta$ for it, and the values afterwards. $W=\sum_k\alpha_k-\frac12\lVert\sum_k\alpha_ky^{(k)}\mathbf x^{(k)}\rVert^2$.

| step | pair | $\eta$ | $\alpha_1$ | $\alpha_2$ | $\alpha_3$ | $F_1$ | $F_2$ | $F_3$ | $W$ |
|---|---|---|---|---|---|---|---|---|---|
| 1 | (1,3) | 8 | 0.25 | 0 | 0.25 | 1 | 0.5 | 1 | 0.25 |
| 2 | (2,1) | 5 | 0.15 | 0.1 | 0.25 | 0.8 | 0.8 | 1 | 0.275 |
| 3 | (1,3) | 8 | 0.175 | 0.1 | 0.275 | 1 | 0.95 | 1 | 0.2775 |
| 4 | (2,1) | 5 | 0.165 | 0.11 | 0.275 | 0.98 | 0.98 | 1 | 0.27775 |
| 5 | (1,3) | 8 | 0.1675 | 0.11 | 0.2775 | 1 | 0.995 | 1 | 0.277775 |
| 6 | (2,1) | 5 | 0.1665 | 0.111 | 0.2775 | 0.998 | 0.998 | 1 | 0.277778 |
| 7 | (1,3) | 8 | 0.16675 | 0.111 | 0.27775 | 1 | 0.9995 | 1 | 0.277778 |

3. After step 7, $\max_{I_{\rm low}}F-\min_{I_{\rm up}}F=1-0.9995=5\cdot10^{-4}\le\epsilon$, so the loop stops. All three $\alpha_k$ are strictly between $0$ and $C$, so $b=-(1+0.9995+1)/3=-0.999833$.

4. The values approach $\boldsymbol\alpha=(\frac16,\frac19,\frac5{18})$ and $b=-1$, the exact solution of @exm-svm-three-points, and $W$ approaches $\frac5{18}$.

:::
