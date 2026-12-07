::: {.problem #prob-mit6441ps-2-q6 origin="external" source="mit6441ps-2-q6"}
(Effective de Finetti) We will show that for any distribution $P_{X^n}$ invariant to permutation and $k<n$ there exists a distribution $Q_{X^k}$, which is a mixture of iid's, approximating $P_{X^k}$ well:
$$\mathrm{TV}(P_{X^k},Q_{X^k})\le\sqrt{\frac{k^2\log_e\lvert\mathcal X\rvert}{2n}}\tag{1}$$
Follow the steps:

1. Show the identity (here $P_{X^k}$ is arbitrary)
$$D\Bigl(P_{X^k}\,\Big\|\,\prod P_{X_j}\Bigr)=\sum_{j=1}^{k-1}I(X^j;X_{j+1})$$
2. Show that there must exist some $t\in[k,n]$ such that
$$I(X^{k-1};X_k\mid X_{t+1}^n)\le\frac{k\log\lvert\mathcal X\rvert}{n-k}$$
(Hint: expand $I(X^{k-1};X_k^n)$ via chain rule, use permutation invariance and $H(X^k)\le k\log\lvert\mathcal X\rvert$.)
3. Show from 1 and 2 that
$$D\Bigl(P_{X^k\mid T}\,\Big\|\,\prod P_{X_j\mid T}\,\Big|\,P_T\Bigr)\le\frac{k^2\log\lvert\mathcal X\rvert}{n-k}$$
where $T=X_{t+1}^n$.
4. By Pinsker inequality
$$E_T\Bigl[\mathrm{TV}\Bigl(P_{X^k\mid T},\prod P_{X_j\mid T}\Bigr)\Bigr]\le\sqrt{\frac{k^2\log_e\lvert\mathcal X\rvert}{2(n-k)}}$$
Conclude the proof of (1) by convexity of total variation.
:::

::: {.problem #prob-mit6441ps-3-q2 origin="external" source="mit6441ps-3-q2"}
Show that for jointly gaussian $(A,B,C)$
$$I(A;C)=I(B;C)=0\quad\Longrightarrow\quad I(A,B;C)=0.\tag{1}$$
Find a counter-example for general $(A,B,C)$. Prove or disprove: Implication (1) also holds for arbitrary discrete $(A,B,C)$ under positivity condition $P_{ABC}(a,b,c)>0$ for all $a,b,c$.
:::
