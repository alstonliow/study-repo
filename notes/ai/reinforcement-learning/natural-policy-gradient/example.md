<!-- Added 2027-01-01: our own numbers, computed by script. -->

::: {#exm-natural-policy-gradient-step .example name="One natural gradient step by conjugate gradients"}

*Problem:* The policy has two actions and $\pi(1\mid s)=1/(1+e^{-\theta^{\mathsf T}s})$ with $\theta=(0,0.5)$. The batch of four steps is below. Do one TRPO update (@def-trpo) with $\delta=0.01$, $c=0$, $\beta=0.8$.

*Solution:*

1. Here $\psi=(a-\pi(1\mid s))\,s$.

| step | $s$ | $a$ | $\hat A$ | $\pi(1\mid s)$ | $\psi$ |
|---|---|---|---|---|---|
| 1 | $(1,0)$ | 1 | 2 | 0.5 | $(0.5,\,0)$ |
| 2 | $(1,0)$ | 0 | $-1$ | 0.5 | $(-0.5,\,0)$ |
| 3 | $(1,1)$ | 1 | $-1$ | 0.6225 | $(0.3775,\,0.3775)$ |
| 4 | $(1,1)$ | 0 | 1 | 0.6225 | $(-0.6225,\,-0.6225)$ |

2. The gradient is the mean of $\hat A\,\psi$: $g=(0.125,\,-0.25)$.

3. $F$ is the mean over the four states of $p(1-p)\,ss^{\mathsf T}$ with $p=\pi(1\mid s)$, that is, the expectation over $a$ is taken exactly:

$$
F=\begin{bmatrix}0.2425&0.1175\\0.1175&0.1175\end{bmatrix}.
$$

4. Conjugate gradients from $x=0$, $r=p=g$:

| step | $p$ | $q=Fp$ | $\alpha$ |
|---|---|---|---|
| 1 | $(0.125,\,-0.25)$ | $(0.0009373,\,-0.01469)$ | 20.62 |
| 2 | $(0.128,\,0.008169)$ | $(0.032,\,0.016)$ | 3.302 |

| step | new $x$ | new $r$ |
|---|---|---|
| 1 | $(2.577,\,-5.155)$ | $(0.1057,\,0.05284)$ |
| 2 | $(3,\,-5.128)$ | $(0,\,0)$ |

In step 1 the ratio $r'^{\mathsf T}r'/r^{\mathsf T}r$ is $0.1787$.

5. $g^{\mathsf T}x=1.657=x^{\mathsf T}Fx$, so the factor is $\sqrt{0.02/1.657}=0.1099$ and $\Delta=(0.3296,\,-0.5634)$.

6. Line search. The old surrogate is the mean of $\hat A$, that is $0.25$.

| $j$ | $\theta'$ | surrogate | mean KL |
|---|---|---|---|
| 0 | $(0.3296,\,-0.06336)$ | 0.4324 | 0.01002 |
| 1 | $(0.2637,\,0.04932)$ | 0.396 | 0.006416 |

7. At $j=0$ the KL is just above $\delta=0.01$, so the step is rejected. At $j=1$ both tests pass, and $\theta=(0.2637,\,0.04932)$.

:::
