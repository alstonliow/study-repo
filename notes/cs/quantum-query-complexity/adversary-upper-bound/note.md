---
title: "The Adversary Bound Is an Upper Bound"
sources: [dewolfqc-12]
requires: [cs/quantum-query-complexity/generalized-adversary-bound, cs/quantum-algorithms/phase-estimation]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 12 (ADV± is an upper bound on quantum query complexity), in our own wording; the construction follows Lee, Mittal, Reichardt, Špalek and Szegedy. Only query complexity is bounded, not gate complexity. The coefficient of the $u$-sum in |φ⟩ is 0.005 here; the source prints 0.01, with which the inner product with |ψ_y⟩ would not vanish (a factor 2 from ⟨t_x^+|t_y^-⟩). -->

The surprise of the adversary method is that the lower bound is tight: a feasible solution of the dual SDP is an algorithm. Together with @thm-generalized-adversary this shows that $\mathrm{ADV}^\pm(f)$ is, up to a constant factor, the quantum query complexity of every Boolean function.

::: {#thm-adversary-upper-bound .theorem name="ADV± upper-bounds the query complexity"}

Let $f:\mathcal D\to\{0,1\}$ and let $\{u_{xj},v_{xj}\}$ be a feasible solution of the dual SDP of @def-adv-bound with objective value $A\ge1$. Then $f$ can be computed with bounded error by a quantum algorithm with $O(A)$ queries.

:::

The algorithm works on three registers: the first spanned by $|j\rangle$ ($j\in[N]$) and $|0\rangle$, the second a qubit, the third spanned by the dimensions of the vectors $v_{xj}$ and by a special state $|0\rangle$. For each input $x$ let

$$
|t_x^\pm\rangle=\tfrac1{\sqrt2}\bigl(|0\rangle|0\rangle|0\rangle\pm|1\rangle|f(x)\rangle|0\rangle\bigr),
$$

where $|1\rangle$ is a fixed basis state of the first register. The starting state is $|000\rangle=\frac1{\sqrt2}(|t_x^+\rangle+|t_x^-\rangle)$, and multiplying $|t_x^+\rangle$ by $+1$ and $|t_x^-\rangle$ by $-1$ would give $\frac1{\sqrt2}(|t_x^+\rangle-|t_x^-\rangle)=|1\rangle|f(x)\rangle|0\rangle$, which contains $f(x)$. The sign is produced by phase estimation of a unitary $U_x=(2\Pi_x-I)(2\Lambda-I)$, a product of two reflections.

::: {#def-adversary-reflections .definition name="The two reflections"}

For each $y\in\mathcal D$ let $|\psi_y\rangle=\frac{0.01}{\sqrt A}|t_y^-\rangle-\sum_j|j\rangle|\overline{y_j}\rangle|v_{yj}\rangle$ with $\overline{y_j}=1-y_j$; note $\lVert\psi_y\rVert\le\frac{0.01}{\sqrt A}+\sqrt A$. $\Lambda$ is the projector onto the orthogonal complement of $\mathrm{span}\{|\psi_y\rangle\}$; $2\Lambda-I$ needs no query because it does not depend on $x$. $\Pi_x$ is the projector onto the span of the states whose first two registers are $|j\rangle|x_j\rangle$ (third register arbitrary) together with the states whose third register is $|0\rangle$; $2\Pi_x-I$ costs one query (@prob-dewolfqc-12-q5).

:::

::: {#lem-adversary-plus .lemma name="$t_x^+$ is nearly fixed"}

$|t_x^+\rangle$ is within distance $0.005$ of an eigenvector $|\phi\rangle$ of $U_x$ of eigenvalue $1$.

:::

::: {.proof}

1. Put $|\phi\rangle=|t_x^+\rangle+\frac{0.005}{\sqrt A}\sum_j|j\rangle|x_j\rangle|u_{xj}\rangle$. The second term has norm at most $0.005$ since $\sum_j\lVert u_{xj}\rVert^2\le A$.

2. $|\phi\rangle\perp|\psi_y\rangle$ for all $y$. The $t$-parts and the $u,v$-parts are orthogonal, because $|t\rangle$ has third register $|0\rangle$ and the vectors $u,v$ do not. Now $\langle t_x^+|t_y^-\rangle=\frac12[f(x)\ne f(y)]$, and by the dual constraint $\bigl(\sum_j|j\rangle|x_j\rangle|u_{xj}\rangle\bigr)^*\sum_j|j\rangle|\overline{y_j}\rangle|v_{yj}\rangle=\sum_{j:x_j\ne y_j}\langle u_{xj}|v_{yj}\rangle=[f(x)\ne f(y)]$. So $\langle\phi|\psi_y\rangle=\frac{0.01}{\sqrt A}\cdot\frac12[f(x)\ne f(y)]-\frac{0.005}{\sqrt A}[f(x)\ne f(y)]=0$. Hence $|\phi\rangle$ is fixed by $2\Lambda-I$.

3. $|\phi\rangle$ is a combination of $|t_x^+\rangle$ (third register $|0\rangle$) and states $|j\rangle|x_j\rangle|\cdot\rangle$, so it lies in the subspace of $\Pi_x$ and is fixed by $2\Pi_x-I$. Hence $U_x|\phi\rangle=|\phi\rangle$. $\square$

:::

::: {#lem-adversary-minus .lemma name="$t_x^-$ has large eigenphase"}

Let $\Theta=1/(1000A)$. $|t_x^-\rangle$ is within distance $\frac1{20}+\frac1{2000A}$ of a superposition of eigenvectors of $U_x$ with eigenphases $\theta\in(-\pi,\pi]$, $|\theta|>\Theta$.

:::

::: {.proof}

1. Let $P_\Theta$ project onto the eigenvectors of $U_x$ with $|\theta|\le\Theta$, and $w=100\sqrt A|\psi_x\rangle$. Then $\Pi_xw=|t_x^-\rangle$ (the sum part of $\psi_x$ lies outside the range of $\Pi_x$). Put $v=P_\Theta|t_x^-\rangle$; we show $\lVert v\rVert$ is small.

2. Let $v'=(2\Lambda-I)v$, $v''=(2\Pi_x-I)v'=U_xv$. On the small-phase eigenvectors $|1-e^{i\theta}|\le\Theta$, so $\lVert v-v''\rVert\le\Theta\lVert v\rVert$.

3. $v+v'=2\Lambda v$ lies in the range of $\Lambda$, hence is orthogonal to $|\psi_x\rangle$ and to $w$. Expanding $0=\langle v+v'|w\rangle$ along $\Pi_x$ and $I-\Pi_x$ and using $\Pi_xv'=\Pi_xv''$, $(I-\Pi_x)v'=-(I-\Pi_x)v''$ gives $\langle v+v''|\Pi_xw\rangle+\langle v-v''|(I-\Pi_x)w\rangle=0$.

4. Therefore $\lVert v\rVert^2=\langle v|\Pi_x|w\rangle=\frac12\langle v-v''|(2\Pi_x-I)|w\rangle\le\frac12\lVert v-v''\rVert\lVert w\rVert\le\frac12\Theta\lVert v\rVert\cdot100\sqrt A\Bigl(\frac{0.01}{\sqrt A}+\sqrt A\Bigr)=\Bigl(\frac1{20}+\frac1{2000A}\Bigr)\lVert v\rVert$. Hence $\lVert v\rVert\le\frac1{20}+\frac1{2000A}$. $\square$

:::

::: {#fig-adversary-upper-bound-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[faint] (0,0) circle (1.5);
\fill[tintC] (0,0) -- (1.5,0) arc (0:12:1.5) -- cycle; \fill[tintC] (0,0) -- (1.5,0) arc (0:-12:1.5) -- cycle;
\node[hl dot] at (1.5,0) {}; \node[lab, anchor=west] at (1.65,0) {$|t_x^+\rangle$: eigenphase $0$};
\node[dot] at (-0.7,1.3) {}; \node[dot] at (-1.2,-0.9) {}; \node[dot] at (0.2,-1.49) {};
\node[lab, anchor=west] at (2.6,-1.0) {$|t_x^-\rangle$: phases with $|\theta|>\Theta$};
\node[lab, note] at (0.9,0.6) {$\Theta$};
\end{tikzpicture}
\end{center}
```

The eigenphases of $U_x$ on the unit circle: $|t_x^+\rangle$ sits at phase $0$, while $|t_x^-\rangle$ lives at phases outside the shaded window $|\theta|\le\Theta$.

:::

::: {.proof}

*Proof of @thm-adversary-upper-bound.* Run phase estimation of $U_x$ with precision $\Theta/2$ on the starting state. By @lem-adversary-plus and @lem-adversary-minus, the estimate is near $0$ for the $|t_x^+\rangle$-part and of absolute value more than $\Theta/2$ for the $|t_x^-\rangle$-part. Multiply by $-1$ when $|\text{estimate}|>\Theta/2$ and undo the phase estimation. The final state is close to $|1\rangle|f(x)\rangle|0\rangle$, and measuring the second register gives $f(x)$ with small constant error probability. Phase estimation to precision $\Theta/2$ uses $O(1/\Theta)=O(A)$ applications of $U_x$, each with one query. $\square$

:::

The number of gates is $O(A)$ times the cost of the reflection $2\Lambda-I$, which can be large; for some problems it is small. Several new algorithms were found from dual solutions: $k$-collision and $k$-distinctness, learning and testing juntas, $st$-connectivity and formula evaluation. Belovs's learning graphs sometimes help to construct feasible dual solutions.
