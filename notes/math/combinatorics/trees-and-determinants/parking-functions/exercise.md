::: {.problem #prob-mit18212ps-3-q8 origin="external" source="mit18212ps-3-q8"}
Show that the following conditions on a function $f\colon[n]\to[n]$ are equivalent to each other:

- $f$ is a parking function.
- $\#\{i\mid f(i)\ge n-k+1\}\le k$, for $k=1,\dots,n$.
- There exists a permutation $w\in S_n$ such that $f(i)\le w(i)$, for $i=1,\dots,n$.
:::

::: {.problem #prob-mit18212ps-3-q9 origin="external" source="mit18212ps-3-q9"}
Find bijections between the following sets:

- The set of labelled trees on $n+1$ vertices.
- The set of plane binary trees on $n$ vertices labelled by $1,\dots,n$ such that the left child of a vertex always has a bigger label than its parent.
- The set of Dyck paths of length $2n$ with up steps labelled by $1,\dots,n$ (and unlabelled down steps) such that, for any two consecutive up steps, the label of the second step is greater than the label of the first step.
- The set of parking functions of size $n$.
:::

::: {.problem #prob-mit18212ps-3-q10 origin="external" source="mit18212ps-3-q10"}
The tree inversion polynomial is defined as the sum
$$I_n(x):=\sum_Tx^{\operatorname{inv}(T)},$$
where the sum is over all trees $T$ on $n+1$ labelled vertices, and $\operatorname{inv}(T)$ is the number of inversions of $T$.

Show that
$$I_n(x)=\sum_fx^{\binom{n+1}{2}-(f(1)+\dots+f(n))},$$
where the sum is over all parking functions $f\colon[n]\to[n]$. (Hint: One approach to this problem is based on showing that both sides satisfy the same recurrence relation.)
:::
