---
title: "Alpha-Beta Pruning"
sources: [cs221-13, cs188-6, cs188-7]
requires: [ai/games/game-trees]
status: draft
---

<!-- Added 2026-11-18 from Stanford CS221 (lecture code, commit 3ac2452), Lecture 13 (alpha-beta pruning, move ordering), in our own wording. Correctness theorem and proof are our own formulation; proof written out in steps. -->

<!-- Repaired 2026-12-24: strict pruning (never on equality), which UC Berkeley CS188 (Fall 2025) Lecture 6, written homework 3 and the multi-agent project use, added to the text and the theorem; the proof rewritten to cover both tests; how the root picks an action added (our own wording); remark turned into prose; the sentences on pruning at chance nodes and with several utilities moved here from the game-trees note. -->

Minimax visits the whole game tree, but parts of it cannot affect the result. Suppose the root maximises, its first move is already known to be worth $7$, and the opponent's first reply to the second move gives $6$. That move is now worth at most $6$, so its other replies need not be looked at. This *branch and bound* idea, applied to minimax, is alpha-beta pruning.

::: {#def-alpha-beta-pruning .definition name="Alpha-beta pruning"}

*Alpha-beta pruning* computes minimax values depth-first, carrying two bounds: $\alpha$, the best value the agent (max) is already guaranteed on the current path, and $\beta$, the best value the opponent (min) is already guaranteed.

At a max node it raises $\alpha$ to each child's value as it is found, at a min node it lowers $\beta$, and as soon as $\alpha\ge\beta$ it stops examining the node's remaining children (it *prunes* them): an optimal player above can avoid this node, so its exact value does not matter.

:::

```{=latex}
\begin{algorithm}
\caption{Alpha-beta pruning}
\begin{algorithmic}
\INPUT A state $s$ and bounds $\alpha<\beta$ (initially $-\infty,+\infty$)
\OUTPUT A value $v$ (equal to $V_{\text{minmax}}(s)$ when it lies strictly between $\alpha$ and $\beta$)
\FUNCTION{AlphaBeta}{$s,\alpha,\beta$}
    \IF{$\text{IsEnd}(s)$}
        \RETURN $\text{Utility}(s)$
    \ENDIF
    \IF{$\text{Player}(s)=\text{agent}$}
        \STATE $v\gets-\infty$
        \FOR{each successor $c$ of $s$}
            \STATE $w\gets\textsc{AlphaBeta}(c,\alpha,\beta)$
            \STATE $v\gets\max(v,w)$; $\alpha\gets\max(\alpha,v)$
            \IF{$\alpha\ge\beta$} \STATE \textbf{break} \COMMENT{prune remaining children} \ENDIF
        \ENDFOR
    \ELSE
        \STATE $v\gets+\infty$
        \FOR{each successor $c$ of $s$}
            \STATE $w\gets\textsc{AlphaBeta}(c,\alpha,\beta)$
            \STATE $v\gets\min(v,w)$; $\beta\gets\min(\beta,v)$
            \IF{$\alpha\ge\beta$} \STATE \textbf{break} \ENDIF
        \ENDFOR
    \ENDIF
    \RETURN $v$
\ENDFUNCTION
\end{algorithmic}
\end{algorithm}
```

::: {#thm-alpha-beta-correct .theorem name="Alpha-beta pruning is exact"}

Let $V=V_{\text{minmax}}(s)$ and let $v=\textsc{AlphaBeta}(s,\alpha,\beta)$, either with the test $\alpha\ge\beta$ and $\alpha<\beta$ at the call, or with the test $\alpha>\beta$ and $\alpha\le\beta$. Then: if $\alpha<V<\beta$, $v=V$; if $V\le\alpha$, $v\le\alpha$; if $V\ge\beta$, $v\ge\beta$. In particular $\textsc{AlphaBeta}(s_{\text{start}},-\infty,+\infty)=V_{\text{minmax}}(s_{\text{start}})$.

:::

::: {.proof}

A call has to be exact only inside the window between $\alpha$ and $\beta$; outside it, it only has to say on which side the value lies.

1. Induction on the height of $s$. At an end state $v=\text{Utility}(s)=V$, which satisfies all three statements.

2. Let $s$ be a max node with children $c_1,\dots,c_k$ (min nodes are symmetric). Write $V_i=V_{\text{minmax}}(c_i)$, $v_i$ for the value returned by $c_i$, and $\alpha_i$ for the $\alpha$ passed to it: $\alpha_1=\alpha$, $\alpha_{i+1}=\max(\alpha_i,v_i)$. A child is called only if the test failed before it, so the induction hypothesis holds for it with the bounds $(\alpha_i,\beta)$.

3. Case $V\le\alpha$. Each $V_i\le V\le\alpha\le\alpha_i$, so $v_i\le\alpha_i$. Hence $\alpha_{i+1}=\alpha_i=\alpha$ for all $i$, every $v_i\le\alpha$, and $v\le\alpha$.

4. Case $V\ge\beta$. Some child has $V_j=V\ge\beta$. If it is called, $v_j\ge\beta$. If it is not, the loop stopped earlier because $\alpha_{i+1}=\max(\alpha,v_1,\dots,v_i)$ passed the test; $\alpha$ alone does not pass it, so some $v_m$ does. Either way $v\ge\beta$.

5. Case $\alpha<V<\beta$. Each $V_i\le V<\beta$. If $V_i\le\alpha_i$, then $v_i\le\alpha_i$; otherwise $\alpha_i<V_i<\beta$ and $v_i=V_i$. Either way $\max(\alpha_i,v_i)=\max(\alpha_i,V_i)$, so $\alpha_{i+1}=\max(\alpha,V_1,\dots,V_i)\le V<\beta$ and the loop never stops.

6. At the end $\alpha_{k+1}=\max(\alpha,V)=V$, and also $\alpha_{k+1}=\max(\alpha,v)$. As $V>\alpha$, this gives $v=V$.

:::

::: {#exm-alpha-beta-pruning-1 .example name="Pruning a tree"}

Let the root be a max node with three min children: the first has leaves $9,7$; the second has a leaf $6$ and two max children with leaves $3,4$ and $7,9$; the third has leaves $8,3$. Exploring left to right, the first min node is worth $7$, so $\alpha=7$ at the root.

The second min node's first leaf is $6$, so its value is at most $6<7$; its two max children are pruned. The third min node sees $8$, then $3$, giving $\beta=3\le7$, and stops. The root value is $7$, after visiting $5$ of the $9$ leaves. @exm-alpha-beta-pruning-depth-four follows the bounds through a deeper tree, with a cut at a max node as well.

:::

::: {#fig-alpha-beta-pruning-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.8cm,y=1.05cm]
\node[small vertex] (r) at (4.5,0) {$7$};
\node[small vertex] (m1) at (1,-1) {$7$};
\node[small vertex] (m2) at (4.5,-1) {$\le6$};
\node[small vertex] (m3) at (8,-1) {$\le3$};
\node[lab] (l1) at (0.5,-2) {$9$}; \node[lab] (l2) at (1.5,-2) {$7$};
\node[lab] (l3) at (3,-2) {$6$};
\node[small vertex,faint] (x1) at (4.5,-2) {};
\node[small vertex,faint] (x2) at (6,-2) {};
\node[lab] (l4) at (4.1,-3) {$3$}; \node[lab] (l5) at (4.9,-3) {$4$};
\node[lab] (l6) at (5.6,-3) {$7$}; \node[lab] (l7) at (6.4,-3) {$9$};
\node[lab] (l8) at (7.5,-2) {$8$}; \node[lab] (l9) at (8.5,-2) {$3$};
\draw[hl] (r) -- (m1); \draw (r) -- (m2); \draw (r) -- (m3);
\draw (m1) -- (l1); \draw[hl] (m1) -- (l2); \draw (m2) -- (l3); \draw[faint] (m2) -- (x1); \draw[faint] (m2) -- (x2);
\draw[faint] (x1) -- (l4); \draw[faint] (x1) -- (l5); \draw[faint] (x2) -- (l6); \draw[faint] (x2) -- (l7);
\draw (m3) -- (l8); \draw (m3) -- (l9);
\node[lab,anchor=west] at (9.2,0) {max, $\alpha=7$};
\node[lab,anchor=west] at (9.2,-1) {min};
\end{tikzpicture}
\end{center}
```

Alpha-beta pruning on the tree of @exm-alpha-beta-pruning-1, children explored left to right. Faint parts are pruned; the optimal path is highlighted.

:::

Cutting at $\alpha\ge\beta$, as here, and cutting only at $\alpha>\beta$ both give the right value (@thm-alpha-beta-correct), but the first skips more. The CS188 homework and project use the second (never prune on equality), which matters when expanded states are counted.

The function returns a value, not a move. For the move, run the loop of a max node at the root and keep the best action, replacing it only when a child's value is *strictly* larger: a later child that was cut off shows only that its value is at most $\alpha$, so on a tie it may be worse.

What can be pruned depends on the order of the children. For a max root with min children $\{2,10\}$ and $\{3,5\}$, visiting the first child first gives $\alpha=2$ and the second child must be fully explored; visiting the second child first gives $\alpha=3$, and then the leaf $2$ of the other child prunes its leaf $10$.

Bounds shrink fastest when the best moves come first, so in practice children of max nodes are explored in decreasing order of a heuristic such as an evaluation function (@sec-ai-games-game-evaluation-functions), and children of min nodes in increasing order. With perfect ordering, alpha-beta examines about $b^{d/2}$ instead of $b^d$ leaves of a tree with branching factor $b$ and depth $d$, so it can search twice as deep in the same time (not proved here).

Chance nodes prune poorly, since their value depends on every child: without bounds on the utilities no child can be skipped, and with bounds such as $[0,10]$ only sometimes.

With several utilities (@def-multi-agent-game-tree) the test carries over to a parent and child that optimise the same quantity in opposite directions, one maximising $f$ and the other minimising it; otherwise a child can be skipped only when known bounds on the scores show that it cannot change the choice.
