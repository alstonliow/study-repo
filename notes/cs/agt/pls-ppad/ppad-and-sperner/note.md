---
title: "PPAD, Sperner's Lemma and the Complexity of Mixed Nash Equilibria"
sources: [cs364a-20]
requires: [cs/agt/pls-ppad/tfnp]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 20, in our own wording. The PPAD-completeness of mixed Nash is stated without proof, as in the lecture. -->

::: {#def-ppad .definition name="PPAD"}

A PPAD problem is specified like a PLS problem by three polynomial-time algorithms describing an exponentially large directed graph on the "intermediate solutions" in which every node has in- and out-degree at most $1$: the first gives a source node (the start), the second maps a node to its predecessor (this keeps the graph consistent), the third maps a node to its successor, or declares it a witness. Witnesses are sinks, or sources other than the start. *PPAD* is the class of all such problems ("polynomial parity argument, directed"), and completeness is defined by reductions as before.

:::

Naive path following from the start node must end at a witness, since the path cannot repeat a node. The graph may have cycles, there is no objective function, and the path can be exponentially long, so it is not known whether a witness can be found in polynomial time. A PLS problem is by contrast a walk in a DAG towards a sink.

::: {#thm-sperner-colouring .theorem name="Sperner's lemma"}

Take a triangle subdivided into small triangles and colour its vertices as follows: the three corners are red (top), green (left), blue (right); a vertex on a side of the large triangle takes one of the two colours of that side's ends; interior vertices take any of the three colours. Then the number of trichromatic small triangles (with all three colours) is odd, in particular at least one.

:::

::: {.proof}

1. Build a graph with one node for each small triangle plus a node outside the large triangle. For each red–green side of a small triangle put an edge joining it to the triangle across that side (the outside node if the side is on the boundary).

2. A trichromatic triangle has exactly one red–green side, so degree $1$. A triangle with colours red, red, green or red, green, green has exactly two red–green sides, degree $2$. A triangle without both red and green has degree $0$.

3. The outside node has degree equal to the number of red–green edges along the left side of the large triangle. Going from the green corner to the red corner the colour changes between red and green an odd number of times, so the degree is odd.

4. Every graph has an even number of odd-degree nodes, so the number of degree-$1$ nodes besides the outside node is odd. $\square$

:::

The proof is constructive: starting at the outside node and following edges leads to a trichromatic triangle. So finding one in an exponentially fine subdivision, given as a colouring function, is a PPAD problem (after orienting the edges and splitting the outside node so that its degree is one). It is the prototype PPAD problem, and the same proof works in higher dimensions with panchromatic simplices.

::: {#fig-ppad-and-sperner-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.3cm,y=1.1cm]
\coordinate (r) at (2,3); \coordinate (g) at (0,0); \coordinate (b) at (4,0);
\draw (r)--(g)--(b)--cycle;
\draw (1,1.5)--(3,1.5); \draw (0.5,0.75)--(1.5,0)--(2.5,1.5)--(3.5,0.75)--(2.5,0)--(1.5,1.5)--(0.5,0.75);
\node[lab] at (2,3.35) {R}; \node[lab] at (-0.4,-0.2) {G}; \node[lab] at (4.4,-0.2) {B};
\end{tikzpicture}
\end{center}
```

A triangle subdivided into smaller triangles, with corner colours red (R, top), green (G, left) and blue (B, right). Walking across red–green sides from the left side leads to a trichromatic triangle.

:::

::: {#rmk-ppad-and-sperner-1}

There are two connections. First, Sperner's lemma is the combinatorial heart of Nash's theorem: it gives Brouwer's fixed-point theorem, which gives Nash's theorem, and the path-following proof gives an exponential-time algorithm for an approximate MNE. Second, the converse (Daskalakis–Goldberg–Papadimitriou, Chen–Deng) is a deep theorem.

:::

::: {#thm-mne-ppad-complete .theorem name="Complexity of mixed Nash (Daskalakis–Goldberg–Papadimitriou; Chen–Deng)"}

Computing a mixed Nash equilibrium of a bimatrix game is PPAD-complete.

:::

The proof is long and is not given. It shows that even for two players no efficient algorithm is expected, unless PPAD $\subseteq$ P; with the zero-sum case solved by LP duality and no-regret learning (@thm-minimax-no-regret), this places the boundary of tractability for mixed Nash at general two-player games. Pure equilibria of congestion games are PLS-complete (@thm-congestion-pls-complete). Correlated and coarse correlated equilibria are tractable (@thm-swap-regret-reduction).
