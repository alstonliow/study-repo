::: {.problem #prob-mit6441ps-6-q2 origin="external" source="mit6441ps-6-q2"}
Let $P$ be the uniform distribution on the interval $[0,1]$. Let $Q$ be the equal mixture of the uniform distribution on $[0,1/2]$ and the point mass at $1$.

1. Compute the region $\mathcal R(P,Q)$.
2. Explicitly describe the tests that achieve the optimal boundary $\beta_\alpha(P,Q)$.
:::

::: {.problem #prob-mit6441ps-6-q3 origin="external" source="mit6441ps-6-q3"}
Recall the total variation distance $\mathrm{TV}(P,Q)\triangleq\sup_E\bigl(P[E]-Q[E]\bigr)$.

1. Prove that
$$\mathrm{TV}(P,Q)=\sup_{0\le\alpha\le1}\bigl\{\alpha-\beta_\alpha(P,Q)\bigr\}.$$
Explain how to read the value $\mathrm{TV}(P,Q)$ from the region $\mathcal R(P,Q)$.
2. (Bayesian criteria) Fix a prior $\pi=(\pi_0,\pi_1)$ such that $\pi_0+\pi_1=1$ and $0<\pi_0<1$. Denote the optimal Bayesian (average) error probability by
$$P_e\triangleq\inf_{P_{Z\mid X^n}}\ \pi_0\pi_{1\mid0}+\pi_1\pi_{0\mid1}.$$
Prove that if $\pi=(\frac12,\frac12)$, then $P_e=\frac12\bigl(1-\mathrm{TV}(P,Q)\bigr)$. Find the optimal test.
3. Find the optimal test for general prior $\pi$ (not necessarily equiprobable).
4. Why is it always sufficient to focus on deterministic test in order to minimize the Bayesian error probability?
:::

::: {.problem #prob-mit6441ps-6-q4 origin="external" source="mit6441ps-6-q4"}
Function $\alpha\mapsto\beta_\alpha(P,Q)$ is monotone and thus by Lebesgue's theorem possesses a derivative $\beta_\alpha'\triangleq\frac d{d\alpha}\beta_\alpha(P,Q)$ almost everywhere on $[0,1]$. Prove
$$D(P\,\|\,Q)=-\int_0^1\log\beta_\alpha'\,d\alpha .$$
:::

::: {.problem #prob-mit6441ps-6-q5 origin="external" source="mit6441ps-6-q5"}
Let $P,Q$ be distributions such that for all $\alpha\in[0,1]$ we have
$$\beta_\alpha(P,Q)\triangleq\min_{P_{Z\mid X}:\,P[Z=0]\ge\alpha}Q[Z=0]=\alpha^2.$$
Find $\mathrm{TV}(P,Q)$, $D(P\,\|\,Q)$ and $D(Q\,\|\,P)$.
:::

::: {.problem #prob-mit6441ps-5-q4 origin="external" source="mit6441ps-5-q4"}
Let $P_0$ and $P_1$ be distributions on $\mathcal X$. Recall that the region of achievable pairs $(P_0[Z=0],P_1[Z=0])$ via randomized tests $P_{Z\mid X}\colon\mathcal X\to\{0,1\}$ is denoted
$$\mathcal R(P_0,P_1)\triangleq\bigcup_{P_{Z\mid X}}(P_0[Z=0],P_1[Z=0])\subseteq[0,1]^2.$$
Let also $P_{Y\mid X}\colon\mathcal X\to\mathcal Y$ be a random transformation, which carries $P_j$ to $Q_j$ according to $P_j\xrightarrow{P_{Y\mid X}}Q_j$, $j=0,1$. Compare the regions $\mathcal R(P_0,P_1)$ and $\mathcal R(Q_0,Q_1)$. What does this say about $\beta_\alpha(P_0,P_1)$ vs. $\beta_\alpha(Q_0,Q_1)$?

Comment: This is the most general form of data-processing, all the other ones (divergence, mutual information, $f$-divergence, total-variation, Rényi-divergence, etc) are corollaries.
:::

::: {.problem #prob-mit6441ps-5-q5 origin="external" source="mit6441ps-5-q5"}
Let $P_0$ and $P_1$ be two distributions on a finite alphabet $\mathcal X$ such that $P_0\sim P_1$ (that is, $P_0(x)>0\iff P_1(x)>0$). Denote the loglikehood ratio by
$$F=\log\frac{P_0(X)}{P_1(X)}.$$
Denote by $P_F^0$ and $P_F^1$ the distribution of $F$ under $P_0$ and $P_1$, resp. (That is, $P_F^0,P_F^1$ are distributions on $\mathbb R$).

1. Can distribution $P_F^1$ be recovered from $P_F^0$?
2. What are the general properties of $P_F^0$? (list as many as possible)
3. Given a distribution $Q$ on $\mathbb R$ with such properties can you define $P_0$ and $P_1$ such that $P_F^0=Q$?
:::
