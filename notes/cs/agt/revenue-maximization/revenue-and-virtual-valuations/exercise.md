::: {.problem #prob-cs364ae-3-q20 origin="external" source="cs364ae-3-q20"}
Consider a single-item auction with two bidders with valuations drawn i.i.d. from the uniform distribution on $[0,1]$.

(a) Prove that the expected revenue obtained by the Vickrey auction (with no reserve) is $\frac13$.

(b) Prove that the expected revenue obtained by the Vickrey auction with reserve $\frac12$ is $\frac5{12}$.
:::

::: {.problem #prob-cs364ae-3-q21 origin="external" source="cs364ae-3-q21"}
Compute the virtual valuation function of the following distributions.

(a) The uniform distribution on $[0,a]$ with $a>0$.

(b) The exponential distribution with rate $\lambda>0$ (on $[0,\infty)$).

(c) The distribution given by $F(v)=1-\frac1{(v+1)^c}$ on $[0,\infty)$, where $c>0$ is some constant.

Which of these distributions are regular (meaning the virtual valuation function is strictly increasing)?
:::

::: {.problem #prob-cs364ae-3-q22 origin="external" source="cs364ae-3-q22"}
Consider the distribution in part (c) of the previous problem, with $c=1$. Argue that when bidder valuations are drawn from this distribution, it is not necessarily the case that the expected revenue of an auction equals its expected virtual surplus. To reconcile this observation with the main result from Lecture 5, identify which assumption from lecture is violated in this example.
:::

::: {.problem #prob-cs364ap-2-q7 origin="external" source="cs364ap-2-q7"}
This exercise derives an interesting interpretation of a virtual valuation $\varphi(v)=v-\frac{1-F(v)}{f(v)}$ and the regularity condition. Consider a strictly increasing distribution function $F$ with a strictly positive density $f$ on the interval $[0,v_{\max}]$ (with $v_{\max}<+\infty$).

For $q\in[0,1]$, define $V(q)=F^{-1}(1-q)$ as the posted price resulting in a probability $q$ of a sale (for a single bidder with valuation drawn from $F$). Define $R(q)=q\cdot V(q)$ as the expected revenue obtained when (for a single bidder) the probability of a sale is $q$. The function $R(q)$, for $q\in[0,1]$, is often called the "revenue curve" of a distribution $F$. Note that $R(0)=R(1)=0$.

(a) What is the revenue curve for the uniform distribution on $[0,1]$?

(b) Prove that the slope of the revenue curve at $q$ (i.e., $R'(q)$) is precisely $\varphi(V(q))$, where $\varphi$ is the virtual valuation function for $F$.

(c) Prove that a distribution is regular if and only if its revenue curve is concave.

(d) Prove that, for a regular distribution, the median price $V(\frac12)$ is a $\frac12$-approximation of the optimal posted price. That is, prove that $R(\frac12)\ge\frac12\cdot\max_{q\in[0,1]}R(q)$.

[Hint: use (c).]
:::
