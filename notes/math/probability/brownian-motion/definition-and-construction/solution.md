<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-mit18s096finps-8-q2" status="draft"}
(a) $B(t)=B(s)+(B(t)-B(s))$ with the increment $N(0,t-s)$ and independent of $B(s)$. So $\mathbb E[B(t)\mid B(s)]=B(s)$ and $\mathbb V[B(t)\mid B(s)]=t-s$.

(b) $X(t)=\mu t+B(t)$ (taking unit variance), so $X(t)=X(s)+\mu(t-s)+(B(t)-B(s))$: $\mathbb E[X(t)\mid X(s)]=X(s)+\mu(t-s)$ and $\mathbb V[X(t)\mid X(s)]=t-s$.

(c) $\sigma(B(t)-B(s))\sim N(0,\sigma^2(t-s))$, and $Ee^{Z}=e^{v/2}$ for $Z\sim N(0,v)$, so the answer is $e^{\sigma^2(t-s)/2}$.
:::

::: {.solution for="prob-mit18s096finps-8-q6" status="draft"}
(i) $X_1(t),X_2(t)$ are independent $N(0,t)$, so for $t>0$
$$f_{Y(t)}(x_1,x_2)=\frac1{2\pi t}\,e^{-(x_1^2+x_2^2)/(2t)} .$$

(ii) In polar coordinates,
$$\mathbf P(Y(t)\in D_\rho)=\int_0^{2\pi}\!\!\int_0^\rho\frac1{2\pi t}e^{-r^2/(2t)}\,r\,dr\,d\theta=\Big[-e^{-r^2/(2t)}\Big]_0^\rho=1-e^{-\rho^2/(2t)} .$$
:::
