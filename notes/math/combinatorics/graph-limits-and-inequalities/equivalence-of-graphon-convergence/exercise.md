::: {.problem #prob-mit18225ps-e-q6 origin="external" source="mit18225ps-e-q6"}
*Inverse counting lemma.* Using the compactness of the graphon space and the uniqueness of moments theorem, deduce that for every $\epsilon>0$ there exist $\eta>0$ and integer $k>0$ such that if $U$ and $W$ are graphons with
$$|t(F,U)-t(F,W)|\le\eta\qquad\text{whenever }v(F)\le k,$$
then $\delta_\square(U,W)\le\epsilon$.
:::

::: {.problem #prob-mit18225ps-e-q7 origin="external" source="mit18225ps-e-q7"}
*Generalized maximum cut.* For symmetric measurable functions $W,U:[0,1]^2\to\mathbb R$, define
$$C(W,U):=\sup_\phi\langle W,U^\phi\rangle=\sup_\phi\int W(x,y)U(\phi(x),\phi(y))\,dx\,dy,$$
where $\phi$ ranges over all invertible measure preserving maps $[0,1]\to[0,1]$. Extend the definition of $C(\cdot,\cdot)$ to graphs by $C(G,\cdot):=C(W_G,\cdot)$, etc.

(a) Is $C(U,W)$ continuous jointly over pairs $(U,W)$ of graphons with respect to the cut norm? Is it continuous in $U$ if $W$ is held fixed?

(b) (Key part of the problem) Show that if $W_1$ and $W_2$ are graphons such that $C(W_1,U)=C(W_2,U)$ for all graphons $U$, then $\delta_\square(W_1,W_2)=0$.

(c) Let $G_1,G_2,\dots$ be a sequence of graphs such that $C(G_n,U)$ converges as $n\to\infty$ for every graphon $U$. Show that $G_1,G_2,\dots$ is convergent.

(d) Can the hypothesis in (c) be replaced by "$C(G_n,H)$ converges as $n\to\infty$ for every graph $H$"?
:::
