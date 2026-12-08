---
title: "The CHSH Game"
sources: [dewolfqc-17]
requires: [cs/quantum-nonlocality/bell-nonlocality, cs/quantum-foundations/unitary-gates]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 17 (CHSH), in our own wording; the quantum calculation is written out and checked numerically. Tsirelson's bound is cited. -->

The CHSH game is the smallest game on which entanglement beats every classical strategy, and its classical optimum is the CHSH inequality.

::: {#def-chsh .definition name="The CHSH game"}

Alice and Bob receive bits $x$ and $y$ and output bits $a$ and $b$. They win if

$$
a\oplus b=x\wedge y .
$$

:::

::: {#thm-chsh-classical .theorem name="Classical bound (CHSH inequality)"}

No classical strategy wins the CHSH game on all four inputs, and none wins with probability more than $3/4$ on a uniformly random input. (The value $3/4$ is attained, even on every single input; see the exercises.)

:::

::: {.proof}

1. A deterministic strategy is given by four bits: $a_0,a_1$, Alice's output on $x=0,1$, and $b_0,b_1$, Bob's on $y=0,1$.

2. Winning on all inputs means

$$
a_0\oplus b_0=0,\qquad a_0\oplus b_1=0,\qquad a_1\oplus b_0=0,\qquad a_1\oplus b_1=1 .
$$

3. Adding the four equations modulo $2$, each variable appears twice, so the left side is $0$ while the right side is $1$. Contradiction, so some input is lost, and the success probability on a uniformly random input is at most $3/4$.

4. A randomised classical strategy is a distribution over deterministic ones (@def-nonlocal-game), so its success probability (an average) is at most $3/4$ as well.

:::

::: {#thm-chsh-quantum .theorem name="An entangled strategy with winning probability $\cos^2(\pi/8)$"}

With the shared state $\frac1{\sqrt2}(|00\rangle-|11\rangle)$, Alice and Bob win the CHSH game on every input with probability $\cos^2(\pi/8)\approx0.854$.

:::

::: {.proof}

1. The state is obtained from an EPR pair by a local $Z$ on Alice's qubit. Let $R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}$ be the rotation. Alice applies $R(-\pi/16)$ if $x=0$ and $R(3\pi/16)$ if $x=1$, then measures in the computational basis and outputs the result $a$. Bob does the same with $y$ and outputs $b$.

2. If Alice rotates by $\theta_A$ and Bob by $\theta_B$, then $R(\theta)|0\rangle=\cos\theta|0\rangle+\sin\theta|1\rangle$ and $R(\theta)|1\rangle=-\sin\theta|0\rangle+\cos\theta|1\rangle$. Expanding the product and using the addition formulas, the state becomes

$$
\frac1{\sqrt2}\Big(\cos(\theta_A+\theta_B)\,(|00\rangle-|11\rangle)+\sin(\theta_A+\theta_B)\,(|01\rangle+|10\rangle)\Big).
$$

3. Hence $a\oplus b=0$ (outcomes $|00\rangle$ or $|11\rangle$) has probability $\cos^2(\theta_A+\theta_B)$.

4. The four angle sums are: $(x,y)=(0,0)$: $-\pi/8$; $(0,1)$ and $(1,0)$: $\pi/8$; $(1,1)$: $3\pi/8$.

5. If $x\wedge y=0$ we need $a\oplus b=0$, and this has probability $\cos^2(\pm\pi/8)=\cos^2(\pi/8)$. If $x\wedge y=1$ we need $a\oplus b=1$, with probability $1-\cos^2(3\pi/8)=\sin^2(3\pi/8)=\cos^2(\pi/8)$.

:::

A direct numerical evaluation of the four input pairs gives $0.8536$ each, which agrees with $\cos^2(\pi/8)=0.85355\dots$. Tsirelson showed (cited) that $\cos^2(\pi/8)$ is the best any quantum strategy can do, even with arbitrarily much entanglement; the bound is an exercise of this chapter.

::: {#fig-chsh-game-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->, faint] (-2.4,0) -- (2.8,0); \draw[->, faint] (0,-1.2) -- (0,2.8);
\draw[emph] (0,0) -- (2.2,0) node[lab, anchor=west] {$|0\rangle$};
\draw[emph] (0,0) -- (0,2.2) node[lab, anchor=south] {$|1\rangle$};
\draw[bold] (0,0) -- (22.5:2.2) node[lab, anchor=south west] {$\theta=\frac\pi8$};
\draw[faint] (0,0) -- (-22.5:2.2) node[lab, anchor=north west] {$-\frac\pi8$};
\draw[faint] (0,0) -- (67.5:2.2) node[lab, anchor=south west] {$\frac{3\pi}8$};
\end{tikzpicture}
\end{center}
```

The angle sums $\theta_A+\theta_B$ that occur: $\pm\pi/8$ (inputs with $x\wedge y=0$) and $3\pi/8$ (input $11$). The probability of $a\oplus b=0$ is $\cos^2$ of the angle.

:::
