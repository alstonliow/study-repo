<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs255hw-3-q1" status="draft"}
1. Query two distinct messages $m_1\ne m_2$ in $\mathbb Z_p$ and receive $t_1=k_1m_1+k_2$, $t_2=k_1m_2+k_2$.
2. Subtract: $t_1-t_2=k_1(m_1-m_2)$. Since $m_1-m_2\ne0$ is invertible in $\mathbb Z_p$, the adversary computes $k_1=(t_1-t_2)(m_1-m_2)^{-1}$.
3. Then $k_2=t_1-k_1m_1$.
4. With both key components known, the adversary outputs, for any third message $m_3\notin\{m_1,m_2\}$, the pair $(m_3,\,k_1m_3+k_2)$, which $V$ accepts.
:::

::: {.solution for="prob-cs255hw-3-q2" status="draft"}
a. Every recipient knows $k$, so $B_2$ (say) can compute a valid tag on any message of its choice and send it to $B_1$ claiming it came from $A$; $B_1$ cannot tell the difference.

b. A user $B_j$ can fool $B_i$ only if it can produce valid tags for every key in $S_i$, which it can do exactly when it knows all those keys, that is $S_i\subseteq S_j$. So the property needed is: $S_i\not\subseteq S_j$ for all $i\ne j$ (no recipient's key set is contained in another's). Then some key of $S_i$ is unknown to $B_j$, so $B_j$ cannot forge the corresponding tag.

c. 1. Give each recipient a different 2-element subset of $\{k_1,\dots,k_5\}$. There are $\binom52=10$ such subsets, exactly enough for $n=10$.
2. Two distinct sets of the same size are never contained in one another, so the property of (b) holds.

d. 1. Take $B_1$ with $S_1=\{k_1,k_2\}$, $B_2$ with $S_2=\{k_3,k_4\}$, and $B_3$ with $S_3=\{k_1,k_3\}$.
2. Together $B_1$ and $B_2$ know $k_1,k_2,k_3,k_4\supseteq S_3$.
3. So they can compute valid tags under $k_1$ and $k_3$ for any message and send it to $B_3$, who accepts it as coming from $A$.
:::
