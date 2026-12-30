---
title: "XOR Basis"
sources: []
requires: []
aliases: [cs/algorithm-topics/xor-basis]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 for the CSES bitwise problems, in our own wording. TODO: add a source. -->

Numbers below $2^b$ are vectors over the field with two elements, and XOR is vector addition. Subset-XOR questions become linear algebra over $\mathbb F_2$, and a small set of numbers, a *basis*, represents all subsets. It tells which values the subset XORs take, how often, and which is the largest or the $k$-th smallest.

::: {#def-xor-basis .definition name="XOR basis"}

For a multiset $S$ of non-negative integers below $2^b$, a *basis* $B\subseteq \operatorname{span}(S)$ is a set of numbers with distinct highest set bits such that every XOR of a subset of $S$ is an XOR of a subset of $B$ (and conversely). The *rank* $r=|B|$.

:::

::: {#thm-xor-basis .theorem name="Building and using a XOR basis"}

Keep an array $\operatorname{bas}[0..b-1]$, initially $0$. To insert $x$: for bit $j$ from $b-1$ down to $0$ with bit $j$ of $x$ set, if $\operatorname{bas}[j]=0$ then set $\operatorname{bas}[j]\gets x$ and stop, otherwise $x\gets x\oplus\operatorname{bas}[j]$. This takes $O(b)$ time per number and ends with a basis, and:

1. the number of distinct subset-XOR values is $2^r$ (all with equal multiplicity $2^{|S|-r}$);
2. the maximum subset XOR is found by starting with $m=0$ and for $j$ from $b-1$ down to $0$ replacing $m$ by $m\oplus\operatorname{bas}[j]$ whenever that increases $m$;
3. after reducing the basis (clearing each leading bit from the other elements), the $k$-th smallest subset XOR ($k$ counted from $0$) is the XOR of the basis elements selected by the binary digits of $k$, the lowest digit selecting the element with the lowest leading bit.

:::

::: {.proof}

1. *Invariant.* Every inserted number is an XOR of stored basis elements and the other way round: reducing $x$ by $\operatorname{bas}[j]$ keeps the span, and a stored element is an XOR of inserted numbers. Distinct leading bits are kept by construction.

2. *Independence and count.* A nonempty XOR of basis elements has the highest bit of its element with the highest leading bit, so it is non-zero. Hence the $2^r$ XORs of subsets of $B$ are distinct. The map from subsets of $S$ to their XORs is linear, with image of size $2^r$ and so with fibres of equal size $2^{|S|-r}$.

3. *Maximum.* Going from the high bit down, a value in the span with top bit set at $j$ can be reached only using $\operatorname{bas}[j]$ and elements below, so greedily making each bit $1$ if possible is optimal (a larger bit outweighs all lower ones).

4. *Order statistics.* In a reduced basis, the leading bit of $\operatorname{bas}[j]$ appears in no other element, so the subset XOR with chosen set $T$ has the leading bits of $T$ set exactly. Comparing two XORs, the largest differing leading bit decides, which is the order of the binary numbers $k$ formed by the chosen elements.

:::

In code, insertion reports whether the rank grew, and $\operatorname{Best}(0)$ is the maximum of part 2.

```{=latex}
\begin{algorithm}
\caption{Insertion and maximum}
\begin{algorithmic}
\STATE $\mathrm{bas}[0..b-1]\gets 0$
\PROCEDURE{Insert}{$x$}
    \FOR{$j=b-1$ down to $0$}
        \IF{bit $j$ of $x$ is $1$}
            \IF{$\mathrm{bas}[j]=0$}
                \STATE $\mathrm{bas}[j]\gets x$
                \RETURN true
            \ENDIF
            \STATE $x\gets x\oplus\mathrm{bas}[j]$
        \ENDIF
    \ENDFOR
    \RETURN false
\ENDPROCEDURE
\PROCEDURE{Best}{$m$}
    \FOR{$j=b-1$ down to $0$}
        \IF{$m\oplus\mathrm{bas}[j]>m$}
            \STATE $m\gets m\oplus\mathrm{bas}[j]$
        \ENDIF
    \ENDFOR
    \RETURN $m$
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

To reduce the basis for part 3, take $j=0,1,\dots,b-1$ with $\operatorname{bas}[j]\ne0$ and replace every $\operatorname{bas}[i]$, $i>j$, that has bit $j$ set by $\operatorname{bas}[i]\oplus\operatorname{bas}[j]$. List these $r$ elements by increasing $j$. For $0\le k<2^r$, digit $i$ of $k$, counted from the lowest, selects element $i$ of the list.

::: {#exm-xor-basis-1 .example name="Numbers 5, 3, 6"}

Insert $5=101_2$: $\operatorname{bas}[2]=5$. Insert $3=011_2$: bit $1$ is set and $\operatorname{bas}[1]=0$, so $\operatorname{bas}[1]=3$. Insert $6=110_2$: bit $2$ set, so $x=6\oplus5=3$; bit $1$ set, so $x=3\oplus3=0$, which adds nothing. The rank is $2$, the subset XORs are $\{0,3,5,6\}$, and the maximum is $5\oplus 3=6$.

:::

::: {#fig-xor-basis-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \r/\row/\n in {0/{1,0,1}/5,1/{0,1,1}/3,2/{1,1,0}/6} {
  \foreach \v [count=\c from 0] in \row {
    \ifnum\v=1 \draw[hl cell] (0.6*\c,-0.7*\r) rectangle +(0.6,0.6);
    \else \draw[cell frame] (0.6*\c,-0.7*\r) rectangle +(0.6,0.6);\fi
    \node[lab] at (0.6*\c+0.3,-0.7*\r+0.3) {$\v$};
  }
  \node[lab,anchor=west] at (2,-0.7*\r+0.3) {$\n$};
}
\node[lab,tick,anchor=west] at (3,0.3) {$\operatorname{bas}[2]$};
\node[lab,tick,anchor=west] at (3,-0.4) {$\operatorname{bas}[1]$};
\node[lab,tick,anchor=west] at (3,-1.1) {$6=5\oplus3$, dependent};
\end{tikzpicture}
\end{center}
```

@exm-xor-basis-1: the inserted numbers as bit vectors; $5$ and $3$ become basis elements, $6=5\oplus3$ reduces to $0$.

:::

## Membership and minimum

The values $x\oplus y$ with $y$ in the span can also be minimised. Start at $m=x$ and, for $j$ from $b-1$ down to $0$, keep $m\oplus\operatorname{bas}[j]$ whenever it is smaller than $m$. The reason is the one for the maximum.

So $x$ is in the span exactly when this minimum is $0$. In that case $2^{|S|-r}$ subsets of $S$ have XOR $x$, by part 1 of @thm-xor-basis, and otherwise none has. $\operatorname{Best}(x)$ is the maximum of $x\oplus y$. Vectors longer than a machine word are inserted in the same way, stored as bitsets.

## Cycles in a weighted graph

Which values does the XOR of the edge weights take over the closed walks from a vertex $a$? A walk may repeat vertices and edges.

Take a spanning tree of a connected graph and let $d(v)$ be the XOR of the weights on the tree path from the root to $v$. Each non-tree edge $uv$ of weight $w$ closes a cycle with value $z=d(u)\oplus d(v)\oplus w$. The values of the closed walks from $a$ are exactly the span of all these $z$, for every $a$.

*Proof.* A tree edge has $w=d(u)\oplus d(v)$. So every step $uv$ of a walk contributes $d(u)\oplus d(v)$, plus $z$ if $uv$ is not a tree edge. The terms $d$ cancel along a closed walk, so its value is an XOR of values $z$. Conversely, go from $a$ along the tree to $u$, cross $uv$ and return from $v$ along the tree to $a$. This closed walk has value $z$. Such walks can be joined at $a$, so every XOR of values $z$ occurs. $\square$

The same cycles describe the edge sets in which every vertex has even degree. Each non-tree edge with the tree path between its ends is a *fundamental cycle*. Every even set is the symmetric difference of the fundamental cycles of its non-tree edges.

*Proof.* Add those cycles to the even set by symmetric difference. The result is even and has only tree edges. A non-empty set of tree edges has a leaf of degree $1$, so the result is empty. $\square$

## Bases of ranges

One structure can hold a basis of every range $a_l,\dots,a_r$ of an array that ends at $r$. Give each basis element a label $t$: it is an XOR of numbers $a_i$ with $i\ge t$. Insert $a_1,a_2,\dots$ in order, and let each slot keep the element with the latest label.

```{=latex}
\begin{algorithm}
\caption{Insertion with labels, called as Insert($a_t,t$)}
\begin{algorithmic}
\PROCEDURE{Insert}{$x,t$}
    \FOR{$j=b-1$ down to $0$}
        \IF{bit $j$ of $x$ is $1$}
            \IF{$\mathrm{bas}[j]=0$}
                \STATE $\mathrm{bas}[j]\gets x$; $\mathrm{lab}[j]\gets t$
                \RETURN
            \ENDIF
            \IF{$\mathrm{lab}[j]<t$}
                \STATE swap $x$ with $\mathrm{bas}[j]$
                \STATE swap $t$ with $\mathrm{lab}[j]$
            \ENDIF
            \STATE $x\gets x\oplus\mathrm{bas}[j]$
        \ENDIF
    \ENDFOR
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

After $a_1,\dots,a_r$, the elements with label $\ge l$ form a basis of $a_l,\dots,a_r$. So maximum and membership for this range use only the slots with $\mathrm{lab}[j]\ge l$. Keep a copy of the arrays for each $r$, or answer the queries in order of $r$. In @exm-xor-basis-1 the slots end as $\operatorname{bas}[2]=6$ with label $3$ and $\operatorname{bas}[1]=3$ with label $2$.

*Proof.* Let $(x,t)$ be the pair in hand. The claim is that for every $l$, the numbers with label $\ge l$, among the slots and the pair in hand, span the same space as $a_l,\dots,a_r$. By induction on $r$, it holds when $a_r$ is picked up. A swap changes no pair. In the step $x\gets x\oplus\operatorname{bas}[j]$ the slot's label $s$ is at least $t$. For $l\le t$ both numbers count before and after, so the span stays. For $l>t$ the pair in hand does not count. At the end $x$ is stored or $0$, and the slots have distinct leading bits, so they are independent. $\square$
