<!-- Own example (source key eecs126-6, in note.md). -->

::: {#exm-mm1-queue .example name="The M/M/1 queue"}
Customers arrive as a Poisson process of rate $\lambda$ and one server serves them in order, each service taking an independent $\operatorname{Exp}(\mu)$ time. The number in the system is a CTMC on $\{0,1,2,\dots\}$ with $q(n,n+1)=\lambda$ and $q(n,n-1)=\mu$ for $n\ge1$. Balance across the cut between $n$ and $n+1$ gives $\pi(n)\lambda=\pi(n+1)\mu$, so with $\rho=\lambda/\mu<1$
$$\pi(n)=(1-\rho)\rho^n,\qquad E[\text{number in system}]=\frac{\rho}{1-\rho}.$$
With $\lambda=1$ and $\mu=2$ the server is idle half the time and the mean number in the system is $1$. If $\rho\ge1$ there is no stationary distribution: the queue grows without bound.
:::
