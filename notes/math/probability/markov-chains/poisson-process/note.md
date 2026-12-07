---
title: "The Poisson Process"
sources: [eecs126hw-8, eecs126d-7, eecs126d-8]
requires: [math/probability/joint-distributions/joint-distributions, math/probability/distributions/poisson-distribution]
aliases: [math/probability/random-processes/poisson-process]   # old ids (moved)
status: draft
---

<!-- Sources: UC Berkeley EECS 126 Fall 2021, Homework 8 and Discussions 7-8 (eecs126hw-8, eecs126d-7, eecs126d-8), own wording; proofs in steps; reviewed 2026-12-07 (remarks to prose, one figure, examples in example.md). -->

Arrivals that happen "completely at random in time" (calls, packets, radioactive decays) are modelled by the Poisson process.

::: {#def-poisson-process .definition name="Poisson process"}

Let $S_1,S_2,\dots$ be independent $\operatorname{Exp}(\lambda)$ random variables and $T_n=S_1+\dots+S_n$. The counting process
$$N(t)=\max\{n\ge0:T_n\le t\},\qquad t\ge0,$$
is a *Poisson process of rate $\lambda$*. The $T_n$ are the *arrival times* and the $S_n$ the *interarrival times*.

:::

::: {#thm-poisson-process-counts .theorem name="Counts of a Poisson process"}

For a Poisson process of rate $\lambda$:

1. $T_n$ has the Erlang (gamma) density $f_{T_n}(t)=\lambda^nt^{n-1}e^{-\lambda t}/(n-1)!$ for $t>0$;
2. $N(t)\sim\operatorname{Poisson}(\lambda t)$;
3. for $0\le t_0<t_1<\dots<t_k$, the increments $N(t_1)-N(t_0),\dots,N(t_k)-N(t_{k-1})$ are independent, with $N(t_j)-N(t_{j-1})\sim\operatorname{Poisson}(\lambda(t_j-t_{j-1}))$.

:::

::: {.proof}

1. By induction on $n$. For $n=1$ it is the exponential density. If it holds for $n$, the density of $T_{n+1}=T_n+S_{n+1}$ is the convolution
   $$\int_0^t\frac{\lambda^ns^{n-1}e^{-\lambda s}}{(n-1)!}\,\lambda e^{-\lambda(t-s)}\,ds=\frac{\lambda^{n+1}e^{-\lambda t}}{(n-1)!}\int_0^ts^{n-1}\,ds=\frac{\lambda^{n+1}t^ne^{-\lambda t}}{n!}.$$

2. $N(t)=n$ means $T_n\le t<T_n+S_{n+1}$. Conditioning on $T_n=s$ and using independence of $S_{n+1}$,
   $$\Pr(N(t)=n)=\int_0^tf_{T_n}(s)e^{-\lambda(t-s)}\,ds=\frac{\lambda^ne^{-\lambda t}}{(n-1)!}\int_0^ts^{n-1}\,ds=e^{-\lambda t}\frac{(\lambda t)^n}{n!}.$$

3. By memorylessness (@def-exponential-distribution), at time $t_1$ the time to the next arrival is again $\operatorname{Exp}(\lambda)$ and independent of the past, and later interarrival times are fresh. So the process after $t_1$, shifted, is a new Poisson process independent of $N$ on $[0,t_1]$; apply step 2 to each interval and repeat.

:::

::: {#fig-poisson-process-4}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (6.6,0) node[lab, right] {$t$};
\draw[->] (0,0) -- (0,2.9) node[lab, above] {$N(t)$};
\draw[emph] (0.000,0.000) -- (1.551,0.000) -- (1.551,0.300) -- (2.733,0.300) -- (2.733,0.600) -- (3.187,0.600) -- (3.187,0.900) -- (3.437,0.900) -- (3.437,1.200) -- (4.034,1.200) -- (4.034,1.500) -- (4.466,1.500) -- (4.466,1.800) -- (5.743,1.800) -- (5.743,2.100) -- (5.943,2.100);
\draw[hl, dashed] (0,0) -- (6,2.16);
\node[tick, text=accent] at (5.6,2.5) {$\lambda t$};
\end{tikzpicture}
\end{center}
```

The counting path $N(t)$ of a Poisson process of rate $\lambda=1.2$: it jumps by $1$ at each arrival, and $N(t)\sim\operatorname{Poisson}(\lambda t)$ grows along the line $\lambda t$ on average.

:::

::: {#thm-poisson-merging-splitting .theorem name="Merging and splitting"}

1. *Merging.* If $N_1$ and $N_2$ are independent Poisson processes of rates $\lambda_1,\lambda_2$, then $N_1+N_2$ is a Poisson process of rate $\lambda_1+\lambda_2$, and each arrival comes from $N_1$ with probability $\lambda_1/(\lambda_1+\lambda_2)$, independently of everything else.
2. *Splitting.* If each arrival of a Poisson process of rate $\lambda$ is marked type 1 with probability $p$ and type 2 otherwise, independently, then the type-1 and type-2 arrivals form *independent* Poisson processes of rates $\lambda p$ and $\lambda(1-p)$.

:::

::: {.proof}

1. After any arrival of the merged process, both component processes restart afresh (memorylessness), so the time to the next merged arrival is the minimum of independent $\operatorname{Exp}(\lambda_1)$ and $\operatorname{Exp}(\lambda_2)$ variables. By @prp-min-of-exponentials it is $\operatorname{Exp}(\lambda_1+\lambda_2)$ and comes from $N_1$ with probability $\lambda_1/(\lambda_1+\lambda_2)$, independently of its length. Successive gaps are therefore i.i.d. exponential.

2. For splitting, it is enough to check increments over one interval of length $t$ (independence over disjoint intervals is inherited). Given $N(t)=n$, the number of type-1 arrivals is $\operatorname{Bin}(n,p)$, so
   $$\Pr(N_1=a,N_2=b)=e^{-\lambda t}\frac{(\lambda t)^{a+b}}{(a+b)!}\binom{a+b}{a}p^a(1-p)^b=e^{-\lambda pt}\frac{(\lambda pt)^a}{a!}\cdot e^{-\lambda(1-p)t}\frac{(\lambda(1-p)t)^b}{b!}.$$

3. The joint probability factorises into two Poisson probabilities, so the counts are independent Poisson variables with the stated means.

:::

::: {#thm-poisson-arrivals-uniform .theorem name="Arrivals given the count"}

Given $N(t)=n$, the arrival times $T_1<\dots<T_n$ have the same joint distribution as the sorted values of $n$ independent uniform random variables on $[0,t]$.

:::

::: {.proof}

1. The interarrival times have joint density $\prod_{k=1}^{n+1}\lambda e^{-\lambda s_k}$. Changing variables to $t_k=s_1+\dots+s_k$ (Jacobian $1$, @thm-change-of-variables-density), $(T_1,\dots,T_{n+1})$ has density $\lambda^{n+1}e^{-\lambda t_{n+1}}$ on $0<t_1<\dots<t_{n+1}$.

2. The event $N(t)=n$ is $T_n\le t<T_{n+1}$. Integrating out $t_{n+1}>t$ gives density $\lambda^ne^{-\lambda t}$ for $(T_1,\dots,T_n)$ on $0<t_1<\dots<t_n\le t$, together with $N(t)=n$.

3. Dividing by $\Pr(N(t)=n)=e^{-\lambda t}(\lambda t)^n/n!$ gives the constant density $n!/t^n$ on the ordered region, which is the density of the order statistics of $n$ uniform points.

:::

Counts, merging and splitting for buses arriving at random are worked in @exm-poisson-process-bus.
