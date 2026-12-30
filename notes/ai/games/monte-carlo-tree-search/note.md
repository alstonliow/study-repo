---
title: "Monte Carlo Tree Search"
sources: []
requires: [ai/games/game-evaluation-functions, ai/reinforcement-learning/upper-confidence-bound]
status: draft
---

<!-- TODO: source (Kocsis and Szepesvari 2006, the UCT algorithm; Silver et al. 2017, search guided by a network; neither is in raw/) -->

<!-- Added 2026-12-30 in our own wording; the run in example.md uses our own game and numbers. -->

What should we play when the game tree is too large to search and we have no good evaluation function (@def-evaluation-function)? *Monte Carlo tree search* plays many games from the current position. It keeps the results in a growing tree and spends more games on the moves that look promising.

We take a two-player zero-sum game (@def-two-player-game) in which players alternate. A node of the tree is a position. Each node $a$ below the root stores two numbers: $N_a$, how many simulations passed through it, and $W_a$, the sum of their results *for the player who moved into it*. So $W_a/N_a$ says how good that move has been for the player choosing it.

Choosing where to play next is a bandit problem at every node: exploit the move with the best mean, but keep trying the others. The method therefore adds a UCB bonus (@def-ucb) to the mean.

::: {#def-monte-carlo-tree-search .definition name="Monte Carlo tree search (UCT)"}

One *simulation* from the root has four steps.

1. *Selection.* While the node is not terminal and all its moves have children, go to the child $a$ with the largest
   $$
   \frac{W_a}{N_a}+c\sqrt{\frac{\ln N}{N_a}},
   $$
   where $N$ counts the visits of the current node and $c>0$ sets how much to explore.
2. *Expansion.* If the node reached is not terminal, add one child for a move that has none yet.
3. *Rollout.* From there, play random moves to the end of the game.
4. *Backup.* Let $v\in\{1,0,-1\}$ be the result for the player who moved into the node reached after step 2. Add $v$ to its $W$, $-v$ to its parent's, and so on, alternating up to the root. Add $1$ to $N$ on the whole path.

After all simulations, play the root move with the largest $N_a$.

:::

```{=latex}
\begin{algorithm}
\caption{Monte Carlo tree search}
\begin{algorithmic}
\INPUT Position $s$, number of simulations $n$, constant $c$
\OUTPUT A move
\STATE make a root $r$ for $s$, with $N=W=0$
\FOR{$i=1$ \TO $n$}
    \STATE $x\gets r$
    \WHILE{$x$ not terminal and no move untried}
        \STATE $x\gets$ child of largest UCB score
    \ENDWHILE
    \IF{$x$ is not terminal}
        \STATE $x\gets$ new child by an untried move
    \ENDIF
    \STATE play random moves from $x$ to the end
    \STATE $v\gets$ result for the player who moved into $x$
    \WHILE{$x$ exists}
        \STATE $N_x\gets N_x+1$
        \STATE $W_x\gets W_x+v$
        \STATE $v\gets-v$
        \STATE $x\gets$ parent of $x$
    \ENDWHILE
\ENDFOR
\RETURN the move to the child of $r$ with largest $N$
\end{algorithmic}
\end{algorithm}
```

The most visited move is returned, not the one with the best mean, because the mean of a rarely visited child is unreliable. Kocsis and Szepesvári (2006) show that with a suitable $c$ the probability of choosing a wrong root move tends to $0$ as the number of simulations grows (not proved here).

The usual mistake is to forget the change of sign in the backup. The numbers $W$ then mix the results of the two players, and the chosen move can stay wrong however many simulations are run.

@exm-monte-carlo-tree-search-run follows eight simulations of a small game by hand.

::: {#fig-monte-carlo-tree-search-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1.35cm]
\node[small vertex] (r) at (3,0) {$4$};
\node[small vertex] (a) at (1.9,-1) {$3$};
\node[small vertex] (b) at (4.7,-1) {$2$};
\node[small vertex] (c) at (0.7,-2) {$2$};
\node[small vertex] (d) at (3.3,-2) {$1$};
\node[small vertex] (e) at (0,-3) {$1$};
\node[small vertex] (f) at (1.5,-3) {$0$};
\node[small vertex] (g) at (2.8,-3) {$0$};
\draw[hl] (r) -- (a); \draw (r) -- (b);
\draw (a) -- (c); \draw (a) -- (d);
\draw (c) -- (e); \draw (c) -- (f); \draw (d) -- (g);
\node[lab,anchor=east] at (1.6,-0.85) {7, 3};
\node[lab,anchor=west] at (5,-1) {1, $-1$};
\node[lab,anchor=east] at (0.4,-1.85) {4, $-2$};
\node[lab,anchor=west] at (3.6,-2) {2, $-2$};
\node[lab] at (0,-3.4) {1, $-1$};
\node[lab] at (1.5,-3.4) {2, 2};
\node[lab] at (2.8,-3.4) {1, 1};
\end{tikzpicture}
\end{center}
```

The tree after the eight simulations of @exm-monte-carlo-tree-search-run. A circle holds the number of stones left; beside it are $N,W$. The root has $N=8$. A left edge takes $1$ stone and a right edge takes $2$. The chosen move is highlighted.

:::

Random rollouts say little in long games. Programs for Go and chess replace them by a trained network.

::: {#def-alphazero-search .definition name="Search guided by a network (AlphaZero)"}

A network $(p,v)=f_\theta(s)$ returns move probabilities $p$ and a value $v$ of $s$ for the player to move. Selection takes the move with the largest
$$
Q_a+c\,P_a\frac{\sqrt{\sum_bN_b}}{1+N_a},
$$
where $Q_a=W_a/N_a$ (taken as $0$ if $N_a=0$) and $P_a=p_a$. A node that is reached for the first time gets children for all its moves, with these priors, and there is no rollout. The value backed up to it is $-v$ (the network speaks for the player to move), then $v$ to its parent, alternating. A terminal node uses its true result.

:::

While $\sum_bN_b=0$ every score is $0$; programs often use the visit count of the node under the root, so that the first choice already follows the prior. The network is trained by *self-play* (Silver et al. 2017; usual form, not derived here):

1. at each position $s$ run the search and set $\pi_a\propto N_a^{1/T}$, where the *temperature* $T>0$ controls how random the play is;
2. draw the move from $\pi$; for exploration the root priors are first mixed with random noise $\eta$ from a Dirichlet distribution, $(1-\varepsilon)p+\varepsilon\eta$;
3. when the game ends, label each position with the result $z$ for the player to move there;
4. train on $(s,\pi,z)$ with the loss $(z-v)^2-\sum_a\pi_a\log p_a+c_\theta\|\theta\|^2$, and repeat with the new network.

The search gives better move probabilities than the network alone, and training pulls the network toward them. Usual settings are a few hundred simulations per move and $\varepsilon=0.25$.
