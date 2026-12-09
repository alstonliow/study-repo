<!-- Added 2026-12-09: examples after Sipser 3e, chapter 10.4 (graph non-isomorphism protocol), own graphs. -->

::: {#exm-noniso-round .example name="One round with non-isomorphic graphs" level="easy"}

*Problem:* Let $G_1$ be the path $1-2-3-4$ and $G_2$ the star with edges $\{1,2\},\{1,3\},\{1,4\}$. Run one round of the protocol of @thm-noniso-in-ip with $i=2$ and $\pi=(1\mapsto3,\,2\mapsto1,\,3\mapsto4,\,4\mapsto2)$.

*Solution:*

1. The graphs both have $3$ edges but their degree sequences are $(1,2,2,1)$ and $(3,1,1,1)$, so $G_1\not\cong G_2$.

2. $V$ sends $H=\pi(G_2)$. The edges of $G_2$ map to $\{1,2\}\mapsto\{3,1\}$, $\{1,3\}\mapsto\{3,4\}$, $\{1,4\}\mapsto\{3,2\}$, so $H$ has edges $\{1,3\},\{3,4\},\{2,3\}$.

3. In $H$ node $3$ has degree $3$. $H$ is a star, so it is isomorphic to $G_2$ and not to $G_1$.

4. The unlimited prover finds this, answers $j=2$, and $V$ checks $j=i$. If $G_1\not\cong G_2$ the prover can always answer correctly, so honest runs are accepted in both rounds with probability $1$.

:::

::: {#exm-noniso-cheating .example name="Why a prover cannot cheat on isomorphic graphs" level="medium"}

*Problem:* Let $G_1$ be the path $1-2-3$ and $G_2$ the path $2-1-3$, which are isomorphic. Compute the distribution of $H$ in one round and the chance that the prover guesses $i$ (@thm-noniso-in-ip).

*Solution:*

1. Labelled paths on the nodes $\{1,2,3\}$ are determined by their middle node, so there are $3$ possible $H$: middle $1$, middle $2$, or middle $3$. Each has $2$ automorphisms (swap the ends).

2. A random permutation $\pi$ of the $6$ permutations maps $G_1$ (middle $2$) to the path whose middle is $\pi(2)$. Each middle node arises from exactly $2$ permutations. So $\Pr[H=h\mid i=1]=\tfrac26=\tfrac13$ for each of the three $H$.

3. The same holds for $G_2$ (middle $1$): $\Pr[H=h\mid i=2]=\tfrac13$.

4. The two conditional distributions are identical, so by Bayes the posterior probability of $i=1$ given $H$ is $\tfrac12$. Whatever the prover answers, it is right with probability exactly $\tfrac12$.

5. With two rounds a cheating prover survives with probability $\tfrac14\le\tfrac13$, which is the soundness bound required by @def-ip.

:::
