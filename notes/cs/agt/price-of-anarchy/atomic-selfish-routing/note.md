---
title: "Atomic Selfish Routing and the 5/2 Bound"
sources: [cs364a-12]
requires: [cs/agt/price-of-anarchy/selfish-routing]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 12, in our own wording. The integer inequality is proved here (the lecture leaves it as an exercise). The four-player example is the lecture's; its network is described in words and recomputed below. -->

In the atomic model each of finitely many players controls one unit of traffic and must choose a single path.

::: {#def-atomic-routing .definition name="Atomic selfish routing game"}

There are $k$ players; player $i$ has a source $s_i$, a destination $t_i$ and chooses a single $s_i$–$t_i$ path $P_i$. With $f_e$ the number of players whose path uses $e$, player $i$ pays $\sum_{e\in P_i}c_e(f_e)$. An outcome is a *pure Nash equilibrium (PNE)* if no player can lower their cost by changing only their own path (a Nash equilibrium in pure strategies). The cost of an outcome is $C(f)=\sum_ef_e\,c_e(f_e)$, and

$$
\mathrm{POA}=\frac{\text{cost of the worst equilibrium}}{\text{cost of an optimal outcome}} .
$$

:::

Unlike the nonatomic case, different equilibria may have different costs, which is why the worst one is taken.

::: {#exm-atomic-pigou .example name="Atomic Pigou"}

Two players, two parallel edges from $s$ to $t$: one with cost $x$, one with constant cost $2$. Sending one player on each edge costs $1+2=3$ and is an equilibrium (the lower player would pay $2$ by joining the other edge, and the other would pay $2$ by moving onto the cost-$x$ edge). Both on the cost-$x$ edge costs $2+2=4$ and is also an equilibrium. The price of anarchy is $\tfrac43$.

:::

::: {#fig-atomic-selfish-routing-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=3cm,y=0.9cm]
\node[small vertex] (s) at (0,0) {$s$};
\node[small vertex] (t) at (1,0) {$t$};
\draw[->] (s) to[bend left=35] node[above,lab] {$c(x)=2$} (t);
\draw[->] (s) to[bend right=35] node[below,lab] {$c(x)=x$} (t);
\end{tikzpicture}
\end{center}
```

Atomic Pigou, two players. The equilibria split the players (cost $3$) or put both on the cost-$x$ edge (cost $4$).

:::

::: {#exm-atomic-triangle .example name="The price of anarchy $5/2$ is attained"}

Four players in the lecture's bidirected triangle network. Each player has a one-hop path and a two-hop path; four of the edges have cost $c(x)=x$ and the others cost $0$. If all use their one-hop paths each uses an edge alone, so each pays $1$ and $C=4$; this is the optimum and also an equilibrium. If all use their two-hop paths the two players who share cost-$x$ edges pay $3$ each and the other two pay $2$ each, so $C=10$, and this is also an equilibrium. The price of anarchy of this instance is $10/4=\tfrac52$.

:::

::: {#lem-integer-inequality .lemma name="An integer inequality"}

For all integers $y,z\ge0$,

$$
y(z+1)\ \le\ \tfrac53y^2+\tfrac13z^2 .
$$

:::

::: {.proof}

The claim is $z^2-3yz+5y^2-3y\ge0$.

1. If $y=0$ it reads $z^2\ge0$.

2. If $y=1$ it reads $z^2-3z+2=(z-1)(z-2)\ge0$, true for every integer $z$.

3. If $y\ge2$, view the left side as a quadratic in $z$. Its discriminant is $9y^2-4(5y^2-3y)=-11y^2+12y<0$, so it is positive. $\square$

:::

::: {#thm-atomic-affine-poa .theorem name="Price of anarchy of atomic routing with affine costs (Awerbuch–Azar–Epstein; Christodoulou–Koutsoupias)"}

In every atomic selfish routing game with affine cost functions $c_e(x)=a_ex+b_e$, $a_e,b_e\ge0$, the price of anarchy is at most $\tfrac52$.

:::

::: {.proof}

Let $f$ be a PNE and $f^*$ an optimal outcome, with player $i$ using $P_i$ in $f$ and $P_i^*$ in $f^*$.

1. *Use the equilibrium hypothesis.* If $i$ deviates to $P_i^*$ their cost does not decrease. On edges already in $P_i$ the load is unchanged and on newly used edges it rises by one; since costs are nondecreasing,
$$
\sum_{e\in P_i}c_e(f_e)\ \le\ \sum_{e\in P_i^*}c_e(f_e+1).
$$

2. *Sum over players.* The term $c_e(f_e+1)$ appears $f^*_e$ times on the right, so
$$
C(f)\ \le\ \sum_ef^*_e\,c_e(f_e+1)=\sum_e\big[a_ef^*_e(f_e+1)+b_ef^*_e\big].
$$

3. *Disentangle.* By @lem-integer-inequality with $y=f^*_e$, $z=f_e$,
$$
C(f)\ \le\ \sum_e\Big[a_e\big(\tfrac53f_e^{*2}+\tfrac13f_e^2\big)+b_ef^*_e\Big]\ \le\ \tfrac53C(f^*)+\tfrac13C(f).
$$

4. Subtracting $\tfrac13C(f)$ and multiplying by $\tfrac32$ gives $C(f)\le\tfrac52C(f^*)$. $\square$

:::

::: {#rmk-atomic-selfish-routing-1}

The proof is a template: an equilibrium inequality from deviating to the optimum, summing over players, and a per-edge inequality. Lecture 14 turns it into the notion of a smooth game.

:::
