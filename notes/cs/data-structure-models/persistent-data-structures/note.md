---
title: "Persistent Data Structures"
sources: [mit6851-1]
requires: [cs/search-trees/binary-trees, cs/data-structures/amortized-analysis]
aliases: [cs/advanced-data-structures/persistent-data-structures]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 from MIT 6.851 (Spring 2012), Lecture 1, in our own wording; proofs written out in steps. Full and confluent persistence are only stated (owner scope: competition-relevant parts first). The figure is our own. -->

<!-- 2026-12-30: the persistent segment tree section, its pseudocode, the merge and the run are our own wording, checked by script against brute force; the two remarks became prose. -->

How can a program answer questions about an old state of its data after later updates? Copying everything before each update is far too slow. The idea is to copy only the nodes that an update changes and to share all the others.

A data structure that keeps all its past versions is *persistent*. The usual case in contests is the persistent segment tree below.

::: {#def-persistence .definition name="Kinds of persistence"}

Data structures are modelled on a *pointer machine*: nodes of bounded size hold data and pointers, and an operation reads or changes $O(1)$ fields or creates a node. A structure is

* *partially persistent* if any version can be queried but only the newest can be updated (versions form a line);
* *fully persistent* if every version can be queried and updated (versions form a tree);
* *confluently persistent* if in addition two versions can be combined into a new one (versions form a DAG);
* *functionally persistent* if it is implemented by never changing a node, only creating new ones.

Functional implies confluent implies full implies partial.

:::

::: {#prp-path-copying .proposition name="Path copying"}

Any pointer structure in which every update changes the nodes on one root-to-node path (a balanced binary search tree, a segment tree, a trie) can be made functionally persistent: an update copies the changed node and, bottom-up, every ancestor of it, and the new root is the new version. If an update touches $s$ nodes, it creates $s$ nodes; for a balanced search tree that is $O(\log n)$ time and $O(\log n)$ new nodes per update, and a query on version $v$ starts from the root of $v$ at no extra cost.

:::

::: {#fig-persistent-data-structures-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {$5$};
\node[small vertex] (b) at (-1,-0.9) {$3$};
\node[small vertex] (c) at (1,-0.9) {$8$};
\node[small vertex] (d) at (-1.6,-1.8) {$1$};
\node[small vertex] (e) at (-0.4,-1.8) {$4$};
\draw (a)--(b); \draw (a)--(c); \draw (b)--(d); \draw (b)--(e);
\node[small vertex, fill=accentLight] (a2) at (-4.4,0) {$5'$};
\node[small vertex, fill=accentLight] (b2) at (-3.4,-0.9) {$3'$};
\node[small vertex, fill=accentLight] (e2) at (-3.0,-1.8) {$4'$};
\draw (a2)--(b2); \draw (b2)--(e2); \draw[hl] (b2) to[bend right=15] (d); \draw[hl] (a2) to[bend left=30] (c);
\node[lab] at (0,-2.6) {version $1$};
\node[lab] at (-3.6,-2.6) {version $2$};
\end{tikzpicture}
\end{center}
```

Path copying: changing node $4$ copies $4$, its parent $3$ and the root $5$ (shaded); the new nodes point to the unchanged subtrees $1$ and $8$ (curved edges), which both versions share.

:::

To return to version $k$, one starts from its root again. Keeping $\mathrm{root}[\mathrm{new}]=\mathrm{root}[k]$ makes a copy of a version in $O(1)$.

## Persistent segment trees

Take a segment tree (@sec-cs-range-queries-segment-trees) over the values $1,\dots,m$ (replace each number by its rank). A node $v$ stores its children $\mathrm{left}[v]$, $\mathrm{right}[v]$ and the count $s[v]$ of numbers whose value lies in its interval. Node $0$ is the empty tree: $s[0]=0$ and both its children are $0$.

Insert the elements $a_1,\dots,a_n$ one at a time and keep every root. Then $\mathrm{root}[i]$ is the tree of $a_1,\dots,a_i$, and $\mathrm{root}[0]=0$.

All these trees cut $[1,m]$ in the same way. So for two nodes at the same place in $\mathrm{root}[L-1]$ and $\mathrm{root}[R]$, the difference of their counts is the number of elements of $a_L,\dots,a_R$ in that interval. To find the $k$-th smallest of $a_L..a_R$, walk down both trees together: go left if the left half holds at least $k$ of them.

```{=latex}
\begin{algorithm}
\caption{Persistent segment tree}
\begin{algorithmic}
\INPUT Arrays $\mathrm{left},\mathrm{right},s$; node $0$ is empty
\FUNCTION{Insert}{$v,l,r,x$}
    \STATE $u\gets$ a new node, a copy of node $v$
    \STATE $s[u]\gets s[u]+1$
    \IF{$l<r$}
        \STATE $c\gets\lfloor(l+r)/2\rfloor$
        \IF{$x\le c$}
            \STATE $\mathrm{left}[u]\gets$ \CALL{Insert}{$\mathrm{left}[v],l,c,x$}
        \ELSE
            \STATE $\mathrm{right}[u]\gets$ \CALL{Insert}{$\mathrm{right}[v],c+1,r,x$}
        \ENDIF
    \ENDIF
    \RETURN $u$
\ENDFUNCTION
\FUNCTION{Kth}{$u,w,k$}
    \STATE $l\gets1$; $r\gets m$
    \WHILE{$l<r$}
        \STATE $c\gets\lfloor(l+r)/2\rfloor$
        \STATE $d\gets s[\mathrm{left}[w]]-s[\mathrm{left}[u]]$
        \IF{$k\le d$}
            \STATE $u\gets\mathrm{left}[u]$; $w\gets\mathrm{left}[w]$; $r\gets c$
        \ELSE
            \STATE $k\gets k-d$; $l\gets c+1$
            \STATE $u\gets\mathrm{right}[u]$; $w\gets\mathrm{right}[w]$
        \ENDIF
    \ENDWHILE
    \RETURN $l$
\ENDFUNCTION
\end{algorithmic}
\end{algorithm}
```

Build with $\mathrm{root}[i]=\text{Insert}(\mathrm{root}[i-1],1,m,a_i)$. The answer for $a_L..a_R$ is $\text{Kth}(\mathrm{root}[L-1],\mathrm{root}[R],k)$ for $1\le k\le R-L+1$. A run with every node is @exm-persistent-data-structures-kth.

An insertion creates at most $\lceil\log_2 m\rceil+1$ nodes, so reserve $n(\lceil\log_2 m\rceil+1)+1$ nodes. A query takes $O(\log m)$.

Other uses of the same tree:

* Indexed by positions, it is a persistent array: a point update copies one path, and each copied node recomputes its sum from its two children.
* Any segment tree query runs on one version from its root. It also runs on a difference of two versions if it uses only counts or sums, not minima.
* The order of insertion is free, for instance by value. One may then binary search on the version number.

Two trees over the same interval can be merged without changing either. If one of the two nodes is $0$, return the other; otherwise create a node whose children are the merged children, and combine the two stored values (add counts, or take the minimum). Each created node stands for two old ones. So merging small trees all the way up a rooted tree creates no more nodes than the small trees had together.

## Better than copying

::: {#thm-partial-persistence .theorem name="Partial persistence with bounded in-degree (Driscoll–Sarnak–Sleator–Tarjan)"}

Every pointer-machine structure in which each node has $O(1)$ pointers into it can be made partially persistent with $O(1)$ amortized extra time and $O(1)$ extra space per update, and $O(1)$ extra time per read of a field in any version.

:::

::: {.proof}

Let at most $p$ pointers point into any node and let $d$ be the fields per node.

1. *Layout.* Each node keeps its fields as originally, a list of its at most $p$ back pointers (nodes that point to it) and a *mod log* of $2p$ entries $(\text{field},\text{version},\text{value})$. A node has constant size.

2. *Read of field $f$ in version $v$.* Take the log entry for $f$ with the largest version $\le v$, or the original value if there is none: $O(1)$ since the log has constant size.

3. *Write.* If the node has room in its log, append the entry. Otherwise create a new node holding the latest value of every field (and the back pointers), with an empty log; set the pointers *from* the old node's targets back to the new node's back-pointer lists; and, for each of the at most $p$ nodes pointing to the old node, perform a write that makes them point to the new node (recursively, in the new version). The old node stays for reading old versions.

4. *Amortised cost.* Let the potential be $c$ times the number of entries in the logs of the *current* (non-archived) nodes. A write that finds room costs $O(1)$ and raises the potential by $c$. A write that finds the log full copies the node, which turns $2p$ entries into $0$ in the current layout: the potential drops by $2cp$, which pays for the copying and for the at most $p$ recursive writes, each of amortised cost at most $2c$ (induction on the recursion; it terminates because the potential is non-negative and falls at every copy). Hence a write costs $O(1)$ amortised.

:::

Full persistence has the same bounds for bounded in-degree (Driscoll et al.). The versions then form a tree, and the log entry to read is the one of the nearest ancestor version that wrote the field. For confluent persistence a general method is known with a larger overhead (Fiat and Kaplan), and purely functional structures have lower bounds (Pippenger). These results are stated here without proof.
