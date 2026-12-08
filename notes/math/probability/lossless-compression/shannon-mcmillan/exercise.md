::: {.problem #prob-mit6441ps-4-q6 origin="external" source="mit6441ps-4-q6"}
(Combinatorial meaning of conditional entropy)

1. Fix $n\ge1$, a sequence $x^n\in\mathcal X^n$ and define
$$N_{x^n}(a,b)=\bigl|\{(x_i,x_{i+1}):x_i=a,\,x_{i+1}=b,\ i=1,\dots,n\}\bigr|,$$
where we define $x_{n+1}=x_1$ (cyclic continuation). Show that $\frac1nN_{x^n}(\cdot,\cdot)$ defines a probability distribution $P_{A,B}$ on $\mathcal X\times\mathcal X$ with equal marginals $P_A=P_B$. Conclude that $H(A\mid B)=H(B\mid A)$.
2. Let $T^{(2)}_{x^n}$ (Markov type-class of $x^n$) be defined as
$$T^{(2)}_{x^n}=\{\tilde x^n\in\mathcal X^n:N_{\tilde x^n}=N_{x^n}\}.$$
Show that elements of $T^{(2)}_{x^n}$ can be identified with cycles in the complete directed graph $G$ on $\mathcal X$, such that for each $(a,b)\in\mathcal X\times\mathcal X$ the cycle passes $N_{x^n}(a,b)$ times through edge $(a,b)$.
3. Show that each such cycle can be uniquely specified by identifying the first node and by choosing at each vertex of the graph the order in which the outgoing edges are taken. From this and Stirling's approximation conclude that
$$\log|T^{(2)}_{x^n}|=nH(x_{T+1}\mid x_T)+O(\log n),\qquad T\sim\mathrm{Unif}[n].$$
Check that $H(x_{T+1}\mid x_T)=H(A\mid B)=H(B\mid A)$.
4. Show that for any stationary Markov chain $X^n$ we have
$$\log P_{X^n}\bigl(X^n\in T^{(2)}_{x^n}\bigr)=-nD\bigl(P_{B\mid A}\,\|\,P_{X_2\mid X_1}\,\big|\,P_A\bigr)+O(\log n).$$
:::

::: {.problem #prob-mit6441ps-5-q1 origin="external" source="mit6441ps-5-q1"}
Consider a probability measure $P$ and a measure-preserving transformation $\tau\colon\Omega\to\Omega$. Prove: $\tau$-ergodic iff for any measurable $A,B$ we have
$$\frac1n\sum_{k=0}^{n-1}P[A\cap\tau^{-k}B]\to P[A]P[B].$$
Comment: Thus ergodicity is a weaker condition than mixing: $P[A\cap\tau^{-n}B]\to P[A]P[B]$.
:::

::: {.problem #prob-mit6441ps-5-q2 origin="external" source="mit6441ps-5-q2"}
Consider a three-state Markov chain $S_1,S_2,\dots$ with the following transition probability matrix
$$P=\begin{pmatrix}\frac12&\frac14&\frac14\\0&\frac12&\frac12\\1&0&0\end{pmatrix}.$$
Compute the limit of $\frac1n\mathbb E[\ell(f^*(S^n))]$ when $n\to\infty$. Does your answer depend on the distribution of the initial state $S_1$?
:::
