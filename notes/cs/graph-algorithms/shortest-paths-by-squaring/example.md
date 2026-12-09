<!-- Added 2026-12-09: examples after CLRS 3e (Figure 25.1) in our own words. -->

::: {#exm-squaring-five-vertices .example name="Two squarings on five vertices" level="medium"}

*Problem:* The digraph has the vertices $1,\dots,5$ and the edges $1\to2\ (3)$, $1\to3\ (8)$, $1\to5\ (-4)$, $2\to4\ (1)$, $2\to5\ (7)$, $3\to2\ (4)$, $4\to1\ (2)$, $4\to3\ (-5)$, $5\to4\ (6)$. Compute $\delta$ by repeated squaring of $W$ (@prp-shortest-paths-by-squaring).

*Solution:*

1. $n=5$, so shortest walks have at most $n-1=4$ edges, and $\lceil\log_2 4\rceil=2$ squarings suffice. With rows and columns $1,\dots,5$,
$$W=\begin{pmatrix}0&3&8&\infty&-4\\\infty&0&\infty&1&7\\\infty&4&0&\infty&\infty\\2&\infty&-5&0&\infty\\\infty&\infty&\infty&6&0\end{pmatrix}.$$

2. *First squaring.* $D^{(2)}=W\otimes W$, entrywise $\min_k(W_{uk}+W_{kv})$. Three sample entries, each a minimum over $k=1,\dots,5$:

    a. $(1,4)$: the sums are $0+\infty$, $3+1$, $8+\infty$, $\infty+0$, $-4+6$, so the minimum is $\min(4,2)=2$ (the walk $1\to5\to4$).

    b. $(3,5)$: row $3$ of $W$ is $(\infty,4,0,\infty,\infty)$ and column $5$ is $(-4,7,\infty,\infty,0)$; the only finite sum is $4+7=11$ (the walk $3\to2\to5$).

    c. $(4,5)$: $2+(-4)=-2$ (the walk $4\to1\to5$); other sums are $\infty$ or larger.

3. The full matrix is
$$D^{(2)}=\begin{pmatrix}0&3&8&2&-4\\3&0&-4&1&7\\\infty&4&0&5&11\\2&-1&-5&0&-2\\8&\infty&1&6&0\end{pmatrix}.$$
It is not yet the answer: $D^{(2)}_{35}=11$, but a walk of $4$ edges does better.

4. *Second squaring.* $D^{(4)}=D^{(2)}\otimes D^{(2)}$. Entry $(1,3)$: row $1$ of $D^{(2)}$ is $(0,3,8,2,-4)$ and column $3$ is $(8,-4,0,-5,1)$, giving the sums $8,-1,8,-3,-3$, so $-3$ (the walk $1\to5\to4\to3$ with $3$ edges). Entry $(3,5)$: row $(\infty,4,0,5,11)$ and column $(-4,7,11,-2,0)$ give $\infty$, $11$, $11$, $3$, $11$: so $3$ (the walk $3\to2\to4\to1\to5$ with $4$ edges, split as $3\to2\to4$ and $4\to1\to5$).

5. Doing all entries gives
$$D^{(4)}=\begin{pmatrix}0&1&-3&2&-4\\3&0&-4&1&-1\\7&4&0&5&3\\2&-1&-5&0&-2\\8&5&1&6&0\end{pmatrix}.$$

6. Since $4\ge n-1$, this is $\delta$ (@prp-shortest-paths-by-squaring), and the zero diagonal confirms that there is no negative-weight cycle. One more squaring would not change anything. The same matrix is produced by Floyd–Warshall (@exm-floyd-warshall-five-vertices) and by Johnson's algorithm (@exm-johnson-five-vertices).

:::
