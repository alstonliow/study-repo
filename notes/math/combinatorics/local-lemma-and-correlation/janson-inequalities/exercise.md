::: {.problem #prob-mit18226f22-7-q1 origin="external" source="mit18226f22-7-q1"}
*$3$-AP-free probability.* Determine, for all $0<p\le0.99$ ($p$ is allowed to depend on $n$), the probability that $[n]_p$ does not contain a $3$-term arithmetic progression, up to a constant factor in the exponent. (The form of the answer should be similar to the conclusion in class about the probability that $G(n,p)$ is triangle-free. See C1 for notation.)
:::

::: {.problem #prob-mit18226f22-7-q2 origin="external" source="mit18226f22-7-q2"}
Prove that with probability $1-o(1)$, the size of the largest subset of vertices of $G(n,1/2)$ inducing a triangle-free subgraph is $\Theta(\log n)$.
:::

::: {.problem #prob-mit18226f22-7-q3 origin="external" source="mit18226f22-7-q3"}
*Nearly perfect triangle factor, again.* Using Janson inequalities this time, give another solution to Problem C8 in the following generality.

(a) Prove that for every $\epsilon>0$, there exists $C_\epsilon>0$ such that such that with probability $1-o(1)$, $G(n,C_\epsilon n^{-2/3})$ contains at least $(1/3-\epsilon)n$ vertex-disjoint triangles.

(b) (Optional) Compare the the dependence of the optimal $C_\epsilon$ on $\epsilon$ you obtain using the method in Problem C8 versus this problem (don't worry about leading constant factors).
:::

::: {.problem #prob-mit18226f22-7-q4 origin="external" source="mit18226f22-7-q4"}
*Threshold for extensions.* Show that for every constant $C>16/5$, if $n^2p^5>C\log n$, then with probability $1-o(1)$, every edge of $G(n,p)$ is contained in a $K_4$.

(Be careful, this event is not increasing, and so it is insufficient to just prove the result for one specific $p$.)
:::

::: {.problem #prob-mit18226f22-7-q5 origin="external" source="mit18226f22-7-q5"}
*Lower tails of small subgraph counts.* Fix graph $H$ and $\delta\in(0,1]$. Let $X_H$ denote the number of copies of $H$ in $G(n,p)$. Prove that for all $n$ and $0<p<0.99$,
$$\mathbb P(X_H\le(1-\delta)\mathbb EX_H)=e^{-\Theta_{H,\delta}(\Phi_H)}\qquad\text{where }\Phi_H:=\min_{H'\subseteq H:e(H')>0}n^{v(H')}p^{e(H')}.$$
Here the hidden constants in $\Theta_{H,\delta}$ may depend on $H$ and $\delta$ (but not on $n$ and $p$).
:::
