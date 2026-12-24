---
title: "Evaluation Functions and Depth-Limited Search"
sources: [cs221-13, cs221-14, cs188-6]
requires: [ai/games/alpha-beta-pruning]
status: draft
---

<!-- Added 2026-11-18 from Stanford CS221 (lecture code, commit 3ac2452), Lecture 13 (evaluation functions) and Lecture 14 (recap of the chess evaluation function), in our own wording. -->

<!-- Added 2026-12-24 from UC Berkeley CS188 (Fall 2025), Lecture 6 (weighted linear evaluation functions) and the multi-agent project (several ghosts, depth counted in rounds, scoring an action by its successor), in our own wording; the small numbers are our own. -->

Alpha-beta pruning is exact but can still take exponential time. To play real games, search stops at a fixed depth and *guesses* the value of the states it stops at.

::: {#def-evaluation-function .definition name="Evaluation function, depth-limited minimax"}

An *evaluation function* $\text{Eval}(s)$ estimates $V_{\text{minmax}}(s)$ from features of the state, using prior knowledge of the game. *Depth-limited minimax* with depth $d_{\max}$ computes $V_{\text{minmax}}(s_{\text{start}},d_{\max})$, where

$$
\begin{aligned}
&V_{\text{minmax}}(s,d)=\\
&\begin{cases}\text{Utility}(s)&\!\!\text{end},\\ \text{Eval}(s)&\!\!d=0,\\ \max_aV_{\text{minmax}}(s_a,d-1)&\!\!\text{agent},\\ \min_aV_{\text{minmax}}(s_a,d-1)&\!\!\text{opp}.\end{cases}
\end{aligned}
$$

Here $d$ counts the remaining moves, $s_a=\text{Succ}(s,a)$, *end* means that $\text{IsEnd}(s)$ holds, and *agent* or *opp* is $\text{Player}(s)$.

:::

```{=latex}
\begin{algorithm}
\caption{Depth-limited minimax}
\begin{algorithmic}
\INPUT State $s$, remaining depth $d$, evaluation function $\text{Eval}$
\OUTPUT $V_{\text{minmax}}(s,d)$
\FUNCTION{DepthLimited}{$s,d$}
    \IF{$\text{IsEnd}(s)$} \RETURN $\text{Utility}(s)$ \ENDIF
    \IF{$d=0$} \RETURN $\text{Eval}(s)$ \ENDIF
    \STATE $\mathcal V\gets\{\textsc{DepthLimited}(\text{Succ}(s,a),d-1):a\in\text{Actions}(s)\}$
    \IF{$\text{Player}(s)=\text{agent}$} \RETURN $\max\mathcal V$ \ELSE \RETURN $\min\mathcal V$ \ENDIF
\ENDFUNCTION
\end{algorithmic}
\end{algorithm}
```

The usual form of $\text{Eval}$ is a weighted sum of features of the state, $\text{Eval}(s)=\sum_jw_jf_j(s)$. For Pac-Man, reciprocals of distances make near things count much more than far ones, as in

$$
\text{Eval}(s)=\frac{10}{d_{\text{food}}}-\frac{4}{d_{\text{ghost}}},
$$

where the distances to the nearest food and ghost are at least $1$ while the game is not over. An action is scored by the state it leads to: a move to $d_{\text{food}}=1$, $d_{\text{ghost}}=2$ scores $10-2=8$, and a move to $d_{\text{food}}=3$, $d_{\text{ghost}}=5$ scores $\tfrac{10}{3}-\tfrac45\approx2.533$, so the first is taken.

::: {#exm-evaluation-function-chess .example name="A chess evaluation function"}

A classic hand-made evaluation function for chess is

$$
\begin{gathered}
\text{Eval}(s)=\text{material}+\text{mobility}\\
+\,\text{king safety}+\text{centre control},
\end{gathered}
$$

with, for example,

$$
\begin{gathered}
\text{material}=10^{100}(K-K')\\
+\,9(Q-Q')+5(R-R')\\
+\,3(B-B'+N-N')\\
+\,(P-P'),\\
\text{mobility}=0.1\,(\text{moves}-\text{moves}'),
\end{gathered}
$$

where *moves* counts legal moves, $K,Q,R,B,N,P$ count the agent's kings, queens, rooks, bishops, knights and pawns and primed letters the opponent's.

:::

<!-- No figure: running depth-limited minimax on a small tree looks exactly like the minimax figure with some subtrees replaced by guessed numbers, and a realistic example (chess) is too large to draw. -->

With several opponents who move one after another, as with Pac-Man and $k$ ghosts, number the agent $i=0$ and the ghosts $i=1,\dots,k$. Let $d$ count rounds, so that it drops only after the last ghost, with $s_a$ as before:

$$
\begin{aligned}
&V(s,d,i)=\\
&\begin{cases}\text{Utility}(s)&\text{if }\text{IsEnd}(s),\\ \text{Eval}(s)&\text{if }d=0,\\ \max_aV(s_a,d,1)&\text{if }i=0,\\ \min_aV(s_a,d,i+1)&\text{if }0<i<k,\\ \min_aV(s_a,d-1,0)&\text{if }i=k.\end{cases}
\end{aligned}
$$

The move at the root is $\arg\max_aV(\text{Succ}(s_{\text{start}},a),d_{\max},1)$. For expectimax, replace each $\min$ by the average over that ghost's moves. Alpha-beta pruning works as before, with $\alpha$ and $\beta$ passed down through the consecutive $\min$ layers.

Depth-limited search comes with no guarantee: a position that looks good at the cut-off may lose a few moves later. The evaluation function plays the role of the future-cost heuristic in A* search (@sec-ai-search-a-star-search), and depth-limited search is combined with alpha-beta pruning, using $\text{Eval}$ also to order moves. Instead of designing $\text{Eval}$ by hand it can be learned by self-play with TD learning (@sec-ai-reinforcement-learning-td-learning).
