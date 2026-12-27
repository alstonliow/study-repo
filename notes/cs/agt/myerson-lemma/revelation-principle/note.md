---
title: "The Revelation Principle"
sources: [cs364a-4]
requires: [cs/agt/myerson-lemma/single-item-auctions]
aliases: [cs/agt/algorithmic-mechanism-design/revelation-principle]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 4, in our own wording. -->

DSIC conflates two assumptions: (1) every participant has a dominant strategy whatever its private information, and (2) that strategy is to report the private information truthfully (*direct revelation*). A mechanism can satisfy (1) without (2): run a Vickrey auction on the bids $2\mathbf b$; each bidder's dominant strategy is to bid half its value.

::: {#thm-revelation-principle .theorem name="Revelation principle (dominant strategies)"}

For every mechanism $M$ in which every participant always has a dominant strategy (whatever its private data), there is a direct-revelation DSIC mechanism $M'$ that produces, for every profile of true private data, the same outcome as $M$.

:::

::: {.proof}

1. Let $s_i(v_i)$ be the dominant strategy of participant $i$ in $M$ when its private data is $v_i$.

2. Define $M'$: collect reported data $\mathbf v$, compute the actions $s_1(v_1),\dots,s_n(v_n)$, and output what $M$ outputs on these actions. This is a "mechanism that plays the strategies for the participants".

3. For a participant with true data $v_i$, reporting $v_i$ makes $M'$ play $s_i(v_i)$ in $M$. Since $s_i(v_i)$ is a dominant strategy of $M$, it is at least as good as the action $s_i(v_i')$ that any other report $v_i'$ induces, for all reports of the others. So truthful reporting is dominant in $M'$.

4. If everyone reports truthfully, $M'$ plays the dominant strategies in $M$ and outputs the same outcome.

:::

The same simulation argument works for weaker solution concepts (Bayes–Nash equilibrium of $M$ becomes truthful Bayes–Nash equilibrium of $M'$).

::: {#rmk-revelation-principle-critique}

The principle says that no loss of generality in *what outcomes can be achieved* comes from restricting to direct revelation; it says nothing about how convenient the mechanism is. A direct-revelation mechanism asks a bidder to know its whole valuation (a bundle valuation for every set of items, say) and to compute nothing, which can be impractical. Ascending (English-style) auctions, studied later (@sec-cs-agt-vcg-and-combinatorial-auctions-spectrum-auctions), let bidders learn their valuations gradually and are easier to play; they are not direct-revelation, and the revelation principle says only that a direct equivalent exists.

:::

::: {#fig-revelation-principle-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (m) at (4.2,0) {mechanism $M$};
\node[box] (s) at (1.6,0) {strategies $s_i$};
\node[lab] at (-0.9,0) {$\mathbf v$};
\draw[->] (-0.6,0)--(s);
\draw[->] (s)--(m);
\draw[->] (m)--(6.6,0) node[right,lab] {outcome};
\draw[regionA] (0.4,-0.9) rectangle (5.6,0.9);
\node[lab] at (3,-1.3) {new mechanism $M'$ (direct revelation)};
\end{tikzpicture}
\end{center}
```

$M'$ wraps $M$ and plays each participant's dominant strategy for it.

:::
