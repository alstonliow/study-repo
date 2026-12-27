---
title: "Divide-and-Conquer DP Optimization"
sources: []
requires: [cs/algorithm-design/subproblem-design]
aliases: [cs/algorithm-design/divide-and-conquer-dp]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-01 for the CSES partition problems, in our own wording. TODO: add a source. -->

Many dynamic programs split a sequence into $k$ groups:
$$f_j(i)=\min_{0\le p<i}\bigl(f_{j-1}(p)+c(p,i)\bigr),$$
where $c(p,i)$ is the cost of the group $(p,i]$. Computing a layer $f_j$ naively takes $O(n^2)$ time. If the best split point moves monotonically, a layer takes $O(n\log n)$.

::: {#def-dc-opt .definition name="Optimal split point"}

Let $\mathrm{opt}_j(i)$ be the smallest $p$ attaining the minimum in the recurrence for $f_j(i)$. The recurrence has the *monotone split property* if $\mathrm{opt}_j(i)\le\mathrm{opt}_j(i+1)$ for all $i$.

:::

::: {#thm-dc-opt-monotone .theorem name="Quadrangle condition implies monotonicity"}

If $c$ satisfies the quadrangle inequality
$$c(a,c')+c(b,d)\le c(a,d)+c(b,c')\qquad(a\le b\le c'\le d),$$
then the recurrence has the monotone split property.

:::

::: {.proof}

1. Take $i<i'$, let $p=\mathrm{opt}(i)$ and $q=\mathrm{opt}(i')$, and suppose $q<p$.

2. Since $p$ is the smallest optimum for $i$ and $q<p$, we have $f(q)+c(q,i)-f(p)-c(p,i)>0$.

3. The quadrangle inequality with $a=q$, $b=p$, $c'=i$, $d=i'$ gives $c(q,i')-c(p,i')\ge c(q,i)-c(p,i)$.

4. Adding $f(q)-f(p)$ to both sides of step 3 and using step 2 shows $f(q)+c(q,i')>f(p)+c(p,i')$, so $q$ is not optimal for $i'$, a contradiction. Hence $p\le q$. $\square$

:::

::: {#thm-dc-opt-algorithm .theorem name="Divide and conquer on a layer"}

If the split property holds and $c(p,i)$ can be evaluated in $O(1)$ time, a layer is computed by the recursion $\mathrm{solve}(l,r,p_{lo},p_{hi})$: take $m=\lfloor(l+r)/2\rfloor$, find $\mathrm{opt}(m)$ by scanning $p\in[p_{lo},\min(m-1,p_{hi})]$, then recurse on $(l,m-1,p_{lo},\mathrm{opt}(m))$ and $(m+1,r,\mathrm{opt}(m),p_{hi})$. A layer costs $O(n\log n)$ and $k$ layers $O(kn\log n)$.

:::

::: {.proof}

1. Correctness follows from monotonicity: the optimum for $i<m$ is at most $\mathrm{opt}(m)$ and for $i>m$ at least $\mathrm{opt}(m)$.

2. At each recursion depth the scanned ranges overlap only at endpoints, so they have total length $O(n)$.

3. The depth is $O(\log n)$. $\square$

:::

::: {#exm-dc-opt-1 .example name="Splitting an array into $k$ groups"}

To split $x_1,\dots,x_n$ into $k$ groups minimising the sum of $(\text{group sum})^2$, take $c(p,i)=(S_i-S_p)^2$ with prefix sums $S$. Since $x\mapsto x^2$ is convex, $c$ satisfies the quadrangle inequality, so each layer is solved by Theorem @thm-dc-opt-algorithm. Group costs such as "number of distinct values" are evaluated by moving two pointers while the recursion runs, which keeps the amortised cost of $c$ low.

:::

```{=latex}
\begin{algorithm}
\caption{Divide and conquer on a layer}
\begin{algorithmic}
\INPUT $f_{j-1}$, $c$ and $n$
\OUTPUT $f_j(i)$ for $j\le i\le n$
\PROCEDURE{Solve}{$l,r,lo,hi$}
    \IF{$l>r$}
        \RETURN
    \ENDIF
    \STATE $m\gets\lfloor(l+r)/2\rfloor$; $f_j(m)\gets\infty$
    \FOR{$p=lo$ to $\min\{m-1,hi\}$}
        \STATE $v\gets f_{j-1}(p)+c(p,m)$
        \IF{$v<f_j(m)$}
            \STATE $f_j(m)\gets v$; $p^*\gets p$
        \ENDIF
    \ENDFOR
    \STATE \CALL{Solve}{$l,m-1,lo,p^*$}
    \STATE \CALL{Solve}{$m+1,r,p^*,hi$}
\ENDPROCEDURE
\STATE \CALL{Solve}{$j,n,j-1,n-1$}
\end{algorithmic}
\end{algorithm}
```

::: {#fig-divide-and-conquer-dp-1 .animation}
The recursion of @exm-dc-opt-2: each call takes the middle index, scans only the split points between its two bounds, and passes the best one down as a bound to its two halves.
:::

The condition is easy to check by the "inequality of mixed differences": $c(a,d)-c(b,d)$ must be non-increasing in $d$... for $a<b$ the difference $c(b,d)-c(a,d)$ must be monotone in $d$. When the layers are not needed one at a time, the convex hull trick (@sec-cs-dp-intervals-trees-subsets-convex-hull-trick) or Knuth's optimization (@sec-cs-dp-intervals-trees-subsets-knuth-optimization) may apply.
