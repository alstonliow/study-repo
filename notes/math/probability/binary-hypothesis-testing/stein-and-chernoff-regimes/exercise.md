::: {.problem #prob-mit6441ps-6-q1 origin="external" source="mit6441ps-6-q1"}
Consider a binary hypothesis testing problem:
$$H_0:\ X_1,\dots,X_n\text{ -- i.i.d. with }X_j\sim P_0\tag{1}$$
$$H_1:\ X_1,\dots,X_n\text{ -- i.i.d. with }X_j\sim P_1\tag{2}$$
For $n=1$ the hypothesis testing region
$$\mathcal R(P_0,P_1)\triangleq\bigcup_{P_{Z\mid X_1}}\bigl(\mathbb P_0[Z=0],\mathbb P_1[Z=0]\bigr)$$
is shown on Fig. 1. Thus, if one wants reliability $\alpha\triangleq\pi_{0\mid0}=0.99$ then the smallest probability of error $\beta\triangleq\pi_{0\mid1}$ is $\approx0.993$. By taking more observations (i.e., $n\gg1$) the quality of the test can be dramatically improved. Estimate minimal $n$ required to achieve
$$\pi_{0\mid0}\ge0.99\tag{3}$$
$$\pi_{0\mid1}\le10^{-40}.\tag{4}$$
Describe behavior of the region $\mathcal R(P_0^n,P_1^n)$ as $n\to\infty$.

*Note (these notes):* Fig. 1 of the handout, which shows the region for the single-observation problem, is not part of the downloaded file; the exercise cannot be completed without it.
:::

::: {.problem #prob-mit6441ps-6-q6 origin="external" source="mit6441ps-6-q6"}
We have shown in class that for testing iid products and any fixed $\epsilon\in(0,1)$:
$$\log\beta_{1-\epsilon}(P^n,Q^n)=-nD(P\,\|\,Q)+o(n),\qquad n\to\infty,$$
which is equivalent to Stein's lemma. Show furthermore that assuming $V(P\,\|\,Q)<\infty$ we have
$$\log\beta_{1-\epsilon}(P^n,Q^n)=-nD(P\,\|\,Q)+\sqrt{nV(P\,\|\,Q)}\,Q^{-1}(\epsilon)+o(\sqrt n),$$
where $Q^{-1}(\cdot)$ is the functional inverse of $Q(x)=\int_x^\infty\frac1{\sqrt{2\pi}}e^{-t^2/2}dt$ and $V(P\,\|\,Q)\triangleq\mathrm{Var}_P\bigl[\log\frac{dP}{dQ}\bigr]$.
:::
