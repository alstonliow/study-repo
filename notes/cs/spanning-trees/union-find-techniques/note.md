---
title: "Union-Find Techniques"
sources: []
requires: [cs/spanning-trees/union-find, math/discrete/graph/connectivity]
aliases: [cs/algorithm-patterns/union-find-techniques]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-24 in our own words (stage 4 of the algorithms path, approved by the owner; technique notes, owner decision 2026-12-24). No registered source; TODO: add a source if one is integrated later. -->

Union–find (@def-union-find) answers whether two elements are in the same set. What else can be kept with the sets, and what can it do when a fact also says how two elements differ, or when things are removed instead of joined?

## Numbers kept with the sets

*Sizes and the number of sets.* Store at every root the size of its set, and join the smaller tree under the larger one, which replaces the rank. Start a counter at $n$ and lower it by $1$ whenever two different roots are joined: it is the number of sets. In C++ the function cannot be called `union`, which is a keyword.

*Pairs that become connected.* When two sets with $s$ and $t$ elements are joined, exactly $s\cdot t$ pairs of elements become connected for the first time. Suppose the edges of a graph are added in order of increasing weight and the joining edge has weight $w$. Then $w$ is the smallest possible largest weight on a path between the two elements of such a pair: a path with only smaller weights would have connected them before. So a sum over all pairs is collected edge by edge, in `long long`.

## The next free element

Positions $1,\dots,n$ are used up one after another, and we want the first free position from $i$ on. Scanning over used positions again and again takes $O(n^2)$ time.

::: {#prp-next-free .proposition name="The next free position"}

Use a forest on $1,\dots,n+1$ in which every element starts as a root. When a free position $i$ is used up, make it a child of `find(i+1)`. Then `find(i)` is the smallest free position from $i$ on, or $n+1$ if there is none. With path compression, $m$ operations take $O(m\log n)$ time.

:::

::: {.proof}

1. A position is a root exactly as long as it is free, and $n+1$ is always a root.

2. Every used position points to a later one, and all positions that it jumps over are used. This holds when $i$ is used up, because `find(i+1)` is the first free position after $i$. Path compression replaces a pointer by one that ends where a chain of such pointers ends, so it holds then too.

3. So `find(i)` stops at the first free position from $i$ on. Using up a position is one `find` and makes one root the child of another, so the time is that of @prp-path-compression.

:::

To use up all free positions in $[l,r]$, start with $i=$ `find(l)`, and while $i\le r$ use up $i$ and continue with `find(i)`. Every position is used up at most once, however many intervals there are.

## Facts about two kinds

Each element $x$ is of one of two kinds $c(x)\in\{0,1\}$, and the kinds are not given. A *fact* $(x,y,r)$ says $c(x)\oplus c(y)=r$: $r=0$ for the same kind, $r=1$ for different kinds. Facts arrive one by one, and a fact that contradicts those accepted before is to be rejected.

::: {#def-relation-union-find .definition name="Union-find with a relation"}

Keep a disjoint-set forest (@def-disjoint-set-forest) and with every element $x$ one bit $q(x)$, meant as its kind relative to its parent $p(x)$:
$$q(x)=c(x)\oplus c(p(x)).$$
A root counts as its own parent and has $q=0$. At the start every element is a root.

1. `find(x)` returns the root $a$ of $x$ and the bit $s$ of $x$ relative to $a$, the XOR of $q$ along the path from $x$ to $a$. Path compression makes every vertex $y$ of that path a child of $a$, with $q(y)$ the XOR from $y$ to $a$.
2. To add the fact $(x,y,r)$, let `find` give $(a,s)$ for $x$ and $(b,t)$ for $y$. If $a=b$, accept it when $r=s\oplus t$ and reject it otherwise. If $a\ne b$, accept it: hang one root under the other by rank and give that root the bit
$$s\oplus t\oplus r.$$

:::

Written recursively, `find(x)` first calls `find` on $p(x)$, which makes $q(p(x))$ relative to the root; then it sets $q(x)\gets q(x)\oplus q(p(x))$ and $p(x)\gets a$.

::: {#fig-union-find-techniques-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {$a$};
\node[small vertex] (b) at (0,-1.4) {$b$};
\node[small vertex] (c) at (0,-2.8) {$c$};
\node[small vertex, fill=accentLight, draw=accent] (d) at (0,-4.2) {$d$};
\draw[->] (b) -- node[lab, right] {$1$} (a);
\draw[->] (c) -- node[lab, right] {$0$} (b);
\draw[->] (d) -- node[lab, right] {$1$} (c);
\draw[emph,->] (1.0,-1.8) -- (2.4,-1.8);
\node[lab,tick] at (1.7,-1.45) {\texttt{find(d)}};
\node[small vertex] (a2) at (4.8,-0.6) {$a$};
\node[small vertex] (b2) at (3.4,-2.4) {$b$};
\node[small vertex] (c2) at (4.8,-2.4) {$c$};
\node[small vertex, fill=accentLight, draw=accent] (d2) at (6.2,-2.4) {$d$};
\draw[->] (b2) -- node[edge label] {$1$} (a2);
\draw[->] (c2) -- node[edge label] {$1$} (a2);
\draw[->] (d2) -- node[edge label] {$0$} (a2);
\end{tikzpicture}
\end{center}
```

The bit on an edge is the kind of the child relative to its parent. `find(d)` replaces the bits by those relative to the root $a$, the XOR along the old path: $d$ gets $1\oplus0\oplus1=0$, so $d$ and $a$ are of the same kind.

:::

::: {#prp-relation-union-find .proposition name="The stored bits stay right"}

At every moment, a choice $c$ of kinds satisfies all accepted facts if and only if $q(x)=c(x)\oplus c(p(x))$ for every element $x$. Such a choice always exists, and a rejected fact holds in none of them.

:::

::: {.proof}

1. At the start there are no facts, and every element is a root with $q(x)=0=c(x)\oplus c(x)$: both conditions hold for every $c$.

2. Let the claim hold and $c$ satisfy the accepted facts. Along a path $x=y_0,\dots,y_k=a$ to the root the inner kinds cancel:
$$\begin{aligned}
\bigoplus_{i<k}q(y_i)&=\bigoplus_{i<k}\bigl(c(y_i)\oplus c(y_{i+1})\bigr)\\
&=c(x)\oplus c(a).
\end{aligned}$$

3. *Path compression.* By step 2 the new bit $Q(y_i)$ is $c(y_i)\oplus c(a)$, right for the new parent $a$. Conversely, let $c$ be right for the new bits. The old bits satisfy $q(y_i)=Q(y_i)\oplus Q(y_{i+1})$, with $Q(a)=0$, so
$$\begin{aligned}
q(y_i)&=\bigl(c(y_i)\oplus c(a)\bigr)\\
&\qquad\oplus\bigl(c(y_{i+1})\oplus c(a)\bigr)\\
&=c(y_i)\oplus c(y_{i+1}).
\end{aligned}$$
So the same choices $c$ are right before and after.

4. *Joining $a\ne b$*, say with $b$ under $a$. The conditions of all elements other than $b$ are unchanged, and the old condition of the root $b$ held for every $c$. The new one is $c(b)\oplus c(a)=s\oplus t\oplus r$. By step 2, $c(a)=c(x)\oplus s$ and $c(b)=c(y)\oplus t$, so it says exactly $c(x)\oplus c(y)=r$. Hence the choices right for the new forest are those of the old one that satisfy the new fact. With $a$ under $b$ the argument is the same.

5. *Same root.* By step 2 every such $c$ has $c(x)\oplus c(y)=s\oplus t$. If $r=s\oplus t$, the new fact holds in all of them and nothing changes; otherwise it holds in none.

6. *Existence.* Give every root any kind and set $c(x)=c(a)\oplus s$, with $(a,s)$ the answer of `find(x)`. Then $q(x)=c(x)\oplus c(p(x))$ for every $x$.

:::

So for two elements of one tree the facts settle whether they are of the same kind, and for elements of different trees they do not, since the two roots are chosen freely. The trees are those of plain union–find and a bit costs $O(1)$ per step, so @lem-rank-size and @thm-union-find-ackermann hold unchanged.

## Removals read backwards

A disjoint-set forest can join two sets but not split one. Suppose edges are removed one at a time, something is asked about the connected components (@def-connected-graph-component) after every removal, and all removals are known before the first answer is needed. Then answer in reverse order.

::: {#prp-reverse-deletions .proposition name="Deletions read backwards"}

Let $G=(V,E)$ be a graph and $e_1,\dots,e_k$ distinct edges, removed in this order, leaving for $0\le i\le k$
$$G_i=(V,E\setminus\{e_1,\dots,e_i\}).$$
Start a union-find with the components of $G_k$ and call `union` on the ends of $e_k,e_{k-1},\dots,e_1$. After the ends of $e_i$ have been joined, its sets are the components of $G_{i-1}$.

:::

::: {.proof}

1. The edges are distinct, so $G_{i-1}$ is $G_i$ with the one edge $e_i$ added.

2. Adding an edge to a graph merges the components of its two ends and changes no other component, which is what `union` does.

3. Induction on $i=k,k-1,\dots,1$ gives the claim.

:::

So record the answer for $G_k$, then one after each `union`, and print the records from last to first. A quantity that can be combined when two sets merge, such as a size, a sum or a maximum, is kept at the root. Removed vertices are treated the same way: put them back in reverse order and join each to the neighbours that are present. With the forest of @def-disjoint-set-forest the whole run takes $O((\lvert V\rvert+\lvert E\rvert)\,\alpha(\lvert V\rvert))$ time (@thm-union-find-ackermann).
