---
title: "Network Over-Provisioning and Resource Augmentation"
sources: [cs364a-12]
requires: [cs/agt/price-of-anarchy/pigou-bound]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 12, in our own wording. The bound for M/M/1 networks is derived here in full (the lecture leaves it to the reader); the resource augmentation theorem follows the lecture's proof, with the picture replaced by a one-line inequality. -->

Arbitrary cost functions give unbounded price of anarchy (@exm-pigou), so any guarantee must restrict the class of costs, or compare equilibrium with a weaker benchmark. Both views justify over-provisioning a network.

::: {#def-mm1-cost .definition name="M/M/1 delay"}

An edge $e$ with capacity $u_e$ has the cost function

$$
c_e(x)=\begin{cases}\dfrac1{u_e-x}&x<u_e,\\ +\infty&x\ge u_e,\end{cases}
$$

the expected delay of an M/M/1 queue with arrival rate $x$ and service rate $u_e$. A network is *$\beta$-over-provisioned* ($0<\beta<1$) if an equilibrium flow has $f_e\le(1-\beta)u_e$ on every edge, that is, utilization at most $(1-\beta)\cdot100\%$.

:::

::: {#prp-over-provisioned-poa .proposition name="Price of anarchy of over-provisioned networks"}

In a $\beta$-over-provisioned selfish routing network with M/M/1 delays, the price of anarchy is at most

$$
\frac12\left(1+\sqrt{\frac1\beta}\right).
$$

:::

::: {.proof}

In the proof of @thm-pigou-bound the Pigou bound is only applied with $c=c_e$ and $r=f_e\le(1-\beta)u_e$, so it suffices to bound the ratio over such pairs. Scale so that $u=1$ and take $c(x)=1/(1-x)$ and $r\le1-\beta$.

1. The equilibrium cost is $r\,c(r)=r/(1-r)$.

2. The cost of sending $x$ units on the first edge is $g(x)=x/(1-x)+(r-x)/(1-r)$. Setting $g'(x)=1/(1-x)^2-1/(1-r)=0$ gives $1-x=s$ with $s=\sqrt{1-r}$, and then $g=2(1-s)/s$.

3. With $r=1-s^2$ the ratio is
$$
\frac{(1-s^2)/s^2}{2(1-s)/s}=\frac{1+s}{2s}=\frac12\left(1+\frac1s\right).
$$

4. It increases as $s$ decreases, i.e. as $r$ grows, and $r\le1-\beta$ means $s\ge\sqrt\beta$. The maximum is $\frac12(1+1/\sqrt\beta)$. $\square$

:::

::: {#exm-over-provisioning-numbers .example name="How much slack is enough"}

At utilization $90\%$ ($\beta=0.1$) the bound is $\tfrac12(1+\sqrt{10})\approx2.08$; at $50\%$ ($\beta=\tfrac12$) it is $\tfrac12(1+\sqrt2)\approx1.21$. The bound tends to $1$ as $\beta\to1$ and to $\infty$ as $\beta\to0$.

:::

::: {#fig-over-provisioning-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=5cm,y=1.6cm]
\draw[->] (0,0)--(1.05,0); \draw[->] (0,0)--(0,2.4);
\draw[emph] plot[domain=0.05:1,samples=40] (\x,{(1+1/sqrt(\x))/2});
\node[lab] at (1,-0.25) {$\beta$}; \node[lab] at (0,-0.25) {$0$};
\node[lab,anchor=east] at (0,1) {$1$}; \node[lab,anchor=east] at (0,2) {$2$};
\end{tikzpicture}
\end{center}
```

The bound $\frac12(1+1/\sqrt\beta)$ against the fraction $\beta$ of unused capacity.

:::

::: {#thm-resource-augmentation .theorem name="Resource augmentation (Roughgarden–Tardos)"}

For every selfish routing network with nonnegative, nondecreasing, continuous costs and every rate $r$, the cost of an equilibrium flow at rate $r$ is at most the cost of an optimal flow at rate $2r$.

:::

::: {.proof}

Let $f$ be an equilibrium flow at rate $r$, with common path cost $L$ on used paths, and $f^*$ an optimal flow at rate $2r$.

1. As in @thm-pigou-bound, with frozen costs $c_e(f_e)$: $\sum_Pf_P\,c_P(f)=rL$ while $\sum_Pf^*_P\,c_P(f)\ge2rL$.

2. It therefore suffices to show
$$
\sum_ef^*_e\,c_e(f^*_e)\ \ge\ \sum_ef^*_e\,c_e(f_e)-\sum_ef_e\,c_e(f_e),
$$
because the right side is at least $2rL-rL=rL=C(f)$.

3. Edge by edge this reads $f^*_e\,[c_e(f_e)-c_e(f^*_e)]\le f_e\,c_e(f_e)$. If $f^*_e\ge f_e$ the left side is $\le0$. If $f^*_e<f_e$, then $f^*_e<f_e$ and $c_e(f_e)-c_e(f^*_e)\le c_e(f_e)$ (costs are nonnegative), so the left side is at most $f_e\,c_e(f_e)$. $\square$

:::

::: {#rmk-over-provisioning-1}

Replacing each $c_e(x)$ by the faster $c_e(x/2)/2$ and comparing equal rates gives an equivalent statement; for M/M/1 edges this is doubling the capacity. So a modest speed-up of the network beats optimal centralised routing, which is the second justification for over-provisioning.

:::
