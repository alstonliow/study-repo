::: {.problem #prob-mit18212ps-1-q13 origin="external" source="mit18212ps-1-q13"}
For positive integers $n_1,\dots,n_m$ and $n=n_1+\dots+n_m$, the $q$-multinomial coefficient is defined as
$$\binom{n}{n_1,\dots,n_m}_q:=\frac{[n]_q!}{[n_1]_q!\cdots[n_m]_q!}.$$
Show that
$$\binom{n}{n_1,\dots,n_m}_q=\sum_w q^{\operatorname{inv}(w)},$$
where the sum is over all permutations $w$ of the multiset $\{1^{n_1},2^{n_2},\dots,m^{n_m}\}$, and $\operatorname{inv}(w)$ is the number of inversions in $w$. Here $i^n$ denotes $i,\dots,i$ (repeated $n$ times).
:::

::: {.problem #prob-mit18212ps-1-q15 origin="external" source="mit18212ps-1-q15"}
Prove the following noncommutative version of binomial theorem.

Let $q$ be a parameter, and let $x,y$ be two noncommuting variables that satisfy the relation $yx=qxy$. We assume that $q$ commutes with both $x$ and $y$, i.e., $qx=xq$ and $qy=yq$. Show that
$$(x+y)^n=\sum_{k=0}^n\binom nk_q x^ky^{n-k}.$$
:::
