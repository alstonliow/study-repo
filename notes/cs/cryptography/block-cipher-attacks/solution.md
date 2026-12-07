<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs255hw-2-q7" status="draft"}
a. $2D\bigl((k_1,k_2),c\bigr)=D\bigl(k_2,D(k_1,c)\bigr)$: undo the outer layer first.

b. 1. From $C=E(k_1,E(k_2,M))$ apply $D(k_1,\cdot)$ to both sides: $D(k_1,C)=E(k_2,M)$, which is (1).
2. Build the table $T$ holding $\bigl(E(k,M),k\bigr)$ for every $k\in\mathcal K$, indexed by the first entry (for instance in a hash table). This takes $|\mathcal K|$ evaluations of $E$ on $M$.
3. For each $k_1\in\mathcal K$ compute $D(k_1,C)$ and look it up in $T$. If a pair $(D(k_1,C),k)$ is present, then $E(k,M)=D(k_1,C)$, so $(k_1,k_2=k)$ satisfies (1) and hence $C=2E((k_1,k_2),M)$.
4. By uniqueness this candidate is the key. The loop costs $|\mathcal K|$ evaluations of $D$ and $|\mathcal K|$ constant-time lookups. The total is $O(|\mathcal K|)$ time, with $O(|\mathcal K|)$ memory.
5. So 2AES128 offers about $2^{128}$ work (to be compared with $2^{256}$ for exhaustive search), the same as AES128 itself. That is why AES256 is a separate cipher with a genuinely longer key.
:::
