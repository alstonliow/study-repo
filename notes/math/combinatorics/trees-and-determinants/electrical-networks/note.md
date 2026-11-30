---
title: "Electrical Networks and Spanning Trees"
sources: [mit18212-30, mit18212-31]
requires: [math/combinatorics/trees-and-determinants/matrix-tree-theorem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 30-31, in our own wording; proofs written out in steps. -->

::: {#def-network .definition name="Electrical network"}

An *electrical network* is a connected graph $G$ with a resistance $R_e>0$ on each edge, equivalently a conductance $c_e=1/R_e$. A *flow* assigns a potential $v_u$ to every vertex and a current $I_{u\to u'}=-I_{u'\to u}$ to every oriented edge. The physical laws are:

- *Ohm's law:* the current along an edge $uu'$ is $I_{u\to u'}=c_{uu'}(v_u-v_{u'})$.
- *Kirchhoff's first law:* the total current out of each vertex is $0$, except at the vertices where current is injected or removed.
- *Kirchhoff's second law:* the voltages around any cycle add up to $0$; this is automatic when the voltages are differences of potentials.

:::

::: {#prp-network-laplacian .proposition name="The network equation"}

Let $L$ be the Laplacian of $G$ with edge weights $c_e$. If the external current entering at each vertex $u$ is $j_u$, then $Lv=j$.

:::

::: {.proof}

The net current out of $u$ is $\sum_{u'}c_{uu'}(v_u-v_{u'})=(Lv)_u$ by Ohm's law, and it equals $j_u$ by Kirchhoff's first law. $\blacksquare$

:::

::: {#def-effective-resistance .definition name="Effective resistance"}

Send one unit of current into $A$ and out of $B$, so $j=\varepsilon_A-\varepsilon_B$ with the potential normalized by $v_B=0$. The *effective resistance* is $R_{AB}=v_A-v_B=v_A$.

:::

::: {#thm-effective-resistance .theorem name="Resistance by spanning trees"}

With conductances as weights,
$$
R_{AB}=\frac{\displaystyle\sum_{F}w(F)}{\displaystyle\sum_Tw(T)},
$$
where $T$ runs over spanning trees and $F$ over spanning forests with exactly two components, one containing $A$ and the other $B$ (weights are products of the conductances of the edges used).

:::

::: {.proof}

1. Deleting row and column $B$ gives $L_{(B)}v'=\varepsilon_A$ on the remaining vertices, with $L_{(B)}$ invertible by @thm-matrix-tree. Hence $v_A=(L_{(B)}^{-1})_{AA}$.

2. By the cofactor formula, $(L_{(B)}^{-1})_{AA}=\det L_{(\{A,B\})}/\det L_{(B)}$.

3. By @thm-matrix-tree with $S=\{B\}$ the denominator is the weighted number of spanning trees. With $S=\{A,B\}$ the numerator is the weighted number of in-forests rooted at $\{A,B\}$, i.e. spanning forests with two components containing $A$ and $B$ respectively. $\blacksquare$

:::

::: {#exm-triangle-resistance .example name="A triangle"}

Let $A,B,C$ be joined by edges $AC$, $BC$, $AB$ of resistances $R_1,R_2,R_3$ (conductances $c_i=1/R_i$). The spanning trees have weights $c_1c_2+c_1c_3+c_2c_3$; the forests separating $A$ from $B$ are the single edges $AC$ and $BC$, with weight $c_1+c_2$. So $R_{AB}=\dfrac{c_1+c_2}{c_1c_2+c_1c_3+c_2c_3}=\dfrac{R_3(R_1+R_2)}{R_1+R_2+R_3}$, which is the series resistance $R_1+R_2$ in parallel with $R_3$.

:::

::: {#fig-electrical-networks-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0.00,0.00) {$A$};
\node[small vertex] (b) at (3.00,0.00) {$B$};
\node[small vertex] (c) at (1.50,2.00) {$C$};
\draw (a) -- node[lab,tick,left] {$R_1$} (c);
\draw (b) -- node[lab,tick,right] {$R_2$} (c);
\draw (a) -- node[lab,tick,below] {$R_3$} (b);
\end{tikzpicture}
\end{center}
```

The triangle network of the example: between $A$ and $B$ the resistance $R_3$ is in parallel with the series connection $R_1+R_2$.

:::

::: {#prp-series-parallel .proposition name="Series and parallel connection"}

If two networks share only the vertex $C$, with $A$ in the first and $B$ in the second, then $R_{AB}=R_{AC}+R_{CB}$ (series). If two networks share exactly the two vertices $A,B$, then $R_{AB}^{-1}=R^{(1)-1}_{AB}+R^{(2)-1}_{AB}$ (parallel).

:::

::: {.proof}

1. *Series.* A unit current flowing from $A$ to $B$ must pass through $C$, so it produces the voltage drops $R_{AC}$ and $R_{CB}$ in the two parts; the drops add.

2. *Parallel.* A voltage $V$ between $A$ and $B$ drives, in each network, the current $V/R^{(i)}_{AB}$, and the total current is the sum, so the conductances add. $\blacksquare$

:::

::: {#prp-random-walk-potential .proposition name="Potentials and random walks"}

Run a random walk on $G$ that jumps from $u$ to a neighbour $u'$ with probability $c_{uu'}/\sum_{u''}c_{uu''}$. Fix $A\ne B$ and let $h(u)$ be the probability that the walk started at $u$ reaches $A$ before $B$. Then $h$ is the potential of the network with $v_A=1$ and $v_B=0$.

:::

::: {.proof}

1. For $u\ne A,B$, conditioning on the first step gives $h(u)=\sum_{u'}\frac{c_{uu'}}{\sum c_{uu''}}h(u')$, i.e. $(Lh)_u=0$: no current is injected at $u$.

2. The potential $v$ with $v_A=1$, $v_B=0$ and $(Lv)_u=0$ elsewhere is unique (a harmonic function attains its maximum and minimum on $\{A,B\}$, so the difference of two solutions is $0$). Hence $h=v$. $\blacksquare$

:::
