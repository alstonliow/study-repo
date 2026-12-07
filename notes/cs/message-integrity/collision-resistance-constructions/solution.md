<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs255hw-3-q3" status="draft"}
1. Suppose $m=(m_1,\dots,m_s)$ and $m'=(m'_1,\dots,m'_{s'})$ are different messages with the same output. Write $h_{\mathrm{tree}}$ for the hash.
2. The final step gives $h(r,s)=h(r',s')$, where $r,r'$ are the root values. If $(r,s)\ne(r',s')$, this is a collision for $h$ and we are done.
3. Otherwise $s=s'$ and $r=r'$. The messages then have the same length and the same tree shape (the same $t$ and the same null leaves), and, being different, they differ in some leaf.
4. Descend from the root. At a node $v$ the two computations have equal values. Look at its children in the two trees.
   - If $v$ has two non-null children and the pairs of child values are different, then $h$ of two different pairs gives the same value $m_v=m'_v$: a collision for $h$.
   - If the pairs are equal, both children agree, and at least one child has a subtree with a differing leaf; continue the descent into that child.
   - If $v$ has one non-null child (the value is propagated unchanged), then equal values at $v$ mean equal values at the child; continue into that child.
5. The descent ends at a leaf, since a leaf is the lowest level. But at a leaf where the two messages differ, the values differ, contradicting that the value is equal along the whole descent. So the descent must have stopped at some node of the first type, giving a collision for $h$.
6. In every case a collision for the tree hash yields a collision for $h$, so the tree hash is collision resistant if $h$ is.
:::

::: {.solution for="prob-cs255hw-3-q4" status="draft"}
*$f_1$.* 1. Fix any target $c$ and two different values $y_1\ne y_2$.
2. Set $x_i=D(y_i,\,c\oplus y_i)$ for $i=1,2$, which is computable since $D$ is known.
3. Then $E(y_i,x_i)=c\oplus y_i$, so $f_1(x_i,y_i)=c\oplus y_i\oplus y_i=c$.
4. $(x_1,y_1)\ne(x_2,y_2)$ because $y_1\ne y_2$, so this is a collision.

*$f_2$.* 1. Fix any target $c$ and two different values $x_1\ne x_2$.
2. Set $y_i=x_i\oplus D(x_i,c)$.
3. Then $x_i\oplus y_i=D(x_i,c)$, so $f_2(x_i,y_i)=E(x_i,D(x_i,c))=c$.
4. The pairs differ since $x_1\ne x_2$: a collision.
:::
