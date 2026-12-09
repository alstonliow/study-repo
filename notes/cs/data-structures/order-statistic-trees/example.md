<!-- Added 2026-12-09: examples after CLRS 3e (Figure 14.1, selection and rank in a tree of twenty keys) in our own words. -->

::: {#exm-os-tree-twenty-keys .example name="Select and rank in a tree of twenty keys" level="medium"}

*Problem:* An order-statistic tree (@def-order-statistic-tree) stores $20$ keys. The root $26$ has subtree size $20$; its children are $17$ (size $12$) and $41$ (size $7$). Below $41$ are $30$ (size $5$) and $47$ (size $1$); below $30$ are $28$ (size $1$) and $38$ (size $3$); the node $38$ has two leaf children $35$ and $39$. Run `select` for the item of rank $16$ (ranks count from $0$) and `rank` for the key $38$.

*Solution:*

1. *Select, rank $16$.* At the root $26$ the left subtree $17$ has size $n_L=12$, and $16>12$, so the answer lies in the right subtree, with $i=16-12-1=3$ (@prp-rank-select).

2. At $41$ the left subtree $30$ has size $n_L=5$, and $3<5$, so go left to $30$ with the same $i=3$.

3. At $30$ the left subtree $28$ has size $n_L=1$, and $3>1$, so go right to $38$ with $i=3-1-1=1$.

4. At $38$ the left subtree $35$ has size $n_L=1=i$, so return $38$. Four nodes were visited, one per level.

5. *Rank of $38$.* Start with $r=$ the size of the left subtree of $38$, which is $1$.

6. Walk up. The node $38$ is the right child of $30$, so add the size of $30$'s left subtree plus one for $30$ itself: $r=1+1+1=3$. Next, $30$ is the left child of $41$, so nothing is added. Then $41$ is the right child of $26$, so add $12+1$: $r=3+13=16$.

7. The keys smaller than $38$ are therefore $16$ in number, the rank of $38$ is $16$, and the two computations agree. The key $38$ is the $17$th smallest when counting from $1$. Each procedure follows a single root-to-leaf path, so it takes time proportional to the height.

:::
