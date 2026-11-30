::: {.problem #prob-mit18225ps-h-q12 origin="external" source="mit18225ps-h-q12"}
*Approximate homomorphism.* Prove that for every $\epsilon>0$ there exists $\delta>0$ such that if $\phi:\mathbb F_2^n\to\mathbb F_2^m$ is a map satisfying
$$\mathbb P_{x,y,z}\bigl(\phi(x)+\phi(x+y+z)=\phi(x+y)+\phi(x+z)\bigr)\ge\epsilon,$$
(here $x,y,z\in\mathbb F_2^n$ are chosen uniformly and independently at random) then there exists some homomorphism $\psi:\mathbb F_2^n\to\mathbb F_2^m$ and an element $b\in\mathbb F_2^m$ such that $\mathbb P_x(\phi(x)=\psi(x)+b)\ge\delta$.

*Hint:* Consider the additive energy of the "graph" $\{(x,\phi(x)):x\in\mathbb F_2^n\}$ of $\phi$.
:::
