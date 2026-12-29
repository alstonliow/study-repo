---
title: "Convex Hull Trick"
sources: []
requires: [cs/algorithm-design/subproblem-design]
aliases: [cs/algorithm-topics/convex-hull-trick, cs/computational-geometry/convex-hull-trick]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 for the CSES problems Monster Game I and II and Lines and Queries I, in our own wording. TODO: add a source. -->

In a dynamic program of the form $f(i)=\min_{j<i}\bigl(f(j)+a_j\,x_i\bigr)$ each earlier $j$ is a line with slope $a_j$ and intercept $f(j)$, and $f(i)$ is the lowest of these lines at the point $x_i$. Scanning all of them costs $O(n^2)$. Keeping only the lines that can ever be lowest makes each query fast. A run in numbers is @exm-convex-hull-trick-dp.

::: {#def-lower-envelope .definition name="Lower envelope"}

For lines $\ell_j(x)=m_jx+b_j$, the *lower envelope* is $E(x)=\min_j\ell_j(x)$. A line is *useful* if it attains $E(x)$ at some $x$. The envelope is a concave piecewise linear function.

:::

::: {#thm-convex-hull-trick .theorem name="Convex hull trick"}

Let the lines be added in order of strictly decreasing slope $m_1>m_2>\dots$ and let $\ell_1,\dots,\ell_t$ be the useful ones so far, kept in a stack. A new line $\ell$ is added by popping the top line $\ell_t$ while $t\ge2$ and $\ell_t$ is not useful with respect to $\ell_{t-1}$ and $\ell$, that is while

$$
(b-b_{t-1})(m_{t-1}-m_t)\le(b_t-b_{t-1})(m_{t-1}-m).
$$

A query at $x$ is answered by binary search in $O(\log n)$ time, or, if the query points never decrease, by a pointer that only moves forward. Then $n$ lines and queries cost $O(n)$ in total, and $O(n\log n)$ with binary search.

:::

::: {.proof}

1. *Which lines are useless.* Let $x(\ell_a,\ell_b)=(b_b-b_a)/(m_a-m_b)$ be the crossing point. For $m_{t-1}>m_t>m$ the line $\ell_t$ can be lowest only between its crossings with $\ell_{t-1}$ and with $\ell$, so it is useless if $x(\ell_{t-1},\ell)\le x(\ell_{t-1},\ell_t)$. Clearing the positive denominators gives the displayed test.

2. *The crossings stay increasing,* by induction on the lines added. Let $x_k=x(\ell_k,\ell_{k+1})$, so $x_1<x_2<\dots$. When the popping stops with $t\ge2$, $x(\ell_{t-1},\ell)>x_{t-1}$. Then $\ell$, whose slope is smaller than $m_t$, crosses $\ell_t$ even later: $x(\ell_t,\ell)>x(\ell_{t-1},\ell)>x_{t-1}$.

3. So line $k$ of the stack is strictly the lowest of them for $x_{k-1}<x<x_k$. A popped line was nowhere below both of the lines around it, and adding lines only lowers the minimum, so it is never needed again.

4. *Cost.* Each line is pushed once and popped at most once.

5. *Query.* Line $k$ is optimal on $[x_{k-1},x_k]$. The test "line $k+1$ is at most line $k$ at $x$" holds exactly while $x_k\le x$, so binary search finds the first $k$ where it fails.

:::

**Equal slopes.** Of two parallel lines only the lower one can ever be useful. If the new slope equals the top slope, discard the new line when its intercept is not smaller; otherwise pop the top and go on with the usual test.

```{=latex}
\begin{algorithm}
\caption{Convex hull trick for a minimum}
\begin{algorithmic}
\INPUT stack of lines $(m_k,b_k)$, $k=0,\dots,h-1$, empty at first; $p\gets0$
\COMMENT{slopes are added in non-increasing order}
\PROCEDURE{Add}{$m,b$}
    \IF{$h>0$ and $m=m_{h-1}$}
        \IF{$b\ge b_{h-1}$}
            \RETURN
        \ENDIF
        \STATE pop
    \ENDIF
    \WHILE{$h\ge2$ and $(b-b_{h-2})(m_{h-2}-m_{h-1})$ $\le(b_{h-1}-b_{h-2})(m_{h-2}-m)$}
        \STATE pop
    \ENDWHILE
    \STATE $p\gets\min(p,h)$
    \STATE push $(m,b)$
\ENDPROCEDURE
\PROCEDURE{Query}{$x$}
    \COMMENT{$h\ge1$; the values of $x$ never decrease}
    \WHILE{$p+1<h$ and $m_{p+1}x+b_{p+1}\le m_px+b_p$}
        \STATE $p\gets p+1$
    \ENDWHILE
    \RETURN $m_px+b_p$
\ENDPROCEDURE
\PROCEDURE{QueryAnyOrder}{$x$}
    \STATE $lo\gets0$; $hi\gets h-1$
    \WHILE{$lo<hi$}
        \STATE $k\gets\lfloor(lo+hi)/2\rfloor$
        \IF{$m_{k+1}x+b_{k+1}\le m_kx+b_k$}
            \STATE $lo\gets k+1$
        \ELSE
            \STATE $hi\gets k$
        \ENDIF
    \ENDWHILE
    \RETURN $m_{lo}x+b_{lo}$
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

The line $p\gets\min(p,h)$ must stand in Add: after several additions without a query, a position of the stack can hold a new line that the pointer has not tested.

For a **maximum**, add $(-m,-b)$ and negate the answer; the original slopes must then be non-decreasing. The products in the pop test can exceed 64 bits, for example with slopes up to $10^9$ and intercepts up to $10^{18}$; compute them in 128 bits (`__int128` in C++).

::: {#exm-convex-hull-trick-1 .example name="Three lines"}

The lines $-x+4$, $-2x+7$, $-3x+9$ have decreasing slopes. The crossing of the first two is at $x=3$, that of the first and last at $x=2.5\le3$, so the middle line is useless: at $x=2.5$ the three values are $1.5$, $2$, $1.5$. The envelope is $-x+4$ for $x\le2.5$ and $-3x+9$ afterwards.

:::

::: {#fig-convex-hull-trick-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=0.5cm]
\draw[gridline] (0,0) -- (5,0);
\draw[faint] (0,4) -- (5,-1);
\draw[faint] (0,7) -- (5,-3);
\draw[faint] (0,9) -- (5,-6);
\draw[hl] (0,4) -- (2.5,1.5) -- (5,-6);
\end{tikzpicture}
\end{center}
```

@exm-convex-hull-trick-1: the three lines and the lower envelope (highlighted). The line with slope $-2$ lies above the envelope at the crossing of the other two.

:::

## Lines in any order: Li Chao tree

<!-- Added 2026-12-28: Li Chao tree as a section, our own wording. -->

If slopes arrive in no particular order, the stack no longer works. If the query points $x_1<\dots<x_s$ are known in advance, build a segment tree over them in which each node stores at most one line. Two lines cross at most once, so of two lines the one that loses at the middle of a node can still win in only one half. A run in numbers is @exm-convex-hull-trick-li-chao.

```{=latex}
\begin{algorithm}
\caption{Li Chao tree for a minimum}
\begin{algorithmic}
\INPUT node $v$ with the points $x_l,\dots,x_r$; a line $g$
\PROCEDURE{Insert}{$v,l,r,g$}
    \IF{$v$ holds no line}
        \STATE store $g$ at $v$
        \RETURN
    \ENDIF
    \STATE $k\gets\lfloor(l+r)/2\rfloor$
    \IF{$g(x_k)$ is below the line of $v$ at $x_k$}
        \STATE swap $g$ with the line of $v$
    \ENDIF
    \IF{$l=r$}
        \RETURN
    \ENDIF
    \IF{$g(x_l)$ is below the line of $v$ at $x_l$}
        \STATE \CALL{Insert}{left child,$l,k,g$}
    \ELSE
        \STATE \CALL{Insert}{right child,$k+1,r,g$}
    \ENDIF
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

The query at $x_i$ is the minimum, at $x_i$, of the lines stored on the path from the root to the leaf of $i$; it may stop at the first empty node, below which nothing is stored.

::: {#prp-li-chao .proposition name="Li Chao tree"}

After any insertions, the query at every $x_i$ returns the minimum of all inserted lines. An insertion and a query take $O(\log s)$ time.

:::

::: {.proof}

1. It is enough that Insert at $v$ keeps the minimum over the paths through $v$ for every point of $v$. It goes down one level at a time, so use induction from the leaves up.

2. After the swap the line of $v$ is at most $g$ at $x_k$. At a leaf this settles it.

3. If $g$ is lower at $x_l$, the two lines cross before $x_k$, and $g$ is not lower at any point from $x_k$ on. So only the left half still needs $g$.

4. Otherwise $g$ is not lower at $x_l$ or at $x_k$, hence nowhere between them, because the difference of two lines is linear. So only the right half can need $g$.

5. Each operation visits one node per level.

:::
