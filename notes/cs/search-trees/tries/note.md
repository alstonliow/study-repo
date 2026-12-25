---
title: "Tries"
sources: []
requires: [cs/data-structures/interfaces]
aliases: [cs/data-structures/tries]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 in our own words (owner decision 2026-11-26: new notes for the LeetCode Hot 100 problems without a fitting note). No single source; TODO: add a source if one is integrated later. The examples and figures are our own. -->

A trie stores a set of strings (@def-set-interface) over an alphabet $\Sigma$ by sharing common prefixes. Its operations cost time proportional to the length of the query string, independent of how many strings are stored.

::: {#def-trie .definition name="Trie"}

A *trie* (prefix tree) for a set $S$ of strings over $\Sigma$ is a rooted tree in which every edge is labelled by a character, the edges from a node to its children have distinct labels, and every node $v$ spells the string $s(v)$ read along the path from the root. Each node carries a flag `end` that is true exactly when $s(v)\in S$. The nodes are exactly the prefixes of strings in $S$, one node per prefix.

:::

The operations walk down from the root, one character at a time:

- `insert(w)`: for each character of $w$, follow the child with that label, creating it if it is missing; then set `end` at the last node.
- `search(w)`: follow the characters of $w$; return false if a child is missing, otherwise return the `end` flag of the last node.
- `startsWith(p)`: as `search`, but return true whenever the walk succeeds, since every node is a prefix of some stored string.

```{=latex}
\begin{algorithm}
\caption{Trie insert and search}
\begin{algorithmic}
\INPUT Trie with root $r$; each node $v$ has a flag $v.\mathrm{end}$ and children $v.\mathrm{child}[c]$ for $c\in\Sigma$ (none if missing); a string $w=w_1\cdots w_L$
\STATE \textbf{insert}$(w)$:
\STATE $v\gets r$
\FOR{$i=1$ to $L$}
    \IF{$v.\mathrm{child}[w_i]$ is none}
        \STATE $v.\mathrm{child}[w_i]\gets$ new node
    \ENDIF
    \STATE $v\gets v.\mathrm{child}[w_i]$
\ENDFOR
\STATE $v.\mathrm{end}\gets$ true
\STATE \textbf{search}$(w)$:
\STATE $v\gets r$
\FOR{$i=1$ to $L$}
    \IF{$v.\mathrm{child}[w_i]$ is none}
        \RETURN false
    \ENDIF
    \STATE $v\gets v.\mathrm{child}[w_i]$
\ENDFOR
\RETURN $v.\mathrm{end}$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-tries-2 .animation}
Insert $a$, $an$, $and$, $ant$ and $be$ into an empty trie, then search for $an$, $b$ and $bat$.
:::

::: {#fig-tries-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[level distance=1.1cm, sibling distance=1.6cm, every node/.style={small vertex}, edge from parent/.style={draw}]
\node (r) {}
  child {node[fill=accentLight] (a) {} 
    child {node[fill=accentLight] (an) {}
      child {node[fill=accentLight] (and) {} edge from parent node[edge label] {$d$}}
      child {node[fill=accentLight] (ant) {} edge from parent node[edge label] {$t$}}
      edge from parent node[edge label] {$n$}}
    edge from parent node[edge label] {$a$}}
  child {node {}
    child {node[fill=accentLight] (be) {} edge from parent node[edge label] {$e$}}
    edge from parent node[edge label] {$b$}};
\end{tikzpicture}
\end{center}
```

The trie of $S=\{a,an,and,ant,be\}$. Highlighted nodes have `end` set. The prefix $an$ is shared by $an$, $and$ and $ant$; the node for $b$ is a prefix only, so `search(b)` is false but `startsWith(b)` is true.

:::

::: {#prp-trie .proposition name="Cost of trie operations"}

With children stored in an array indexed by $\Sigma$, `insert`, `search` and `startsWith` on a string of length $L$ take $O(L)$ time. A trie for $S$ has at most $1+\sum_{w\in S}|w|$ nodes and uses $O(|\Sigma|)$ space per node.

:::

::: {.proof}

1. *Time.* Each operation does one array lookup, and possibly one node creation, per character.

2. *Nodes.* Inserting $w$ creates at most $|w|$ nodes, and the root is created once. Each node holds $|\Sigma|$ child pointers and a flag.

:::

An array of children costs $|\Sigma|$ pointers per node, which is wasteful for large alphabets; a hash table of children uses space proportional to the number of edges, with $O(1)$ expected time per step. A preorder traversal that visits children in label order lists the stored strings in lexicographic order.

## Counters and deletion

To delete and to count, give every node a number $v.\mathrm{pass}$: the number of stored strings that have $s(v)$ as a prefix. Inserting a new string adds $1$ to $\mathrm{pass}$ at every node on its path, root included (run `search` first, so that no string is counted twice). The number of stored strings with prefix $p$ is then the $\mathrm{pass}$ of the node of $p$, or $0$ if the walk fails.

**Deletion** of $w\in S$: walk along $w$ and subtract $1$ from $\mathrm{pass}$ at the root and at every node reached. At the first node below the root whose $\mathrm{pass}$ becomes $0$, remove the link to it and stop. If there is no such node, set $\mathrm{end}$ to false at the last node. For $w\notin S$ (test with `search`) do nothing.

::: {#prp-trie-delete .proposition name="Deletion"}

Deletion turns the trie of $S$, with its counters, into the trie of $S\setminus\{w\}$ in $O(|w|)$ time.

:::

::: {.proof}

1. Removing $w\in S$ lowers $\mathrm{pass}$ by $1$ exactly at the prefixes of $w$.

2. A node other than the root belongs to the new trie exactly when some remaining string has the prefix $s(v)$, that is, when its new $\mathrm{pass}$ is positive.

3. Below a node with $\mathrm{pass}=0$ every counter is $0$, so cutting off the first such node removes all nodes that must go.

:::

The counters also add up common prefixes. Let $\mathrm{lcp}(s,w)$ be the length of the longest common prefix of $s$ and $w$. Walk down along $s$ as far as the trie goes; the sum of $\mathrm{pass}$ over the nodes visited below the root is $\sum_{w\in S}\mathrm{lcp}(s,w)$, because $w$ is counted at depth $j$ exactly when $\mathrm{lcp}(s,w)\ge j$.

## Binary tries

Write integers $0\le x<2^L$ as strings of exactly $L$ bits, bit $L-1$ (the most significant) first. A trie of these strings answers questions about $x\oplus y$ (bitwise exclusive or). Here equal numbers are all counted: every insertion adds $1$ to $\mathrm{pass}$ along the path, so the $\mathrm{pass}$ of a leaf is the number of copies, and no flag is needed. Insertion walks the bits of $x$ from $i=L-1$ down to $0$, creating missing children. Deleting a stored number subtracts $1$ along its path; from now on a child *exists* only if its $\mathrm{pass}$ is positive.

The walk `maxXor(x)` finds the largest $x\oplus y$: from the top bit down, it takes the opposite bit whenever a stored number allows it.

```{=latex}
\begin{algorithm}
\caption{Binary trie: largest xor}
\begin{algorithmic}
\INPUT Root $r$ of a non-empty trie, bit length $L$, a number $x<2^L$
\STATE $v\gets r$; $z\gets0$
\FOR{$i=L-1$ \TO $0$ step $-1$}
    \STATE $b\gets$ bit $i$ of $x$
    \IF{$v.\mathrm{child}[1-b]$ exists}
        \STATE $v\gets v.\mathrm{child}[1-b]$; $z\gets z+2^i$
    \ELSE
        \STATE $v\gets v.\mathrm{child}[b]$
    \ENDIF
\ENDFOR
\RETURN $z$
\end{algorithmic}
\end{algorithm}
```

::: {#prp-binary-trie-max-xor .proposition name="Largest xor"}

`maxXor(x)` returns the largest $x\oplus y$ over the stored numbers $y$ in $O(L)$ time.

:::

::: {.proof}

Invariant: the stored numbers below $v$ include every $y$ for which $x\oplus y$ is largest.

1. It holds at the root.

2. A $y$ below $v$ with bit $1-b$ at position $i$ has bit $1$ there in $x\oplus y$. It beats every $y$ with bit $b$, since $2^i>2^{i-1}+\dots+1$. So if such $y$ exist the step to $1-b$ keeps the invariant; otherwise all go to $b$.

3. At a leaf, $z=x\oplus y$ for the number $y$ of that leaf.

:::

**Counting pairs with $x\oplus y\ge k$.** The same walk counts the stored $y$, following the bits of $k<2^L$ (for $k\ge2^L$ the answer is $0$).

```{=latex}
\begin{algorithm}
\caption{Binary trie: count the xor values at least k}
\begin{algorithmic}
\INPUT Root $r$, numbers $x,k<2^L$
\STATE $v\gets r$; $c\gets0$
\FOR{$i=L-1$ \TO $0$ step $-1$}
    \STATE $b\gets$ bit $i$ of $x$; $t\gets$ bit $i$ of $k$
    \IF{$t=0$}
        \IF{$v.\mathrm{child}[1-b]$ exists}
            \STATE $c\gets c+v.\mathrm{child}[1-b].\mathrm{pass}$
        \ENDIF
    \ENDIF
    \STATE $a\gets b\oplus t$ \COMMENT{the child whose xor bit equals $t$}
    \IF{$v.\mathrm{child}[a]$ does not exist}
        \RETURN $c$
    \ENDIF
    \STATE $v\gets v.\mathrm{child}[a]$
\ENDFOR
\RETURN $c+v.\mathrm{pass}$
\end{algorithmic}
\end{algorithm}
```

It is right because every $y$ below $v$ has $x\oplus y$ equal to $k$ in the bits above $i$. When $t=0$, those with xor bit $1$ at position $i$ are larger than $k$ and are counted; those with xor bit $1-t$ when $t=1$ are smaller and are dropped. At the end the rest have $x\oplus y=k$. To count the pairs $i<j$ of a sequence, query each $x_j$ before inserting it: $O(nL)$ time and at most $1+nL$ nodes.

The counters, the deletion and both queries are run in numbers in @exm-tries-counters and @exm-tries-binary.
