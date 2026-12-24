---
title: "Variational Inference and Mean Field"
sources: [cs228-7]
requires: [ai/graphical-models/markov-random-fields, math/statistics/point-estimation/kl-divergence-and-likelihood]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Variational inference", in our own wording; the two-variable numbers are our own and were computed exactly in Python. -->

<!-- Repaired 2026-12-25 (learning path, AI stage 4): positivity condition, algorithm, a case with two solutions. Numbers are our own, computed by a script. -->

Sampling is exact in the limit but slow, and one never knows when to stop. Variational inference instead searches a tractable family $\mathcal Q$ for the $q$ closest to the intractable $p$, so that convergence is visible and the problem is an optimisation one.

::: {#def-vi-objective .definition name="Variational objective"}

Let $p=\tilde p/Z$ with $\tilde p(x)=\prod_k\phi_k(x_k)$ a product of factors and $Z$ unknown. For a distribution $q$ set
$$
J(q)=\sum_xq(x)\log\frac{q(x)}{\tilde p(x)},
$$
which can be evaluated without $Z$. Its negative $-J(q)=\mathbb E_q[\log\tilde p(x)-\log q(x)]$ is the *evidence lower bound* (ELBO, @def-elbo).

:::

::: {#prp-vi-bound .proposition name="The bound on $\log Z$"}

$J(q)=\mathrm{KL}(q\Vert p)-\log Z$, so $\log Z=-J(q)+\mathrm{KL}(q\Vert p)\ge-J(q)$ with equality iff $q=p$.

:::

::: {.proof}

1. $\log\frac{q}{\tilde p}=\log\frac{q}{p}+\log\frac{p}{\tilde p}=\log\frac qp-\log Z$.
2. Averaging over $q$ gives $J(q)=\mathrm{KL}(q\Vert p)-\log Z$.
3. KL divergence is non-negative and zero only for $q=p$.

:::

Maximising the ELBO therefore squeezes $\mathrm{KL}(q\Vert p)$ between $-J(q)$ and $\log Z$. When $p(x,e)$ is a directed model with evidence $e$, $Z=p(e)$ and the ELBO bounds the log-likelihood of the evidence.

## Which KL

$\mathrm{KL}(q\Vert p)$ needs expectations under $q$, which we can compute; $\mathrm{KL}(p\Vert q)$ needs expectations under $p$, which we cannot. The choice also shapes the answer when $\mathcal Q$ does not contain $p$: $\mathrm{KL}(q\Vert p)$ is infinite if $q(x)>0=p(x)$, so $q$ is forced to avoid regions where $p$ vanishes and tends to underestimate the support (it locks on to one mode); $\mathrm{KL}(p\Vert q)$ is infinite if $p(x)>0=q(x)$, so $q$ covers all of $p$'s support and tends to overestimate it.

## Mean field

::: {#def-mean-field .definition name="Mean-field inference"}

*Mean field* takes $\mathcal Q$ to be the fully factorised distributions $q(x)=\prod_iq_i(x_i)$ and minimises $J(q)$ by coordinate descent: sweeping over $j$, replace $q_j$ by the minimiser of $J$ with all other $q_i$ fixed.

:::

For a factorised $q$ the sum over all $x$ in $J$ splits into small sums, with $0\log0=0$:

$$
\begin{aligned}
J(q)={}&\sum_i\sum_vq_i(v)\log q_i(v)\\
&-\sum_k\mathbb E_q\bigl[\log\phi_k(x_k)\bigr],
\end{aligned}
$$

where the expectation of $\log\phi_k$ runs only over the variables of factor $k$.

::: {#thm-mean-field-update .theorem name="The mean-field coordinate update"}

Let $\tilde p(x)>0$ for all $x$. With $q_{-j}=\prod_{i\ne j}q_i$ fixed, $J$ is minimised over $q_j$ by
$$
q_j(x_j)\ \propto\ \exp\bigl(\mathbb E_{q_{-j}}[\log\tilde p(x)]\bigr).
$$
Only the factors containing $x_j$ matter, so the expectation is over the Markov blanket of $x_j$.

:::

::: {.proof}

1. Write $J(q)=\sum_iE_{q_i}[\log q_i]-\mathbb E_q[\log\tilde p]$, using $\log q=\sum_i\log q_i$.
2. Terms with $i\ne j$ do not involve $q_j$. The remaining part is $\sum_{x_j}q_j(x_j)\log q_j(x_j)-\sum_{x_j}q_j(x_j)g(x_j)$ with $g(x_j)=\mathbb E_{q_{-j}}[\log\tilde p(x_j,x_{-j})]$.
3. Define $r(x_j)=e^{g(x_j)}/\sum e^{g}$. Then this part equals $\mathrm{KL}(q_j\Vert r)-\log\sum_{x_j}e^{g(x_j)}$.
4. The second term does not depend on $q_j$, and $\mathrm{KL}\ge0$ vanishes only at $q_j=r$.
5. Factors without $x_j$ give a $g$-term constant in $x_j$ and cancel in the normalisation.

:::

The condition $\tilde p>0$ matters: for $\tilde p(x_1,x_2)=\mathbf 1[x_1=x_2]$ and uniform $q_2$, both values of $x_1$ get $\mathbb E[\log\tilde p]=-\infty$, and the formula gives $0/0$.

```{=latex}
\begin{algorithm}
\caption{Mean-field coordinate ascent}
\begin{algorithmic}
\INPUT factors $\phi_k>0$, initial $q_1,\dots,q_n$, tolerance $\tau$
\OUTPUT $q_1,\dots,q_n$
\REPEAT
    \STATE $J_{\mathrm{old}}\gets J(q)$
    \FOR{$j=1,\dots,n$}
        \FOR{each value $v$ of $x_j$}
            \STATE $g(v)\gets\sum_{k\ni j}\mathbb E_{q_{-j}}\bigl[\log\phi_k(x_k)\bigr]$ at $x_j=v$
        \ENDFOR
        \STATE $q_j(v)\gets\exp\bigl(g(v)-\max_{v'}g(v')\bigr)$
        \STATE divide $q_j$ by its sum
    \ENDFOR
\UNTIL{$J_{\mathrm{old}}-J(q)<\tau$}
\RETURN $q$
\end{algorithmic}
\end{algorithm}
```

Subtracting the maximum before $\exp$ prevents overflow. *Evidence* is handled by fixing the observed variables in every factor and giving them no $q_j$. No update increases $J$, and $J\ge-\log Z$, so $J$ converges. The limit of the $q$ is a stationary point of $J$ (stated here without proof), which need not be a minimum: see @exm-mean-field-inference-two-starts. If the Markov blanket of $x_j$ has $N$ variables with $K$ values and there are $F$ factors, one update costs $O(KFK^N)$. The $q_j$ approximate the marginals and are not equal to them.

::: {#exm-mean-field-pair .example name="Two coupled bits"}

Let $p(x_1,x_2)\propto\exp(2x_1x_2-x_1-x_2)$ on $\{0,1\}^2$, with $Z=2.736$ and probabilities $0.366,0.134,0.134,0.366$ for $00,01,10,11$ (rounded). The update is $q_1(1)=\sigma(-1+2q_2(1))$ with $\sigma$ the logistic function, and symmetrically for $q_2$; its fixed point is $q_1(1)=q_2(1)=\tfrac12$, equal to the true marginals. But $q(1,1)=\tfrac14$ while $p(1,1)=0.366$: independence forgets the correlation. The bound is $-J(q)=0.886$ against $\log Z=1.006$, and the gap $0.120$ is $\mathrm{KL}(q\Vert p)$.

:::

::: {#fig-mean-field-inference-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,1.2) {$x_1$}; \node[small vertex] (b) at (1.6,1.2) {$x_2$}; \node[small vertex] (c) at (0.8,0) {$x_3$};
\draw (a) -- (b); \draw (b) -- (c); \draw (a) -- (c);
\draw[->] (2.5,0.7) -- node[lab,above] {mean field} (4.5,0.7);
\node[small vertex] (a2) at (5.2,1.2) {$x_1$}; \node[small vertex] (b2) at (6.8,1.2) {$x_2$}; \node[small vertex] (c2) at (6,0) {$x_3$};
\end{tikzpicture}
\end{center}
```

Mean field replaces a coupled model by independent variables; each $q_i$ is updated using only the current beliefs of its neighbours.

:::
