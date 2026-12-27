<!-- Added 2026-12-09: examples after CLRS 3e (Section 18.2, Figures 18.5 to 18.7) in our own words. -->

::: {#exm-b-tree-insert-four .example name="Four insertions with B = 3" level="medium"}

*Problem:* Take $B=3$, so a node holds at most $2B-1=5$ keys and every non-root node at least $B-1=2$. The tree has root $G\,M\,P\,X$ and leaves $A\,C\,D\,E$, $J\,K$, $N\,O$, $R\,S\,T\,U\,V$ and $Y\,Z$ (letters ordered alphabetically). Insert $B$, $Q$, $L$, $F$ in this order by the one-pass rule of @prp-b-tree-insert, splitting full nodes as in @def-b-tree-split.

*Solution:*

1. *Insert $B$.* The root has $4<5$ keys, so it is not full. $B$ is smaller than $G$, so we go to the leaf $A\,C\,D\,E$. This leaf has $4$ keys and is not full, so $B$ is simply added: $A\,B\,C\,D\,E$ (now full).

2. *Insert $Q$.* The root is not full, and $P<Q<X$, so the next node is the leaf $R\,S\,T\,U\,V$. It is full, so we split it before entering it: the median $T$ moves up into the root, and the leaf becomes $R\,S$ and $U\,V$. The root is now $G\,M\,P\,T\,X$. Since $Q<R$, the key $Q$ goes to the leaf $R\,S$, giving $Q\,R\,S$.

3. *Insert $L$.* The root $G\,M\,P\,T\,X$ has $5$ keys, so it is full. Split it before anything else: its median $P$ becomes a new root with two children, $G\,M$ and $T\,X$ (each with $B-1=2$ keys), and the tree is one level taller. Now $L<P$ leads to $G\,M$, which is not full, and $G<L<M$ leads to the leaf $J\,K$, also not full. So $L$ is added: $J\,K\,L$.

4. *Insert $F$.* The root $P$ is not full, and $F<P$ leads to $G\,M$, not full. Since $F<G$ the next node is the leftmost leaf $A\,B\,C\,D\,E$, which is full. Split it: the median $C$ moves up, giving $C\,G\,M$, and the leaf becomes $A\,B$ and $D\,E$. Since $C<F<G$ the key $F$ goes into $D\,E$, giving $D\,E\,F$.

5. The final tree has root $P$; its children are $C\,G\,M$ and $T\,X$; and the leaves are $A\,B$, $D\,E\,F$, $J\,K\,L$, $N\,O$, $Q\,R\,S$, $U\,V$, $Y\,Z$ in left-to-right order.

6. Counting: the height grew from $1$ to $2$ at step 3 only, and that is the only time the root was split. The tree holds $23$ keys now against $19$ before, and every leaf is still at depth $2$ with between $2$ and $5$ keys.

:::
