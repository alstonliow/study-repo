<!-- Added 2026-12-22 for the animations of the two methods: two concrete rooted trees, in our own words. -->

::: {#exm-tree-hash-2 .example name="Two rooted trees with the children in another order" level="easy"}

*Problem:* Tree $T_1$ has the root $a$ with the children $b,c,d$, where $b$ has the children $e,f$ and $c$ has the child $g$. Tree $T_2$ has the root $h$ with the children $i,j,k$, where $i$ has the child $l$ and $k$ has the children $m,n$. Decide with canonical ids (@def-tree-canonical), then with the hash $H$ for $p=101$, $f(x)=x^2+3$ (@def-tree-hash), whether the trees are isomorphic as rooted trees.

*Solution:*

1. *Ids of $T_1$* (bottom-up, children before parents, one dictionary). The leaf $e$ has the empty list, which is new: id $0$. The leaf $f$ finds it: $0$. Vertex $b$ has the list $(0,0)$, new: id $1$. The leaf $g$ has $0$, and $c$ has the list $(0)$, new: id $2$. The leaf $d$ has $0$. The root $a$ has the children ids $1,2,0$, sorted $(0,1,2)$, new: id $3$.

2. *Ids of $T_2$*, with the same dictionary. The leaves $l,j,m,n$ all have $0$. Vertex $i$ has $(0)$, found: $2$. Vertex $k$ has $(0,0)$, found: $1$. The root $h$ has the children ids $2,0,1$, sorted $(0,1,2)$, found: $3$.

3. Both roots have the id $3$, so the trees are isomorphic (@thm-tree-canonical): the children of $a$ and of $h$ are matched by their ids, $b\leftrightarrow k$, $c\leftrightarrow i$, $d\leftrightarrow j$.

4. *Hashes.* Here $f(x)=x^2+3$ and $f(1)=4$. Every leaf has $H=1$. In $T_1$: $H(b)=1+4+4=9$, $H(c)=1+4=5$, $H(d)=1$, and $H(a)=1+f(9)+f(5)+f(1)=1+84+28+4=117\equiv16\pmod{101}$.

5. In $T_2$ the same values appear in another order: $H(i)=5$, $H(j)=1$, $H(k)=9$, and $H(h)=1+f(5)+f(1)+f(9)=1+28+4+84=117\equiv16$. The two roots have the same hash $16$, as an isomorphism requires; equal hashes alone would not prove it (a collision is possible), which is why the exact ids are the safe answer.

:::
