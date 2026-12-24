<!-- Added 2026-12-09: examples after CLRS 3e (Sections 21.1 and 21.3, connected components of Figure 21.1) in our own words. -->

::: {#exm-union-find-components .example name="Connected components with a disjoint-set forest" level="easy"}

*Problem:* A graph has vertices $a,b,\dots,j$ and its edges arrive in the order $(b,d)$, $(e,g)$, $(a,c)$, $(h,i)$, $(a,b)$, $(e,f)$, $(b,c)$. Maintain its connected components with a disjoint-set forest (@def-disjoint-set-forest), with the tie rule that on equal ranks the root of the second argument becomes the child, and answer some queries.

*Solution:*

1. Start with ten one-node trees, all of rank $0$, one per vertex (`make_set` for each).

2. Edge $(b,d)$: the roots are $b$ and $d$, both of rank $0$. By the tie rule $d$ becomes a child of $b$, and $b$ gets rank $1$. Likewise $(e,g)$ makes $g$ a child of $e$ ($e$ has rank $1$), $(a,c)$ makes $c$ a child of $a$ (rank $1$) and $(h,i)$ makes $i$ a child of $h$ (rank $1$).

3. Edge $(a,b)$: `find(a)`$=a$ and `find(b)`$=b$, both of rank $1$. By the tie rule $b$ becomes a child of $a$, and $a$ gets rank $2$. The tree of $a$ now contains $a,c,b,d$, with $d$ below $b$.

4. Edge $(e,f)$: the roots are $e$ (rank $1$) and $f$ (rank $0$). The root of smaller rank becomes the child, so $f$ joins $e$, and the rank of $e$ stays $1$.

5. Edge $(b,c)$: `find(b)` follows $b\to a$, and `find(c)` follows $c\to a$. Both return $a$, so the endpoints are already in one set and the forest does not change.

6. The forest now has four trees: root $a$ (rank $2$) with $c,b,d$; root $e$ (rank $1$) with $g,f$; root $h$ (rank $1$) with $i$; and the single node $j$. These are the components $\{a,b,c,d\}$, $\{e,f,g\}$, $\{h,i\}$, $\{j\}$.

7. Queries. `find(d)` follows $d\to b\to a$ and returns $a$; path compression then makes $d$ point directly at $a$ (the node $b$ already does). `find(f)`$=e$ and `find(g)`$=e$ are equal, so $f$ and $g$ are in the same component; `find(a)`$=a\ne e=$`find(e)`, so $a$ and $e$ are not.

8. The height of the tree of $a$ was $2$, equal to its rank, before the compression of step 7 flattened it to height $1$; ranks are only upper bounds on heights and never decrease.

:::
