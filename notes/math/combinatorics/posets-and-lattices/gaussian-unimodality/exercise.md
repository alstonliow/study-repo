::: {.problem #prob-mit18212ps-2-q11 origin="external" source="mit18212ps-2-q11"}
Fix positive integers $k$ and $l$. Define the weight function $w(x)$ on boxes $x=(i,j)$ of the $k\times l$ rectangular Young diagram by
$$w((i,j)):=(i-j+l)(j-i+k),$$
for $i\in\{1,\dots,k\}$, $j\in\{1,\dots,l\}$.

Show that, for any Young diagram $\lambda$ that fits inside the $k\times l$ rectangle, we have
$$\sum_{x\in\mathrm{Add}(\lambda)}w(x)-\sum_{y\in\mathrm{Remove}(\lambda)}w(y)=k\cdot l-2|\lambda|.$$
Here $\mathrm{Add}(\lambda)$ is the set of all boxes of the $k\times l$ rectangle that can be added to the Young diagram $\lambda$; and $\mathrm{Remove}(\lambda)$ is the set of all boxes that can be removed from $\lambda$.
:::
