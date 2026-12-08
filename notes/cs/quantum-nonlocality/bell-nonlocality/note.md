---
title: "Local Realism and Quantum Non-Locality"
sources: [dewolfqc-17]
requires: [cs/quantum-foundations/measurement]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 17 (Quantum non-locality), in our own wording. -->

Measuring half of an EPR pair seems to change Bob's half instantly; Einstein hoped that a local realist theory could replace quantum mechanics, and Bell showed that no such theory can reproduce all quantum correlations.

If Alice measures her half of $\frac1{\sqrt2}(|00\rangle+|11\rangle)$ (@def-entanglement) in the computational basis and sees $b$, the joint state collapses to $|bb\rangle$, and a measurement in another basis collapses it to a state depending on both basis and outcome. This does not transmit information: from Bob's side the outcome distribution is the same whether or not Alice measured. For this particular experiment a shared coin flip, giving $|00\rangle$ or $|11\rangle$ with probability $\frac12$ each, is a *local realist* model with the same observable consequences. "Local" means no information or causation travels faster than light; "realist" means physical systems have definite properties, even if unknown to us.

::: {#def-nonlocal-game .definition name="Non-local game, local hidden variable and entangled strategies"}

In a *two-party non-locality scenario* Alice receives $x$ and Bob receives $y$ and they must produce outputs $a$ and $b$ satisfying a condition on $(x,y,a,b)$. Once the inputs are received no communication is allowed (physically: they are space-like separated).

- A *classical* (local realist) strategy lets them share a random variable, the *local hidden variable*; fixing its value, Alice's output is a function of $x$ and of it, Bob's a function of $y$ and of it. So classical strategies are exactly probability distributions over deterministic strategies $x\mapsto a$, $y\mapsto b$.
- A *quantum* strategy lets them share an entangled state, apply local operations depending on $x$ resp. $y$, and measure locally to get $a$ resp. $b$.

:::

::: {#fig-bell-nonlocality-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (A) at (0,0) {Alice};
\node[box] (B) at (6,0) {Bob};
\node[box] (E) at (3,-1.6) {shared state / hidden variable};
\draw[->, emph] (-0,1.6) -- node[lab, left] {$x$} (A);
\draw[->, emph] (6,1.6) -- node[lab, right] {$y$} (B);
\draw[->, emph] (A) -- ++(0,-1.0) node[lab, below] {$a$};
\draw[->, emph] (B) -- ++(0,-1.0) node[lab, below] {$b$};
\draw[faint] (E) -- (A); \draw[faint] (E) -- (B);
\end{tikzpicture}
\end{center}
```

The non-locality scenario. After the inputs arrive there is no communication; only the shared resource (a classical random variable or an entangled state) correlates the outputs.

:::

In the 1960s Bell found experiments whose predicted outcome distribution *cannot be produced by any local realist theory*. The statement that a certain game cannot be won with more than some probability by classical strategies is a *Bell inequality*. In the early 1980s Aspect and others carried such experiments out and found what quantum mechanics predicts, and later experiments closed the main loopholes (imperfect sources and detectors, insufficient separation); these experiments do not prove quantum mechanics, but they refute local realism. Despite its name, non-locality does not refute locality, only the conjunction of locality and realism. Quantum non-locality does not allow signalling: entanglement cannot replace communication (see the exercises of Chapter 18).

The next notes give three examples: the CHSH game (@sec-cs-quantum-nonlocality-chsh-game, one EPR pair), the magic square game (@sec-cs-quantum-nonlocality-magic-square-game, two pairs, perfect winning) and a game that classically needs much communication (@sec-cs-quantum-nonlocality-nonlocal-distributed-dj).
