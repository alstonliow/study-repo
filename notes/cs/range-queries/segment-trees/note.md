---
title: "Segment Trees"
sources: []
requires: [cs/data-structures/interfaces]
aliases: [cs/data-structures/segment-trees]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 for the CSES range-query problems, in our own wording. TODO: add a source once the owner picks a lecture or textbook reference. -->

A Fenwick tree (@sec-cs-range-queries-fenwick-trees) needs an invertible operation such as $+$. A *segment tree* works for any associative operation $\star$ (sum, minimum, maximum, gcd, matrix product), and it is the usual tool for "update one entry, query a range".

::: {#def-segment-tree .definition name="Segment tree"}

Let $a_0,\dots,a_{n-1}$ be values in a set with an associative operation $\star$. The segment tree is a binary tree whose leaves are $a_0,\dots,a_{n-1}$ and in which each internal node $v$ stores $s(v)=s(\text{left})\star s(\text{right})$, the value of $\star$ over the interval of positions below $v$. The root covers $[0,n-1]$, and a node covering $[l,r]$ with $l<r$ has children covering $[l,m]$ and $[m+1,r]$, where $m=\lfloor (l+r)/2\rfloor$. Operations:

- $\operatorname{update}(i,x)$: set $a_i\gets x$, then recompute the stored values on the path from leaf $i$ to the root;
- $\operatorname{query}(i,j)$: return $a_i\star\dots\star a_j$, found by descending from the root: a node whose interval lies inside $[i,j]$ returns its stored value, a node whose interval is disjoint from $[i,j]$ returns the neutral element, and any other node combines the answers of its two children.

:::

::: {#thm-segment-tree .theorem name="Segment tree"}

The tree has at most $2n-1$ nodes and height $\lceil\log_2 n\rceil$, it is built in $O(n)$ time, and both $\operatorname{update}$ and $\operatorname{query}$ take $O(\log n)$ time.

:::

::: {.proof}

1. *Size and build.* A binary tree with $n$ leaves in which every internal node has two children has $n-1$ internal nodes. Each stored value is one application of $\star$ to the values of the children, so the build is $O(n)$.

2. *Height.* A node at depth $d$ covers at most $\lceil n/2^{\,d}\rceil$ positions, so after $\lceil\log_2 n\rceil$ halvings an interval has length $1$.

3. *Update.* Only the nodes whose interval contains $i$ change, and these form one root-to-leaf path, which has at most $\lceil\log_2 n\rceil+1$ nodes.

4. *Query correctness.* The nodes returning a stored value are *maximal* nodes inside $[i,j]$, because their parent was split. Their intervals are disjoint and their union is $[i,j]$, and associativity lets us combine them left to right, so the result is $a_i\star\dots\star a_j$.

5. *Query time.* At each depth at most two nodes are split: a node is split only if its interval contains an endpoint of $[i,j]$ strictly inside it, and each of the two endpoints lies in one node per depth. So at most four nodes are visited per depth, giving $O(\log n)$.

:::

::: {#exm-segment-trees-1 .example name="Range minimum"}

For $a=(5,3,8,1,4,7,2,6)$ with $\star=\min$ the stored values are $3,1,4,2$ on the level above the leaves, $1,2$ above them, and $1$ at the root. The query $\operatorname{query}(2,6)$ uses the maximal nodes $[2,3]$, $[4,5]$ and $[6,6]$, with values $1$, $4$ and $2$, so the answer is $1$.

:::

::: {#fig-segment-trees-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.9cm,y=0.9cm]
\foreach \i/\v in {0/5,1/3,2/8,3/1,4/4,5/7,6/2,7/6} {
  \draw[cell frame] (\i,0) rectangle +(0.9,0.6); \node[lab] at (\i+0.45,0.3) {$\v$};
}
\foreach \i/\v in {0/3,2/1,4/4,6/2} {
  \draw[cell frame] (\i,1) rectangle +(1.9,0.6); \node[lab] at (\i+0.95,1.3) {$\v$};
}
\foreach \i/\v in {0/1,4/2} {
  \draw[cell frame] (\i,2) rectangle +(3.9,0.6); \node[lab] at (\i+1.95,2.3) {$\v$};
}
\draw[cell frame] (0,3) rectangle +(7.9,0.6); \node[lab] at (3.95,3.3) {$1$};
\draw[hl cell] (2,1) rectangle +(1.9,0.6);
\draw[hl cell] (4,1) rectangle +(1.9,0.6);
\draw[hl cell] (6,0) rectangle +(0.9,0.6);
\end{tikzpicture}
\end{center}
```

@exm-segment-trees-1: one row per level, each box labelled with the minimum of the positions it covers. The three highlighted boxes are the maximal nodes of $\operatorname{query}(2,6)$.

:::

The three operations are short recursive procedures on a node $v$ that covers $[l,r]$, with $m=\lfloor (l+r)/2\rfloor$; the children of $v$ are $2v$ (covering $[l,m]$) and $2v+1$ (covering $[m+1,r]$), the root is $v=1$ with $[l,r]=[0,n-1]$, and $e$ is the neutral element of $\star$.

```{=latex}
\begin{algorithm}
\caption{Segment tree operations}
\begin{algorithmic}
\INPUT Array $a[0..n-1]$, operation $\star$ with neutral element $e$
\PROCEDURE{Build}{$v,l,r$}
    \IF{$l=r$}
        \STATE $s(v)\gets a_l$
    \ELSE
        \STATE Build$(2v,l,m)$; Build$(2v+1,m+1,r)$
        \STATE $s(v)\gets s(2v)\star s(2v+1)$
    \ENDIF
\ENDPROCEDURE
\PROCEDURE{Update}{$v,l,r,i,x$}
    \IF{$l=r$}
        \STATE $s(v)\gets x$
    \ELSE
        \STATE Update the child whose interval contains $i$
        \STATE $s(v)\gets s(2v)\star s(2v+1)$
    \ENDIF
\ENDPROCEDURE
\PROCEDURE{Query}{$v,l,r,i,j$}
    \IF{$j<l$ or $r<i$}
        \RETURN $e$
    \ENDIF
    \IF{$i\le l$ and $r\le j$}
        \RETURN $s(v)$
    \ENDIF
    \RETURN Query$(2v,l,m,i,j)\star$ Query$(2v+1,m+1,r,i,j)$
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

::: {#fig-segment-trees-2 .animation}
The tree of @exm-segment-trees-1 for $\star=\min$: the build, then $\operatorname{query}(2,6)$, then $\operatorname{update}(3,9)$.
:::

**Array size.** Keep the values in one array, indexed by $v$. With $N$ the least power of two $\ge n$, every $v$ is below $2N$; if you do not want to compute $N$, allocate $4n$ entries. Sums of many large entries need `long long`.

## Several numbers in a node

For the largest sum of a block of consecutive entries, the two answers of the children are not enough: the best block may cross the middle. Each node therefore keeps four numbers about its segment: the total $t$, the best prefix sum $p$, the best suffix sum $q$ and the best block sum $b$, where the empty prefix, suffix and block (sum $0$) are allowed.

::: {#prp-segment-tree-best-block .proposition name="Largest block sum in a segment tree"}

If the segment $A$ is followed by the segment $B$, the numbers of $AB$ are

$$
\begin{aligned}
t&=t_A+t_B,\\
p&=\max(p_A,\;t_A+p_B),\\
q&=\max(q_B,\;t_B+q_A),\\
b&=\max(b_A,\;b_B,\;q_A+p_B).
\end{aligned}
$$

A leaf with entry $x$ is $(x,x^+,x^+,x^+)$, where $x^+=\max(x,0)$. The empty segment is $(0,0,0,0)$, and it is the neutral element.

:::

::: {.proof}

1. *Prefix.* A prefix of $AB$ either lies in $A$, or is all of $A$ followed by a prefix of $B$. The suffix is symmetric.

2. *Block.* A block of $AB$ lies in $A$, or in $B$, or is a suffix of $A$ followed by a prefix of $B$; the two parts of the last kind can be chosen independently.

3. *Associativity and identity.* The rule turns the numbers of $A$ and $B$ into the numbers of the sequence $AB$. So both bracketings of $ABC$ give the numbers of $ABC$, and joining the empty sequence changes nothing.

:::

So a query must return the whole tuple and combine the parts from left to right; the answer is its $b$. If the block has to be non-empty, use the leaf $(x,x,x,x)$ and give the empty segment $p=q=b=-\infty$. @exm-segment-trees-best-block runs the four numbers on eight entries.

Brackets work the same way. A node keeps the number $m$ of matched pairs, of unmatched `(` ($o$) and of unmatched `)` ($c$). Joining $A$ and $B$ makes $k=\min(o_A,c_B)$ new pairs, giving $(m_A+m_B+k,\;o_A+o_B-k,\;c_A+c_B-k)$; a longest correct bracket subsequence of a segment has length $2m$.

## Descending the tree

Which is the first position $k\ge i$ with $a_k\ge x$? Let every node store the maximum of its segment. A subtree whose maximum is below $x$ cannot hold the answer, so search the left child first and skip such subtrees.

```{=latex}
\begin{algorithm}
\caption{First position $k\ge i$ with $a_k\ge x$}
\begin{algorithmic}
\INPUT Tree of maxima $s$; call $\mathrm{Find}(1,0,n-1)$
\OUTPUT The position $k$, or "none"
\PROCEDURE{Find}{$v,l,r$}
    \IF{$r<i$ or $s(v)<x$}
        \RETURN "none"
    \ENDIF
    \IF{$l=r$}
        \RETURN $l$
    \ENDIF
    \STATE $k\gets$ Find$(2v,l,m)$
    \IF{$k\ne$ "none"}
        \RETURN $k$
    \ENDIF
    \RETURN Find$(2v+1,m+1,r)$
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

::: {#prp-segment-tree-descent .proposition name="Cost of the descent"}

The procedure returns the first position $k\ge i$ with $a_k\ge x$, or "none", in $O(\log n)$ time.

:::

::: {.proof}

1. *Correctness.* A skipped node holds no valid position, and the left child is searched before the right one.

2. A node with $l<i\le r$ contains $i$ strictly after its left end. There is at most one per depth, and a call with $r<i$ is a child of one of them.

3. A node with $l\ge i$ and $s(v)\ge x$ is certain to succeed. After the first such node, the search walks down one path and ends.

4. A node with $l\ge i$ and $s(v)<x$ returns at once. Its parent is a node of step 2 or lies on the path of step 3, so there are at most two such calls per depth.

:::

The first position in the whole array is the case $i=0$; @exm-segment-trees-descent traces a case with $i>0$.

Some updates change only some entries of a range, and each entry only a few times (for example, "replace $a_k$ by its number of divisors", which leaves $1$ and $2$ fixed). Then recurse only into nodes whose maximum says that something below still changes (here: exceeds $2$), and update those leaves one by one.

Range *updates* that change every entry of a range need lazy propagation (@sec-cs-range-queries-lazy-propagation).
