---
title: "The Prophet Inequality"
sources: [cs364a-6]
requires: [math/probability/random-variables/random-variables]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 6, in our own wording; proof written out in steps. -->

::: {#def-prophet-game .definition name="The prophet game"}

There are $n$ stages. In stage $i$ a prize $\pi_i\ge 0$ is drawn from a distribution $G_i$; the $G_i$ are known in advance and independent. The prize $\pi_i$ is revealed only at stage $i$, and then the player either accepts it, ending the game with reward $\pi_i$, or discards it for good and moves on. A *prophet* who sees all prizes in advance earns $\max_i\pi_i$.

:::

The difficulty is a trade-off: accepting a decent early prize risks missing a great later one; waiting risks ending with a poor prize.

::: {#thm-prophet-inequality .theorem name="Prophet inequality"}

For all independent $G_1,\dots,G_n$ there is a threshold $t$ such that the strategy "accept the first prize with $\pi_i\ge t$" earns expected reward at least $\tfrac12\,\mathbb{E}\bigl[\max_i\pi_i\bigr]$. The guarantee holds even if, whenever several prizes exceed $t$, the strategy takes the smallest of them.

:::

::: {.proof}

Write $z^+=\max(z,0)$ and let $q(t)=\Pr[\pi_j<t\ \forall j]$, the probability that the threshold strategy accepts nothing. Assume there is a $t$ with $q(t)=\tfrac12$ (the general case is Problem Set 2, Problem 8).

*Lower bound on the strategy.*

1. With probability $1-q(t)$ the strategy accepts a prize of value at least $t$, so it earns the baseline $t$ then.

2. Add an "extra credit" $\pi_i-t$ when *exactly one* prize $i$ exceeds the threshold (ignore the extra credit if two or more prizes exceed it). The expected reward is at least
$$
(1-q(t))\,t+\sum_{i=1}^n\mathbb{E}\bigl[\pi_i-t\mid\pi_i\ge t\bigr]\Pr[\pi_i\ge t]\cdot\Pr[\pi_j<t\ \ \forall j\ne i].
$$
Here independence factors the probability of "$\pi_i\ge t$ and all others below $t$".

3. $\mathbb{E}[\pi_i-t\mid\pi_i\ge t]\Pr[\pi_i\ge t]=\mathbb{E}[(\pi_i-t)^+]$, and $\Pr[\pi_j<t\ \forall j\ne i]\ge q(t)$. So the reward is at least
$$
(1-q(t))\,t+q(t)\sum_{i=1}^n\mathbb{E}\bigl[(\pi_i-t)^+\bigr]. \tag{1}
$$

*Upper bound on the prophet.*

4. $\max_i\pi_i=t+\max_i(\pi_i-t)\le t+\max_i(\pi_i-t)^+\le t+\sum_i(\pi_i-t)^+$, so
$$
\mathbb{E}\bigl[\max_i\pi_i\bigr]\le t+\sum_{i=1}^n\mathbb{E}\bigl[(\pi_i-t)^+\bigr]. \tag{2}
$$

*Comparison.*

5. With $q(t)=\tfrac12$, (1) equals $\tfrac12\bigl(t+\sum_i\mathbb{E}[(\pi_i-t)^+]\bigr)$, which is at least half of the right side of (2), hence at least $\tfrac12\mathbb{E}[\max_i\pi_i]$.

6. The lower bound in step 2 credits only the baseline $t$ when two or more prizes exceed $t$, so it holds whichever of them the strategy takes.

:::

::: {#exm-prophet-tight .example name="The factor $\tfrac12$ cannot be improved"}

Let $\pi_1=1$ with certainty and $\pi_2=1/\varepsilon$ with probability $\varepsilon$ and $0$ otherwise. A player who takes $\pi_1$ earns $1$; one who waits earns $\varepsilon\cdot\tfrac1\varepsilon=1$. The prophet earns $1\cdot(1-\varepsilon)+1=2-\varepsilon$. So no strategy beats $\tfrac{1}{2-\varepsilon}\approx\tfrac12$ of the prophet (Problem Set 2, Problem 8(b) shows this for every constant above $\tfrac12$).

:::

::: {#fig-prophet-inequality-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.1cm,y=0.5cm]
\draw[->] (0,0)--(5.6,0);
\foreach \i/\h in {1/3,2/7,3/5} {
  \fill[tintA] (\i*1.4-0.4,0) rectangle (\i*1.4+0.4,\h*0.9/1.8);
}
\draw[dashed,hl] (0.4,2.0)--(5.4,2.0) node[right,lab] {$t=4$};
\foreach \i/\h in {1/3,2/7,3/5} \node[lab] at (\i*1.4,-0.6) {stage \i};
\node[tick] at (2.8,3.7) {accepted: $7$};
\end{tikzpicture}
\end{center}
```

A threshold strategy: prizes $3,7,5$ and $t=4$. The first prize at least $t$ ends the game.

:::
