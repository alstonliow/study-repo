---
title: "The Second Moment Method"
sources: [mit18226-4]
requires: [math/combinatorics/probabilistic-method/first-moment-method, math/probability/limit-theorems/random-graphs]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 4, Sections 4.1 and 4.2, in our own wording; proofs written out in steps. -->
<!-- The basic first and second moment lemma for integer-valued variables is already lem-second-moment-method (random-graphs, EECS126). This note adds the variance bookkeeping Δ* for sums of indicators and the triangle and K4 thresholds; it does not replace that lemma. -->

For a random variable $X$ with mean $\mu$ and variance $\sigma^2$, Chebyshev's inequality (@thm-chebyshev-s-inequality) gives $\Pr(|X-\mu|\ge\lambda\sigma)\le\lambda^{-2}$. Asymptotic statements below concern a sequence $X_n$, and "with high probability" (whp) means with probability $1-o(1)$ as $n\to\infty$.

::: {#cor-nonexistence-chebyshev .corollary name="Probability of non-existence"}

For any random variable $X$ with $E[X]\ne0$, $\Pr(X=0)\le\operatorname{Var}X/(E[X])^2$. Consequently, if $E[X_n]>0$ and $\operatorname{Var}X_n=o(E[X_n]^2)$, then whp $X_n>0$ and $X_n\sim E[X_n]$.

:::

::: {.proof}

1. If $X=0$ then $|X-\mu|=|\mu|$, so $\Pr(X=0)\le\Pr(|X-\mu|\ge|\mu|)\le\operatorname{Var}X/\mu^2$.

2. For the second claim, Chebyshev gives $\Pr(|X_n-\mu_n|>\delta\mu_n)\le\sigma_n^2/(\delta^2\mu_n^2)\to0$ for every fixed $\delta>0$; this includes $X_n>0$. $\blacksquare$

:::

::: {#def-dependency-delta .definition name="Few dependencies: $\Delta^*$"}

Let $X=X_1+\dots+X_m$ where $X_i$ is the indicator of an event $A_i$. Write $i\sim j$ if $i\ne j$ and $A_i,A_j$ are not independent, and put
$$
\Delta^*=\max_i\sum_{j:\,j\sim i}\Pr(A_j\mid A_i).
$$

:::

::: {#lem-delta-variance .lemma name="Variance bound from $\Delta^*$"}

In the setting of @def-dependency-delta, $\operatorname{Var}X\le E[X]+E[X]\,\Delta^*$. Hence if $E[X]\to\infty$ and $\Delta^*=o(E[X])$, then $X>0$ and $X\sim E[X]$ whp.

:::

::: {.proof}

1. By bilinearity, $\operatorname{Var}X=\sum_{i,j}\operatorname{Cov}[X_i,X_j]$. Independent pairs contribute $0$, and $\operatorname{Cov}[X_i,X_j]\le E[X_iX_j]=\Pr(A_iA_j)$.

2. The diagonal terms give $\sum_i\operatorname{Var}X_i\le\sum_i\Pr(A_i)=E[X]$.

3. The dependent pairs give $\sum_i\Pr(A_i)\sum_{j\sim i}\Pr(A_j\mid A_i)\le E[X]\,\Delta^*$.

4. If $\Delta^*=o(E[X])$ and $E[X]\to\infty$ then $\operatorname{Var}X=o(E[X]^2)$, and @cor-nonexistence-chebyshev applies. $\blacksquare$

:::

::: {#thm-triangle-threshold .theorem name="Triangles in $G(n,p)$"}

If $np\to0$ then $G(n,p)$ is triangle-free whp; if $np\to\infty$ it contains a triangle whp. So $1/n$ is a threshold for containing a triangle.

:::

::: {.proof}

1. Let $X$ count triangles. Then $E[X]=\binom n3p^3\asymp n^3p^3$.

2. If $np\to0$, $E[X]\to0$ and $\Pr(X\ge1)\le E[X]\to0$ by Markov's inequality.

3. If $np\to\infty$, then $E[X]\to\infty$. For $3$-sets $T_1,T_2$ let $X_T$ be the indicator that $T$ is a triangle. If $|T_1\cap T_2|\le1$ the indicators depend on disjoint edge sets, so the covariance is $0$. If $|T_1\cap T_2|=2$ they share one edge and $\operatorname{Cov}\le p^5$. If $T_1=T_2$ the covariance is $p^3-p^6\le p^3$.

4. There are $O(n^3)$ equal pairs and $O(n^4)$ pairs sharing one edge, so $\operatorname{Var}X\lesssim n^3p^3+n^4p^5=o(n^6p^6)$ since $np\to\infty$. By @cor-nonexistence-chebyshev, $X>0$ whp. $\blacksquare$

:::

::: {#thm-k4-threshold .theorem name="The threshold for $K_4$"}

The threshold for $G(n,p)$ to contain $K_4$ is $n^{-2/3}$.

:::

::: {.proof}

1. Let $X$ count copies of $K_4$; $E[X]=\binom n4p^6\asymp n^4p^6$. If $p\ll n^{-2/3}$ then $E[X]\to0$ and $X=0$ whp by Markov.

2. Let $p\gg n^{-2/3}$, so $E[X]\to\infty$. Let $A_S$ be the event that the $4$-set $S$ spans a clique. Then $A_S\sim A_{S'}$ iff $|S\cap S'|\ge2$.

3. For $S'$ sharing exactly $2$ vertices with $S$ ($O(n^2)$ choices) we have $\Pr(A_{S'}\mid A_S)=p^5$, since five new edges are needed. For $S'$ sharing exactly $3$ vertices ($4(n-4)$ choices) it is $p^3$.

4. So $\Delta^*\lesssim n^2p^5+np^3\ll n^4p^6\asymp E[X]$, and @lem-delta-variance gives $X>0$ whp. $\blacksquare$

:::

::: {#rmk-second-moment-method-1 .remark name="Poisson and normal limits; better tails"}

If $np\to c>0$, the number of triangles converges in distribution to a Poisson variable with mean $c^3/6$, so $\Pr(\text{triangle})\to1-e^{-c^3/6}$; this is the method of moments (homework in the course). When $np\to\infty$ the triangle count is asymptotically normal (Ruciński 1988). Chebyshev tails are only polynomial; later chapters improve them with martingale and Janson inequalities.

:::

::: {#fig-second-moment-method-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {}; \node[small vertex] (b) at (1.6,0) {};
\node[small vertex] (c) at (0.8,1.3) {}; \node[small vertex] (d) at (2.4,1.3) {};
\draw[hl] (a)--(b)--(c)--(a);
\draw[faint] (b)--(d); \draw[faint] (c)--(d);
\end{tikzpicture}
\end{center}
```

Two triangles sharing the edge $bc$ are dependent. The covariance of their indicators is at most $p^5$, which gives the term $n^4p^5$ in the variance.

:::
