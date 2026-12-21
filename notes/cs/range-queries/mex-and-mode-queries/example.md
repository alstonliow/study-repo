::: {#exm-mex-and-mode-queries-1 .example name="Mex of a sliding window"}

Take the sequence $1,0,3,2$ and windows of three elements. The segment tree over the values $0,\dots,3$ stores, per node, how many values below it have a positive count. The first window $\{1,0,3\}$ has counts $1,1,0,1$ for the values $0,1,2,3$, so the leaves store $1,1,0,1$, the two inner nodes $2$ and $1$, and the root $3$. The descent starts at the root: the left child $[0,1]$ stores $2$, which equals its length, so go right; at $[2,3]$ the left child $[2,2]$ stores $0<1$, so go left; the leaf $2$ is the mex. Sliding to $\{0,3,2\}$ removes $1$ and adds $2$: the leaf $1$ drops to $0$ and the leaf $2$ rises to $1$, and the stored values on both paths are recomputed, giving $[0,1]=1$, $[2,3]=2$ and root $3$. Now the left child $[0,1]$ stores $1<2$, so go left; there the left leaf $[0,0]$ stores $1$, which is full, so go right, and the leaf $1$ stores $0$: the mex is $1$.

:::

::: {#exm-mex-and-mode-queries-2 .example name="Maximum frequency under additions and removals"}

Start with all counts $0$ and keep $\mathrm{cnt}[v]$, $\mathrm{freq}[k]$ for $k\ge 1$ and the maximum count $m$. Add $1$: $\mathrm{cnt}[1]=1$, $\mathrm{freq}[1]=1$, $m=1$. Add $2$: $\mathrm{freq}[1]=2$. Add $1$: $\mathrm{cnt}[1]=2$, so $\mathrm{freq}[1]=1$, $\mathrm{freq}[2]=1$ and $m=2$. Add $1$ again: $\mathrm{cnt}[1]=3$, $\mathrm{freq}[2]=0$, $\mathrm{freq}[3]=1$, $m=3$. Remove $1$: $\mathrm{freq}[3]$ drops to $0$ while $m=3$, so $m=2$ and $\mathrm{freq}[2]=1$. Remove $1$ again: $\mathrm{freq}[2]$ drops to $0$ while $m=2$, so $m=1$, and $\mathrm{freq}[1]=2$.

:::
