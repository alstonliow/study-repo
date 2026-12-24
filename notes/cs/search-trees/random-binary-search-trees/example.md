<!-- Added 2026-12-09: examples after CLRS 3e (Section 12.4, random trees on three keys) in our own words. -->

::: {#exm-random-bst-three .example name="All insertion orders of three keys" level="easy"}

*Problem:* For the keys $1,2,3$ list the trees built by the six insertion orders, find $\mathbb E[X_3]$ and $\mathbb E[Y_3]$, and compare with the bound of @thm-random-bst-height.

*Solution:*

1. *Trees.* Inserting in the order $2,1,3$ or $2,3,1$ puts $2$ at the root with children $1$ and $3$: height $1$. The other four orders ($1,2,3$; $1,3,2$; $3,1,2$; $3,2,1$) give a chain, or a root with a single child that itself has one child: height $2$.

2. So the balanced tree arises from $2$ of the $6$ orders (probability $\tfrac13$), each of the four path-like trees from $1$ order. Under the uniform distribution on trees the balanced tree would have probability $\tfrac15$ instead, so the two notions of "random tree" differ.

3. *Expected height.* $\mathbb E[X_3]=\tfrac26\cdot1+\tfrac46\cdot2=\tfrac53$.

4. *Exponential height.* $\mathbb E[Y_3]=\tfrac26\cdot2+\tfrac46\cdot4=\tfrac{20}6=\tfrac{10}3$.

5. *Bound.* The recurrence gives $\tfrac43(\mathbb E[Y_0]+\mathbb E[Y_1]+\mathbb E[Y_2])=\tfrac43(0+1+2)=4\ge\tfrac{10}3$, and the closed form gives $\tfrac14\binom63=5\ge4$. Jensen gives $2^{5/3}\approx3.17\le\tfrac{10}3$, consistent with $2^{\mathbb E[X_3]}\le\mathbb E[Y_3]$.

:::
