<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs285hw-1-q1" status="draft"}
**1.** The assumption bounds only an average, so put $\varepsilon_t=\mathbb E_{p_{\pi^*}(s_t)}\pi_\theta(a_t\ne\pi^*(s_t)\mid s_t)$, with $\sum_{t=1}^T\varepsilon_t\le T\varepsilon$.

1. Run $\pi_\theta$ and let $G_t$ be the event that it agrees with the expert at steps $1,\dots,t-1$. Along such histories the probability of reaching $s_i$ and still agreeing is at most $p_{\pi^*}(s_i)$.

2. So the probability that the first disagreement is at step $i$ is at most $\sum_{s_i}p_{\pi^*}(s_i)\,\pi_\theta(a_i\ne\pi^*(s_i)\mid s_i)=\varepsilon_i$.

3. Hence $\Pr(G_t^c)\le\sum_{i<t}\varepsilon_i\le T\varepsilon$.

4. Split $p_{\pi_\theta}(s_t)=P_\theta(s_t,G_t)+P_\theta(s_t,G_t^c)$, where $P_\theta(s_t,G_t)\le p_{\pi^*}(s_t)$. By the triangle inequality,
$$\begin{aligned}
\sum_{s_t}\big\lvert p_{\pi_\theta}(s_t)-p_{\pi^*}(s_t)\big\rvert
&\le\sum_{s_t}\big(p_{\pi^*}(s_t)-P_\theta(s_t,G_t)\big)+\sum_{s_t}P_\theta(s_t,G_t^c)\\
&=2\Pr(G_t^c)\le2T\varepsilon .
\end{aligned}$$

**2.** In general
$$J(\pi^*)-J(\pi_\theta)=\sum_{t=1}^T\sum_{s_t}\big(p_{\pi^*}(s_t)-p_{\pi_\theta}(s_t)\big)\,r(s_t).$$

**(a)** Only the term $t=T$ is left, so by part 1
$$J(\pi^*)-J(\pi_\theta)\le R_{\max}\sum_{s_T}\big\lvert p_{\pi^*}(s_T)-p_{\pi_\theta}(s_T)\big\rvert\le2R_{\max}T\varepsilon=O(T\varepsilon).$$

**(b)** Each of the $T$ terms is bounded in the same way, so
$$J(\pi^*)-J(\pi_\theta)\le\sum_{t=1}^T2R_{\max}T\varepsilon=2R_{\max}T^2\varepsilon=O(T^2\varepsilon).$$
:::
