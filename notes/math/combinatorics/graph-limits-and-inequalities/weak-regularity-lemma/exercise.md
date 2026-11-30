::: {.problem #prob-mit18225ps-e-q3 origin="external" source="mit18225ps-e-q3"}
*Weak regularity decomposition.* The following exercise offers an alternate approach to the weak regularity lemma. It gives an approximation of a graphon as a linear combination of $\le\epsilon^{-2}$ indicator functions of boxes. The polynomial dependence of $\epsilon^{-2}$ is important for designing efficient approximation algorithms.

(a) Let $\epsilon>0$. Show that for every graphon $W$, there exist measurable $S_1,\dots,S_k,T_1,\dots,T_k\subseteq[0,1]$ and reals $a_1,\dots,a_k\in\mathbb R$, with $k<\epsilon^{-2}$, such that
$$\Bigl\|W-\sum_{i=1}^ka_i1_{S_i\times T_i}\Bigr\|_\square\le\epsilon.$$

The rest of the exercise shows how to recover a regularity partition from the above approximation.

(b) Show that the stepping operator is contractive with respect to the cut norm, in the sense that if $W:[0,1]^2\to\mathbb R$ is a measurable symmetric function, then $\|W_{\mathcal P}\|_\square\le\|W\|_\square$.

(c) Let $\mathcal P$ be a partition of $[0,1]$ into measurable sets. Let $U$ be a graphon that is constant on $S\times T$ for each $S,T\in\mathcal P$. Show that for every graphon $W$, one has
$$\|W-W_{\mathcal P}\|_\square\le2\|W-U\|_\square.$$

(d) Use (a) and (c) to give a different proof of the weak regularity lemma (with slightly worse bounds than the one given in class): show that for every $\epsilon>0$ and every graphon $W$, there exists a partition $\mathcal P$ of $[0,1]$ into $2^{O(1/\epsilon^2)}$ measurable sets such that $\|W-W_{\mathcal P}\|_\square\le\epsilon$.
:::

::: {.problem #prob-mit18225ps-e-q4 origin="external" source="mit18225ps-e-q4"}
*Second neighborhood distance.* Let $W$ be a graphon. Define $\tau_{W,x}:[0,1]\to[0,1]$ by
$$\tau_{W,x}(z)=\int_{[0,1]}W(x,y)W(y,z)\,dy.$$
(This models the second neighborhood of $x$.) Let $0<\epsilon<1/2$. Prove that if a finite set $S\subseteq[0,1]$ satisfies
$$\|\tau_{W,s}-\tau_{W,t}\|_1>\epsilon\qquad\text{for all distinct }s,t\in S,$$
then $|S|\le(1/\epsilon)^{C/\epsilon^2}$, where $C$ is some absolute constant.
:::
