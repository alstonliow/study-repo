::: {.problem #prob-mit6441ps-1-q2 origin="external" source="mit6441ps-1-q2"}
Let $\mathcal N(m,\Sigma)$ be the Gaussian distribution on $\mathbb R^n$ with mean $m\in\mathbb R^n$ and covariance matrix $\Sigma$.

1. Under what conditions on $m_0,\Sigma_0,m_1,\Sigma_1$ is $D\bigl(\mathcal N(m_1,\Sigma_1)\,\|\,\mathcal N(m_0,\Sigma_0)\bigr)<\infty$?
2. Compute $D\bigl(\mathcal N(m,\Sigma)\,\|\,\mathcal N(0,I_n)\bigr)$, where $I_n$ is the $n\times n$ identity matrix.
3. Compute $D\bigl(\mathcal N(m_1,\Sigma_1)\,\|\,\mathcal N(m_0,\Sigma_0)\bigr)$ for a non-singular $\Sigma_0$. (Hint: think how Gaussian distribution changes under shifts $x\mapsto x+a$ and non-singular linear transformations $x\mapsto Ax$. Apply data-processing to reduce to previous case.)
:::

::: {.problem #prob-mit6441ps-1-q3 origin="external" source="mit6441ps-1-q3"}
Recall that $d(p\,\|\,q)=D(\mathrm{Bern}(p)\,\|\,\mathrm{Bern}(q))$ denotes the binary divergence function: $d(p\,\|\,q)=p\log\frac pq+(1-p)\log\frac{1-p}{1-q}$.

1. Prove for all $p,q\in[0,1]$
$$d(p\,\|\,q)\ge2(p-q)^2\log e .$$
Note: Proof by drawing is NOT accepted.
2. Apply data processing inequality to prove the Pinsker–Csiszár inequality:
$$\mathrm{TV}(P,Q)\le\sqrt{\frac1{2\log e}D(P\,\|\,Q)},$$
where $\mathrm{TV}(P,Q)$ is the total variation distance between probability distribution $P$ and $Q$: $\mathrm{TV}(P,Q)\triangleq\sup_E\bigl(P[E]-Q[E]\bigr)$, with the supremum taken over all events $E$.
:::
