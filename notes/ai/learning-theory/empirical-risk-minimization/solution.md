<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs229hw-2-q5" status="draft"}
**(a)** Fix $\gamma>0$ and call $h\in\mathcal H$ *bad* if $\varepsilon(h)>\gamma$.

1. A fixed bad $h$ is right on one random example with probability $1-\varepsilon(h)<1-\gamma$. The $m$ examples are independent, so
$$P\big(h\text{ makes no mistake}\big)=(1-\varepsilon(h))^m\le(1-\gamma)^m\le e^{-\gamma m}.$$

2. There are at most $k$ bad hypotheses, so by the union bound (@thm-union-bound)
$$P\big(\text{some bad }h\text{ makes no mistake}\big)\le k\,e^{-\gamma m}.$$

3. $\hat h$ makes no mistake on the training data, so $\varepsilon(\hat h)>\gamma$ can happen only in that event: $P(\varepsilon(\hat h)>\gamma)\le k\,e^{-\gamma m}$.

4. Choose $\gamma$ with $k\,e^{-\gamma m}=\delta$, that is $\gamma=\frac1m\log\frac k\delta$. With probability at least $1-\delta$,
$$\varepsilon(\hat h)\le\frac1m\log\frac k\delta .$$

**(b)** The bound is at most $\gamma$ exactly when
$$m\ge f(k,\gamma,\delta)=\frac1\gamma\log\frac k\delta .$$

So the number of examples grows like $1/\gamma$, not $1/\gamma^2$ as in @cor-erm-finite. For $k=1000$, $\delta=0.05$, $\gamma=0.05$ this asks for $199$ examples instead of $2120$ (@exm-erm-sample-size).
:::

::: {.solution for="prob-cs229hw-3-q1" status="draft"}
**(a)**

1. $\hat h_i$ is computed from $S_{\text{train}}$ alone, which is independent of $S_{\text{cv}}$. So for a given $S_{\text{train}}$ it is a fixed classifier, and $\hat\varepsilon_{S_{\text{cv}}}(\hat h_i)$ is the mean of $\beta m$ independent indicators with mean $\varepsilon(\hat h_i)$.

2. By Hoeffding's inequality (@thm-hoeffding-inequality),
$$P\Big(\big\lvert\varepsilon(\hat h_i)-\hat\varepsilon_{S_{\text{cv}}}(\hat h_i)\big\rvert>\gamma\Big)\le2e^{-2\gamma^2\beta m}.$$

3. By the union bound over the $k$ hypotheses, the probability that this happens for some $i$ is at most $2k\,e^{-2\gamma^2\beta m}$. It equals $\delta/2$ for
$$\gamma=\sqrt{\frac{1}{2\beta m}\log\frac{4k}{\delta}},$$
which gives the claim (for every $S_{\text{train}}$, hence also overall).

**(b)** On the event of (a), for every $i$,
$$\begin{aligned}
\varepsilon(\hat h)&\le\hat\varepsilon_{S_{\text{cv}}}(\hat h)+\gamma\\
&\le\hat\varepsilon_{S_{\text{cv}}}(\hat h_i)+\gamma\\
&\le\varepsilon(\hat h_i)+2\gamma,
\end{aligned}$$
the middle step because $\hat h$ minimises the cross-validation error. Since $2\gamma=\sqrt{\frac{2}{\beta m}\log\frac{4k}{\delta}}$, taking the minimum over $i$ gives the claim.

**(c)**

1. Let $i^\star$ be the index that minimises $\varepsilon(h_i^\star)+\sqrt{\frac{2}{(1-\beta)m}\log\frac{4\lvert\mathcal H_i\rvert}{\delta}}$. It depends on no data, so it is a fixed index. (Applying the bound for one class to the class of $j=\arg\min_i\varepsilon(\hat h_i)$, which depends on the data, would not be allowed without a further union bound.)

2. Apply @cor-erm-finite to the class $\mathcal H_{i^\star}$ with $(1-\beta)m$ examples and failure probability $\delta/2$: with probability at least $1-\delta/2$,
$$\begin{aligned}
\varepsilon(\hat h_{i^\star})&\le\varepsilon(h_{i^\star}^\star)+2\sqrt{\frac{1}{2(1-\beta)m}\log\frac{4\lvert\mathcal H_{i^\star}\rvert}{\delta}}\\
&=\varepsilon(h_{i^\star}^\star)+\sqrt{\frac{2}{(1-\beta)m}\log\frac{4\lvert\mathcal H_{i^\star}\rvert}{\delta}}.
\end{aligned}$$

3. This event and that of (a) hold together with probability at least $1-\delta$. Then by (b) $\varepsilon(\hat h)\le\varepsilon(\hat h_{i^\star})+\sqrt{\frac{2}{\beta m}\log\frac{4k}{\delta}}$, and step 2 with the choice of $i^\star$ gives
$$\varepsilon(\hat h)\le\min_{i}\left(\varepsilon(h_i^\star)+\sqrt{\frac{2}{(1-\beta)m}\log\frac{4\lvert\mathcal H_i\rvert}{\delta}}\right)+\sqrt{\frac{2}{\beta m}\log\frac{4k}{\delta}} .$$
:::
