::: {.problem #prob-mit18225ps-c-q4 origin="external" source="mit18225ps-c-q4"}
*Existence of a large regular pair.* Show that there is some absolute constant $C>0$ such that for every $0<\epsilon<1/2$, every graph on $n$ vertices contains an $\epsilon$-regular pair of vertex subsets each with size at least $\delta n$, where $\delta=2^{-\epsilon^{-C}}$.
:::

::: {.problem #prob-mit18225ps-c-q5 origin="external" source="mit18225ps-c-q5"}
*Existence of a regular set.* Given a graph $G$, we say that $X\subseteq V(G)$ is *$\epsilon$-regular* if the pair $(X,X)$ is $\epsilon$-regular, i.e., for all $A,B\subseteq X$ with $|A|,|B|\ge\epsilon|X|$, one has $|d(A,B)-d(X,X)|\le\epsilon$. This problem asks for two different proofs of the following claim: for every $\epsilon>0$, there exists $\delta>0$ such that every $n$-vertex graph contains an $\epsilon$-regular set of vertices of size at least $\delta n$.

(a) Prove the claim using the graph regularity lemma by showing that an $\epsilon$-regular subset can be produced by combining parts from some regularity partition.

(b) Give an alternative proof of the claim showing that one can take $\delta=\exp(-\exp(\epsilon^{-C}))$ for some constant $C$.
:::

::: {.problem #prob-mit18225ps-c-q6 origin="external" source="mit18225ps-c-q6"}
*Regularity partition into regular sets.* Prove that for every $\epsilon>0$ there exists $M$ so that every graph has an $\epsilon$-regular partition into at most $M$ parts, with each part $\epsilon$-regular with itself.
:::

::: {.problem #prob-mit18225ps-c-q7 origin="external" source="mit18225ps-c-q7"}
*Making each part regular to nearly all other parts.* Prove that for all $\epsilon>0$ and $m_0$, there exists a constant $M$ such that every graph has an equitable vertex partition into $k$ parts, with $m_0\le k\le M$, such that each part is $\epsilon$-regular with all but at most $\epsilon k$ other parts.
:::

::: {.problem #prob-mit18225ps-c-q8 origin="external" source="mit18225ps-c-q8"}
*Unavoidability of irregular pairs.* Let the half-graph $H_n$ be the bipartite graph on $2n$ vertices $\{a_1,\dots,a_n,b_1,\dots,b_n\}$ with edges $\{a_ib_j:i\le j\}$.

(a) For every $\epsilon>0$, explicitly construct an $\epsilon$-regular partition of $H_n$ into $O(1/\epsilon)$ parts.

(b) Show that there is some $\epsilon>0$ such that for every integer $k$ and sufficiently large multiple $n$ of $k$, every partition of the vertices of $H_n$ into $k$ equal-sized parts contains at least $\epsilon k$ pairs of parts none of which are $\epsilon$-regular.
:::
