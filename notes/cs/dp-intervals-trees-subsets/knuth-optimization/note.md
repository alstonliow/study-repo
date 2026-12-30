---
title: "Knuth's Optimization"
sources: []
requires: [cs/dp-intervals-trees-subsets/interval-subproblems, cs/dp-intervals-trees-subsets/divide-and-conquer-dp]
aliases: [cs/algorithm-design/knuth-optimization]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-01 for the CSES interval problems, in our own wording. TODO: add a source. -->

Interval dynamic programs such as optimal binary search trees or "merge adjacent piles" have the form
$$
\begin{aligned}
f(i,j)&=\min_{i\le k<j}\bigl(f(i,k)+f(k+1,j)\bigr)\\
&\quad{}+w(i,j),\qquad f(i,i)=0,
\end{aligned}
$$
which takes $O(n^3)$ time. Knuth observed that the best split moves monotonically.

::: {#def-knuth-quadrangle .definition name="Quadrangle inequality and monotonicity"}

A cost $w$ satisfies the *quadrangle inequality* if for all $a\le b\le c\le d$
$$w(a,c)+w(b,d)\le w(a,d)+w(b,c),$$
and is *monotone on intervals* if $w(b,c)\le w(a,d)$ for $a\le b\le c\le d$. Let $K(i,j)$ be the smallest split $k$ attaining the minimum for $f(i,j)$.

:::

The idea: first show that the table $f$ inherits the quadrangle inequality from $w$. Then a split that is too far left or right cannot be the best one.

::: {#prp-knuth-optimization-table .proposition name="The table satisfies the quadrangle inequality"}

Let $w$ satisfy the quadrangle inequality and be monotone. Then for all $a\le b\le c\le d$,
$$f(a,c)+f(b,d)\le f(a,d)+f(b,c).$$

:::

::: {.proof}

Induction on $d-a$. If $a=b$ or $c=d$, the two sides are equal. So let $a<b$ and $c<d$. There are two cases.

1. *$b=c$.* We need $f(a,b)+f(b,d)\le f(a,d)$. Let $k$ be a best split of $f(a,d)$.

2. If $k<b$, split $f(a,b)$ at $k$. Then add the induction hypothesis on $(k{+}1,b,b,d)$:
$$
\begin{aligned}
f(a,b)&\le f(a,k)+f(k{+}1,b)+w(a,b),\\
f(k{+}1,b)+f(b,d)&\le f(k{+}1,d).
\end{aligned}
$$
Since $w$ is monotone, $w(a,b)\le w(a,d)$, and the sum gives the claim.

3. If $k\ge b$, split $f(b,d)$ at $k$. Then use the induction hypothesis on $(a,b,b,k)$:
$$
\begin{aligned}
f(b,d)&\le f(b,k)+f(k{+}1,d)+w(b,d),\\
f(a,b)+f(b,k)&\le f(a,k).
\end{aligned}
$$
Again $w(b,d)\le w(a,d)$ finishes the case.

4. *$b<c$.* Let $y$ be a best split of $f(a,d)$ and $z$ one of $f(b,c)$. The idea is to exchange the two right parts.

5. If $y\le z$, use $y$ for $f(a,c)$ and $z$ for $f(b,d)$:
$$
\begin{aligned}
f(a,c)&\le f(a,y)+f(y{+}1,c)+w(a,c),\\
f(b,d)&\le f(b,z)+f(z{+}1,d)+w(b,d).
\end{aligned}
$$
By induction on $(y{+}1,z{+}1,c,d)$,
$$
\begin{aligned}
&f(y{+}1,c)+f(z{+}1,d)\\
&\quad\le f(y{+}1,d)+f(z{+}1,c).
\end{aligned}
$$
Add the three lines and use $w(a,c)+w(b,d)\le w(a,d)+w(b,c)$. The right side becomes $f(a,d)+f(b,c)$.

6. If $y>z$, use $z$ for $f(a,c)$ and $y$ for $f(b,d)$:
$$
\begin{aligned}
f(a,c)&\le f(a,z)+f(z{+}1,c)+w(a,c),\\
f(b,d)&\le f(b,y)+f(y{+}1,d)+w(b,d).
\end{aligned}
$$
By induction on $(a,b,z,y)$,
$$f(a,z)+f(b,y)\le f(a,y)+f(b,z).$$
Add the three lines and use the inequality of $w$ as before.

:::

::: {#thm-knuth .theorem name="Knuth's optimization"}

If $w$ satisfies the quadrangle inequality and is monotone, then
$$K(i,j-1)\le K(i,j)\le K(i+1,j),$$
and consequently all values $f(i,j)$ can be computed in $O(n^2)$ time by trying only $k\in[K(i,j-1),K(i+1,j)]$.

:::

::: {.proof}

For $j=i+1$ the bounds are clear from $K(i,i)=i$. Let $j\ge i+2$, and write $F_k(i,j)=f(i,k)+f(k+1,j)$.

1. *Left bound.* Let $p=K(i,j-1)$ and suppose a split $q<p$. @prp-knuth-optimization-table on $(q{+}1,p{+}1,j{-}1,j)$ gives, after adding $f(i,q)-f(i,p)$ to both sides,
$$
\begin{aligned}
&F_q(i,j{-}1)-F_p(i,j{-}1)\\
&\quad\le F_q(i,j)-F_p(i,j).
\end{aligned}
$$

2. The left side is positive, since $p$ is the smallest best split at $j-1$. So $q$ is not best for $(i,j)$. Hence $K(i,j)\ge p$.

3. *Right bound.* Let $p=K(i,j)$, $q=K(i+1,j)$, and suppose $q<p$. @prp-knuth-optimization-table on $(i,i{+}1,q,p)$ gives, in the same way,
$$
\begin{aligned}
&F_q(i,j)-F_p(i,j)\\
&\quad\le F_q(i{+}1,j)-F_p(i{+}1,j).
\end{aligned}
$$

4. The right side is at most $0$, since $q$ is best for $(i+1,j)$. So $q$ is also best for $(i,j)$. This contradicts that $p$ is the smallest best split there.

5. *Time.* Fix $d=j-i\ge1$. The range of $(i,i+d)$ ends where the range of $(i+1,i+d+1)$ begins. So the numbers of splits tried add up to at most
$$K(n-d+1,n)-K(1,d)+(n-d)\le 2n.$$

6. There are fewer than $n$ values of $d$, so the total is $O(n^2)$.

:::

::: {#exm-knuth-1 .example name="Optimal merging cost"}

Merging adjacent piles with cost equal to the combined size has $w(i,j)=S_j-S_{i-1}$ (prefix sums). Then $w(a,c)+w(b,d)=w(a,d)+w(b,c)$, which satisfies the quadrangle inequality with equality, and $w$ is monotone because sizes are non-negative. So the table is filled in $O(n^2)$, using the arrays $K$ computed so far.

:::

Fill the table by increasing $j-i$, store $K(i,j)$ next to $f(i,j)$, and take $K(i,i)=i$ as the initial value. When instead the number of groups $k$ is fixed, divide-and-conquer optimization (@sec-cs-dp-intervals-trees-subsets-divide-and-conquer-dp) computes the $k$ layers in $O(kn\log n)$ time. The optimal-BST algorithm (@sec-cs-dp-intervals-trees-subsets-optimal-bst) is the classic application.

```{=latex}
\begin{algorithm}
\caption{Interval DP with Knuth's range}
\begin{algorithmic}
\INPUT Piles $a_1,\dots,a_n$ and the cost $w$
\OUTPUT The least merging cost $f(1,n)$
\STATE $f(i,i)\gets0$; $K(i,i)\gets i$ for all $i$
\FOR{each interval $(i,j)$, shortest first}
    \STATE $lo\gets K(i,j-1)$; $hi\gets\min\{K(i+1,j),j-1\}$
    \STATE $f(i,j)\gets\infty$
    \FOR{$k=lo$ to $hi$}
        \IF{$f(i,k)+f(k+1,j)<f(i,j)$}
            \STATE $f(i,j)\gets f(i,k)+f(k+1,j)$
            \STATE $K(i,j)\gets k$
        \ENDIF
    \ENDFOR
    \STATE $f(i,j)\gets f(i,j)+w(i,j)$
\ENDFOR
\RETURN $f(1,n)$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-knuth-optimization-1 .animation}
The tables $f(i,j)$ and $K(i,j)$ of @exm-knuth-2 for the piles 1, 1, 2, 3, 1, filled by increasing length; for each interval the splits tried are the range between two neighbouring entries of $K$.
:::
