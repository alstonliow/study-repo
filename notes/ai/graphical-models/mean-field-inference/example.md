<!-- Added 2026-12-25 (learning path, AI stage 4): a run with numbers of our own, computed by a script. -->

::: {#exm-mean-field-inference-two-starts .example name="One coupling, two starts" level="medium"}

*Problem:* Let $\tilde p(x_1,x_2)=\exp(8x_1x_2-4x_1-4x_2)$ on $\{0,1\}^2$. Run mean field from $q_1(1)=q_2(1)=0.5$, from $0.55$ and from $0.45$, updating $q_1$ and then $q_2$, until $J$ falls by less than $10^{-4}$.

*Solution:*

1. $\log\tilde p$ is $0,-4,-4,0$ for $00,01,10,11$, so $g(1)-g(0)=8q_{2}(1)-4$ and the update is $q_1(1)=\sigma(8q_2(1)-4)$, with $\sigma$ the logistic function; the same holds for $q_2$.
2. $J(q)=\sum_xq(x)\log q(x)-\sum_xq(x)\log\tilde p(x)$, and $\log Z=0.7113$, so $J\ge-0.7113$.
3. From $0.5$: $\sigma(0)=0.5$, nothing moves and $J=0.6137$ throughout.
4. From the other two starts:

| sweep | $q_1,q_2$ from 0.55 | $J$ | $q_1,q_2$ from 0.45 |
|---|---|---|---|
| 0 | 0.55, 0.55 | 0.6037 | 0.45, 0.45 |
| 1 | 0.5987, 0.6877 | 0.5573 | 0.4013, 0.3123 |
| 2 | 0.8178, 0.9271 | 0.1783 | 0.1822, 0.0729 |
| 3 | 0.9682, 0.9769 | −0.0371 | 0.0318, 0.0231 |
| 4 | 0.9784, 0.9787 | −0.03934 | 0.0216, 0.0213 |
| 5 | 0.9787, 0.9788 | −0.03934 | 0.0213, 0.0212 |

5. The two runs mirror each other and have the same $J$. Each settles on one of the two likely assignments, $11$ or $00$. The point $0.5$ is stationary too, but it is a saddle with a much larger $J$. The true marginals are $P(x_i=1)=0.5$.

:::
