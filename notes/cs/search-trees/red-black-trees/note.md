---
title: "Red-Black Trees"
sources: [res-clrs-red-black-trees, clrs3e-13]
requires: [cs/search-trees/two-three-trees]
aliases: [cs/data-structures/red-black-trees]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-23 from CLRS (3rd edition), Chapter 13, in our own wording; proofs written out in steps. The example trees are our own. 2026-12-30: the deletion pseudocode is our own arrangement of the cases of Chapter 13, tested against brute force; the deletion run uses our own keys; the second numbering of the properties is that of CLRS. -->

AVL trees keep a node's two subtrees within height $1$ of each other. Red-black trees use a looser rule: one bit per node, a colour, which keeps the height below $2\log(n+1)$. An update repairs the colours along one path to the root and needs at most three rotations. Rotations (@def-rotation) and the binary search tree operations (@sec-cs-search-trees-binary-search-trees) are as before.

It is convenient to treat every empty subtree as a leaf of its own, a *nil leaf* that holds no key. The nodes holding keys are then the *internal* nodes, and every internal node has exactly two children.

::: {#def-red-black-tree .definition name="Red-black tree"}

A *red-black tree* is a binary search tree whose internal nodes are each coloured *red* or *black*, with nil leaves counted as black, such that:

1. the root is black;
2. every red node has two black children;
3. for every node $x$, all paths from $x$ down to a nil leaf contain the same number of black nodes.

The *black-height* $\operatorname{bh}(x)$ is this number of black nodes, counting the nil leaf but not $x$ itself.

:::

CLRS, and exercises taken from it, count five *red-black properties*: (1) every node is red or black; (2) the root is black; (3) every nil leaf is black; (4) a red node has black children; (5) rule 3 above.

::: {#lem-red-black-subtree-size .lemma name="Black-height bounds the size"}

The subtree of a node $x$ in a red-black tree has at least $2^{\operatorname{bh}(x)}-1$ internal nodes.

:::

::: {.proof}

By induction on the height of $x$.

1. If $x$ is a nil leaf, $\operatorname{bh}(x)=0$ and the subtree has $0=2^0-1$ internal nodes.
2. Otherwise $x$ has two children. A child $y$ has black-height $\operatorname{bh}(x)$ if it is red and $\operatorname{bh}(x)-1$ if it is black, so at least $\operatorname{bh}(x)-1$.
3. By induction each child's subtree has at least $2^{\operatorname{bh}(x)-1}-1$ internal nodes. Adding $x$ gives at least $2\bigl(2^{\operatorname{bh}(x)-1}-1\bigr)+1=2^{\operatorname{bh}(x)}-1$.

:::

::: {#thm-red-black-height .theorem name="Red-black trees are shallow"}

A red-black tree with $n$ internal nodes has height at most $2\log(n+1)$.

:::

::: {.proof}

1. Let $h$ be the height and $r$ the root. On a longest path from $r$ to a nil leaf, no two red nodes are adjacent (rule 2) and the leaf is black, so at least half of the $h$ nodes below $r$ are black. Hence $\operatorname{bh}(r)\ge h/2$.
2. By @lem-red-black-subtree-size, $n\ge2^{h/2}-1$, so $h\le2\log(n+1)$.

:::

::: {#fig-red-black-trees-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[rb/.style={small vertex, fill=ink, text=white, draw=ink}, rr/.style={small vertex, fill=accentLight, draw=accent}, nil/.style={dot}]
\node[rb] (n20) at (2.4,0) {$20$}; \node[rr] (n10) at (1.0,-0.9) {$10$}; \node[rb] (n30) at (3.8,-0.9) {$30$};
\node[rb] (n5) at (0.4,-1.8) {$5$}; \node[rb] (n15) at (1.6,-1.8) {$15$}; \node[rr] (n25) at (3.2,-1.8) {$25$}; \node[rr] (n40) at (4.4,-1.8) {$40$};
\draw (n20)--(n10) (n20)--(n30) (n10)--(n5) (n10)--(n15) (n30)--(n25) (n30)--(n40);
\foreach \p/\x in {n5/0.4, n15/1.6, n25/3.2, n40/4.4} {
  \node[nil] (l\p) at (\x-0.25,-2.55) {}; \node[nil] (r\p) at (\x+0.25,-2.55) {};
  \draw[faint] (\p)--(l\p) (\p)--(r\p); }
\node[lab,tick] at (2.4,0.42) {$\operatorname{bh}=2$}; \node[lab,tick] at (0.45,-0.75) {$2$}; \node[lab,tick] at (4.35,-0.75) {$1$};
\node[lab] at (2.4,-3.05) {the tree, with its nil leaves as dots};
\begin{scope}[xshift=6.6cm] \node[box] (r) at (2.0,-0.45) {$10\;\;20$}; \node[box] (c) at (3.5,-1.8) {$25\;\;30\;\;40$};
\node[box] (a) at (0.4,-1.8) {$5$}; \node[box] (b) at (1.7,-1.8) {$15$};
\draw (r)--(a) (r)--(b) (r)--(c); \node[lab] at (2.0,-3.05) {the same tree as a 2-3-4 tree};
\end{scope}
\end{tikzpicture}
\end{center}
```

Left: a red-black tree; red nodes are light, black nodes dark. Every path from the root to a nil leaf meets two black internal nodes and one nil leaf, so the root has black-height $2$. Right: merging every black node with its red children gives nodes with one to three keys and all leaves at one depth.

:::

Merge every black node with its red children (rule 2 says they have no red children of their own). The merged nodes hold one, two or three keys, and by rule 3 every nil leaf lies at the same number of merged levels below the root. So a red-black tree is a binary encoding of a B-tree with $B=2$ (@def-b-tree), also called a 2-3-4 tree, as in @fig-red-black-trees-1. Red nodes are the "glue" inside a big node; the fix-up cases below are splits and merges of big nodes, written as recolourings and rotations.

## Insertion

Insert the new key as in a binary search tree, at a nil leaf, and colour the new node $z$ red. Rule 3 still holds, since no black node was added. Rule 2 fails if the parent of $z$ is red, and rule 1 fails if $z$ is the root. The fix-up below moves the violation up the tree.

```{=latex}
\begin{algorithm}
\caption{Red-black insert}
\begin{algorithmic}
\INPUT red-black tree $T$; a key $k$ not in $T$
\STATE insert $k$ as in a binary search tree, in a new red node $z$
\WHILE{$z$ is not the root and $z.\mathrm{parent}$ is red}
    \STATE $p\gets z.\mathrm{parent}$; $g\gets p.\mathrm{parent}$; $u\gets$ the other child of $g$
    \IF{$u$ is red}
        \STATE colour $p$ and $u$ black, $g$ red; $z\gets g$ \COMMENT{case 1}
    \ELSE
        \IF{$z$ and $p$ are on opposite sides (one a left child, the other a right child)}
            \STATE rotate at $p$ to bring $z$ up; swap the names $z,p$ \COMMENT{case 2}
        \ENDIF
        \STATE colour $p$ black, $g$ red; rotate at $g$ to bring $p$ up \COMMENT{case 3}
    \ENDIF
\ENDWHILE
\STATE colour the root black
\end{algorithmic}
\end{algorithm}
```

::: {#fig-red-black-trees-2 .animation}
Insert $4$ into the red-black tree of @exm-red-black-insert-three-cases: the new red node, then the fix-up by one recolouring, a left rotation and a right rotation.
:::

::: {#prp-red-black-insert-fixup .proposition name="Insertion fix-up"}

Suppose the tree satisfies all three rules except that the red node $z$ may have a red parent $p$ (and the root may be red). Then Red-black insert ends with a red-black tree, after $O(\log n)$ rounds of its loop and at most two rotations. In the proof $p$ is a left child of its parent $g$ (the other side is the mirror image), and $u$, the *uncle* of $z$, is the other child of $g$.

:::

::: {.proof}

1. *$g$ exists and is black.* The parent $p$ is red, so it is not the root (the root is black except possibly at the very end), so $g$ exists; $g$ is black because rule 2 holds everywhere except at the edge $z$–$p$.
2. *Case 1.* The black node $g$ with red children $p,u$ becomes a red node with black children. Every path through $g$ still meets the same number of black nodes, so rule 3 holds. The only possible violation is now between $g$ and its parent, which is the same situation two levels higher.
3. *Case 2* ($u$ black, $z$ a right child). The rotation at $p$ moves only red nodes, so rule 3 holds. The old $p$ is now the left child of the old $z$, both red: case 3.
4. *Case 3* ($u$ black, $z$ a left child). Before the rotation, $g$ is black with red left child $p$, whose left child $z$ is red; the uncle $u$ and the right subtree of $p$ are black-rooted. After the rotation, $p$ is black and sits where $g$ was, with children $z$ (red) and $g$ (red), and the children of $z$ and $g$ are black-rooted. Each subtree hangs below exactly one black node from $p$ down, as it did below $g$ before, so rule 3 holds, and no red node has a red child. The new top $p$ is black, so nothing above can break.
5. *Termination and cost.* Case 1 moves $z$ up two levels, so it happens $O(\log n)$ times by @thm-red-black-height. Cases 2 and 3 happen at most once, at the end, with at most two rotations. Colouring the root black adds the same one black node to every path from the root, so it breaks no rule.

:::

## Deletion

Delete as in a binary search tree. The node that really leaves the tree has at most one internal child, and this child, or a nil leaf, moves up into its place. Call it $x$.

Removing a red node breaks nothing. Removing a black node leaves every path through $x$ one black node short, so we let $x$ count one *extra black* to make up for it. If $x$ is red, colouring it black settles this. If $x$ is black, a loop either moves the extra black up, towards the root, where it can be dropped, or uses it up by rotating and recolouring around the sibling $w$ of $x$. The *near* child of $w$ is the one on the same side as $x$ (the left child if $x$ is a left child), and the *far* child is the other one.

In a program all nil leaves are one black node, nil. Deletion sets $\mathrm{nil.parent}$, because $x$ may be nil and the loop needs its parent. A rotation must not change the parent of nil. Two deletions that use all four cases are run in @exm-red-black-delete-two-keys.

```{=latex}
\begin{algorithm}
\caption{Red-black delete}
\begin{algorithmic}
\INPUT red-black tree $T$; a key $k$ in $T$
\STATE $z\gets$ the node with key $k$
\IF{$z$ has two internal children} \STATE $s\gets$ the successor of $z$
    \STATE swap the keys of $z$ and $s$; $z\gets s$ \ENDIF
\STATE $x\gets$ the internal child of $z$, or else nil
\STATE put $x$ in $z$'s place; $x.\mathrm{parent}\gets z.\mathrm{parent}$
\IF{$z$ is black}
    \WHILE{$x$ is not the root and $x$ is black}
        \STATE $p\gets x.\mathrm{parent}$; $w\gets$ the other child of $p$
        \IF{$w$ is red}
            \STATE colour $w$ black, $p$ red \COMMENT{case 1}
            \STATE rotate at $p$ to bring $w$ up
        \ELSIF{both children of $w$ are black}
            \STATE colour $w$ red; $x\gets p$ \COMMENT{case 2}
        \ELSIF{the far child of $w$ is black}
            \STATE swap colours of $w$ and near child \COMMENT{case 3}
            \STATE rotate at $w$ to bring that child up
        \ELSE
            \STATE give $w$ the colour of $p$ \COMMENT{case 4}
            \STATE colour $p$ and the far child of $w$ black
            \STATE rotate at $p$ to bring $w$ up; $x\gets$ the root
        \ENDIF
    \ENDWHILE
    \STATE colour $x$ black
\ENDIF
\end{algorithmic}
\end{algorithm}
```

::: {#prp-red-black-delete-fixup .proposition name="Deletion fix-up"}

Let the loop of Red-black delete start with $x$ carrying an extra black. Then it ends with a red-black tree, after $O(\log n)$ rounds and at most three rotations. In the proof $x$ is a left child (the other side is the mirror image), so the near child of $w$ is its left child. Also $w$ is internal, since a path through $w$ must meet two black nodes, as many as $x$ counts.

:::

::: {.proof}

1. *Cases 1 and 3* exchange two colours and rotate, which keeps every black count. In case 1 the new sibling of $x$ is a former child of the red node $w$, hence black. In case 3 the new sibling is black and its far child, the old $w$, is red with two black children.
2. *Case 2.* Making $w$ red lowers the black count of all paths through $p$ by one, the extra black of $x$ included, and putting the extra black on $p$ restores it. If $p$ was red, the loop stops and $p$ turns black; otherwise the problem has moved up one level.
3. *Case 4.* After the rotation, $w$ sits where $p$ was, with $p$'s old colour, so the paths entering the subtree see the same top colour. The paths through $x$ gain the black node $p$ above them, which uses up the extra black. The paths through the far child of $w$ lose the black $w$ above them, but that child turns from red to black. The paths through the near child of $w$ pass through $p$ (now black) instead of $w$ (black), so their count is unchanged. So rule 3 holds, no red node gets a red child, and no extra black remains. The loop ends with $x$ at the root, where the extra black is dropped.
4. *Termination and cost.* Only case 2 continues, moving $x$ up one level, so there are $O(\log n)$ iterations. After case 1 the parent $p$ is red, so a following case 2 stops at once, and cases 3 and 4 stop anyway. So at most one case 1, one case 3 and one case 4 happen: at most three rotations.

:::

::: {#thm-red-black-operations .theorem name="Red-black trees as sets"}

A red-black tree supports `find`, `insert`, `delete`, `find_min`, `find_max`, `find_prev` and `find_next` in $O(\log n)$ time. Each `insert` makes at most two rotations and each `delete` at most three.

:::

::: {.proof}

The search and the binary-search-tree part of each update take $O(h)$ time, and the fix-ups take $O(h)$ time with the stated rotations (@prp-red-black-insert-fixup, @prp-red-black-delete-fixup). By @thm-red-black-height, $h=O(\log n)$.

:::

Compared with AVL trees, searches are a little slower (height $2\log n$ against about $1.44\log n$), but an update needs $O(1)$ rotations, where an AVL deletion may need $O(\log n)$. Both can be augmented (@def-subtree-augmentation).
