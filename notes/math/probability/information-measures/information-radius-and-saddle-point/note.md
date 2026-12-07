---
title: "Capacity as Information Radius and the Saddle Point"
sources: [mit6441-3, mit6441-4]
requires: [math/probability/information-measures/data-processing-inequality]
status: draft
---

<!-- Added 2026-12-07 from MIT 6.441 (Spring 2016), Lecture 3 (Section 3.2) and Lecture 4 (Sections 4.1 and 4.4 to 4.5), in our own wording, for finite alphabets; proofs written out in steps. -->

The channel coding theorem (@sec-math-probability-channel-coding-channel-capacity) expresses capacity as the largest mutual information $\max_{P_X}I(X;Y)$ over input laws. This note rewrites that maximum as a minimax over output laws, which gives a test for optimality and bounds that hold for every channel.

Fix a channel $W=P_{Y\mid X}$ on finite alphabets and write $W_x=P_{Y\mid X=x}$. For an input law $P$, let $PW$ be the output law.

::: {#thm-golden-formula .theorem name="Golden formula"}

For every output law $Q_Y$ with $D(PW\,\|\,Q_Y)<\infty$,
$$I(X;Y)=D\bigl(W\,\|\,Q_Y\mid P\bigr)-D\bigl(PW\,\|\,Q_Y\bigr).$$
In particular $I(X;Y)=\min_{Q_Y}D(W\,\|\,Q_Y\mid P)=\min_{Q_Y}\sum_xP(x)D(W_x\,\|\,Q_Y)$, attained at $Q_Y=PW$.

:::

::: {.proof}

1. Expand $I(X;Y)=E\bigl[\log\frac{W_X(Y)}{(PW)(Y)}\bigr]=E\bigl[\log\frac{W_X(Y)}{Q_Y(Y)}\bigr]-E\bigl[\log\frac{(PW)(Y)}{Q_Y(Y)}\bigr]$.

2. The first expectation is $D(W\,\|\,Q_Y\mid P)$, the second is $D(PW\,\|\,Q_Y)$ because $Y\sim PW$.

3. Since $D(PW\,\|\,Q_Y)\ge0$ with equality iff $Q_Y=PW$, the minimum is attained there.

:::

::: {#thm-mutual-information-concavity .theorem name="Concavity and convexity of mutual information"}

For a fixed channel, $P\mapsto I(P,W)$ is concave. For a fixed input law, $W\mapsto I(P,W)$ is convex.

:::

::: {.proof}

1. By @thm-golden-formula, $I(P,W)=\min_{Q}\sum_xP(x)D(W_x\,\|\,Q)$. For fixed $Q$ the expression is linear in $P$, and a pointwise minimum of linear functions is concave.

2. For fixed $P$, the map $W\mapsto D(W\,\|\,Q)$ summed against $P$ is convex in $W$ (joint convexity of divergence, @thm-f-divergence-properties). Writing $I(P,W)=D(P_XW\,\|\,P_X\otimes PW)$ as a divergence between two laws that are each linear in $W$, it is convex.

:::

Concavity makes the capacity problem a concave maximisation over the simplex, so a local maximum is global and has a clean characterisation.

::: {#thm-capacity-kkt .theorem name="Optimality condition for the capacity-achieving distribution"}

Let $C=\max_PI(P,W)$. A law $P^*$ attains it iff
$$D\bigl(W_x\,\|\,P^*W\bigr)=C\ \text{ for all }x\text{ with }P^*(x)>0,\qquad D\bigl(W_x\,\|\,P^*W\bigr)\le C\ \text{ for all other }x .$$
The output law $P^*W$ is the same for every maximiser.

:::

::: {.proof}

1. (Sufficiency) Suppose $P^*$ satisfies the condition, and let $P$ be any input law. Apply @thm-golden-formula with $Q_Y=P^*W$: $I(P,W)\le\sum_xP(x)D(W_x\,\|\,P^*W)\le C'$, where $C'=\max_xD(W_x\,\|\,P^*W)$. The condition says $C'=\sum_xP^*(x)D(W_x\,\|\,P^*W)=I(P^*,W)$, hence $I(P,W)\le I(P^*,W)$.

2. (Necessity) Let $P^*$ be a maximiser, $x$ any input, and $P_t=(1-t)P^*+t\delta_x$ for $t\in[0,1]$. Using $I(P,W)=\sum_{x'}P(x')D(W_{x'}\,\|\,PW)$, the derivative at $t=0$ is
$$\frac d{dt}I(P_t,W)\Big|_{t=0}=D\bigl(W_x\,\|\,P^*W\bigr)-I(P^*,W),$$
because the term from differentiating the output law is $-\log e\sum_y(W_x-P^*W)(y)=0$.

3. Since $t=0$ is a maximum, this derivative is $\le0$ for every $x$, which is the inequality. Averaging the derivative over $x\sim P^*$ gives $\sum_xP^*(x)\bigl[D(W_x\,\|\,P^*W)-I(P^*,W)\bigr]=0$, so each term with $P^*(x)>0$ must vanish.

4. For uniqueness of the output, two maximisers $P_1,P_2$ have $\tfrac12(P_1+P_2)$ also optimal by concavity, with equality in the concavity step, which by the golden formula forces $P_1W=P_2W$.

:::

::: {#thm-capacity-information-radius .theorem name="Capacity equals the information radius"}

$$C=\max_PI(P,W)=\min_{Q_Y}\max_xD\bigl(W_x\,\|\,Q_Y\bigr).$$
The minimising $Q_Y$ is the optimal output law $P^*W$ of @thm-capacity-kkt.

:::

::: {.proof}

1. ($\ge$) For any $Q_Y$ and any $P^*$, $\max_xD(W_x\,\|\,Q_Y)\ge\sum_xP^*(x)D(W_x\,\|\,Q_Y)\ge I(P^*,W)=C$ by the minimum form of @thm-golden-formula.

2. ($\le$) Take $Q_Y=P^*W$: by @thm-capacity-kkt, $\max_xD(W_x\,\|\,P^*W)=C$.

:::

The minimax is a saddle point: $(P^*,P^*W)$ satisfies $\sum_xP(x)D(W_x\,\|\,P^*W)\le C\le\sum_xP^*(x)D(W_x\,\|\,Q)$ for all $P$ and $Q$. Geometrically, capacity is the radius of the smallest divergence ball around some $Q_Y$ that contains all the output distributions $W_x$, and $P^*$ puts weight only on the points $W_x$ that touch its boundary (@fig-information-radius-and-saddle-point-1).

::: {#fig-information-radius-and-saddle-point-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[regionA] (0,0) circle (1.6);
\node[hl dot] (q) at (0,0) {};
\node[lab, below] at (0,-0.15) {$Q^*=P^*W$};
\node[dot] (a) at (1.6,0) {};
\node[dot] (b) at (-0.8,1.386) {};
\node[dot] (c) at (-0.8,-1.386) {};
\node[dot] (d) at (0.3,0.5) {};
\node[lab, right] at (1.65,0) {$W_{x_1}$};
\node[lab, above left] at (-0.8,1.386) {$W_{x_2}$};
\node[lab, below left] at (-0.8,-1.386) {$W_{x_3}$};
\node[lab, right] at (0.35,0.55) {$W_{x_4}$};
\draw[faint] (q) -- (a); \draw[faint] (q) -- (b); \draw[faint] (q) -- (c);
\node[lab] at (0.85,0.35) {$C$};
\end{tikzpicture}
\end{center}
```

Capacity as a radius: all rows $W_x$ lie within divergence $C$ of $Q^*$, and the inputs on the boundary ($x_1,x_2,x_3$) carry the optimal input law; $x_4$ is inside and gets probability zero.

:::

For the binary symmetric channel $\mathrm{BSC}(\delta)$, symmetry makes $D(W_x\,\|\,\mathrm{Bern}(\tfrac12))=\log2-h(\delta)$ for both inputs, so the uniform input satisfies @thm-capacity-kkt and $C=\log2-h(\delta)$, which is $0.5001$ bits for $\delta=0.11$.
