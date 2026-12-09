<!-- Added 2026-12-09: examples after Sipser 3e (Example 10.36 and 10.37) in our own words. -->

::: {#exm-nc-examples .example name="Boolean matrix product and transitive closure" level="medium"}

*Problem:* For $m\times m$ Boolean matrices $A=(a_{ik})$, $B=(b_{ik})$ let $(AB)_{ik}=\bigvee_j(a_{ij}\wedge b_{jk})$. Give circuits (@def-boolean-circuit) for $AB$ and for the transitive closure $A\vee A^2\vee\dots\vee A^m$ and find their size and depth in terms of the number of inputs $n$ (@def-nc).

*Solution:*

1. *Product.* The circuit has a gate $g_{ijk}=a_{ij}\wedge b_{jk}$ for each triple, $m^3$ gates. For each $(i,k)$ it joins $g_{i1k},\dots,g_{imk}$ by a balanced tree of $m-1$ $\vee$ gates, of depth $\lceil\log m\rceil$. Total size $O(m^3)$, depth $O(\log m)$. The number of inputs is $n=2m^2$, so size $O(n^{3/2})$ and depth $O(\log n)$.

2. *Powers.* The power $A^m$ is a product of $m$ copies of $A$. Arrange the multiplications as a balanced binary tree, or square repeatedly $\lceil\log m\rceil$ times. Squaring gives $A^{2^j}$ from $A^{2^{j-1}}$: $\log m$ levels, each a product circuit of depth $O(\log m)$. So $A^m$ has size $O(m^3\log m)$ and depth $O(\log^2m)$.

3. *Closure.* Replace $A$ by $A\vee I$ (a free change of $m$ gates; entry $(i,i)$ becomes $1$). Then $(A\vee I)^{m}$ has a $1$ at $(i,k)$ iff there is a walk of length at most $m$ from $i$ to $k$, which is the closure plus the diagonal. The size is $O(m^3\log m)=O(n^{3/2}\log n)$ and the depth is $O(\log^2 n)$.

4. All these circuits consist of repeated, regular blocks, so a log-space transducer can write them down. Hence the transitive closure is $\mathrm{NC}^2$-computable and PATH, the closure entry for a pair of nodes, is in $\mathrm{NC}^2$, the starting point of @thm-nl-in-nc2.

:::
