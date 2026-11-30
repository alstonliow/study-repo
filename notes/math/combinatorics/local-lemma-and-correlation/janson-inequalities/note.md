---
title: "Janson Inequalities"
sources: [mit18226-8]
requires: [math/combinatorics/local-lemma-and-correlation/harris-fkg-inequality, math/combinatorics/probabilistic-method/second-moment-method]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 8, Sections 8.1 and 8.2, in our own wording; proofs written out in steps. -->

Janson's inequalities bound lower-tail probabilities, such as the probability that $G(n,p)$ contains no copy of a given subgraph, with exponential decay; the second moment method only gives polynomial decay.

::: {#def-janson-setup .definition name="Setup for Janson's inequalities"}

Let $R$ be a random subset of $[N]$ in which element $i$ is included independently with probability $p_i$ (not necessarily equal). Let $S_1,\dots,S_k\subseteq[N]$, let $A_i$ be the event $S_i\subseteq R$, and let $X=\sum_i\mathbf 1_{A_i}$. Put
$$
\mu=E[X]=\sum_i\Pr(A_i),\qquad i\sim j\iff i\ne j\text{ and }S_i\cap S_j\ne\emptyset,\qquad\Delta=\sum_{(i,j):\,i\sim j}\Pr(A_i\cap A_j),
$$
where the ordered pairs $(i,j)$ and $(j,i)$ are both counted.

:::

::: {#thm-janson-1 .theorem name="Janson inequality I"}

In the setting of @def-janson-setup, $\Pr(X=0)\le e^{-\mu+\Delta/2}$.

:::

::: {.proof}

1. Put $r_i=\Pr(A_i\mid\overline{A_1},\dots,\overline{A_{i-1}})$. Then $\Pr(X=0)=\prod_i(1-r_i)\le e^{-\sum_ir_i}$.

2. *Claim:* $r_i\ge\Pr(A_i)-\sum_{j<i,\,j\sim i}\Pr(A_i\cap A_j)$. Summing it gives $\sum_ir_i\ge\mu-\Delta/2$ (each unordered dependent pair $\{i,j\}$ appears once in the sum, i.e. half of $\Delta$), which proves the theorem.

3. *Proof of the claim.* Let $D_0=\bigcap_{j<i,\,j\not\sim i}\overline{A_j}$ and $D_1=\bigcap_{j<i,\,j\sim i}\overline{A_j}$. Then
$$
r_i=\frac{\Pr(A_i\cap D_0\cap D_1)}{\Pr(D_0\cap D_1)}\ge\frac{\Pr(A_i\cap D_0\cap D_1)}{\Pr(D_0)}=\Pr(A_i\cap D_1\mid D_0)=\Pr(A_i\mid D_0)-\Pr(A_i\cap\overline{D_1}\mid D_0).
$$

4. $A_i$ depends on the elements of $S_i$, and $D_0$ on elements outside $S_i$, so $\Pr(A_i\mid D_0)=\Pr(A_i)$.

5. The event $A_i\cap\overline{D_1}$ is increasing and $D_0$ is decreasing, so by @cor-harris-decreasing, $\Pr(A_i\cap\overline{D_1}\mid D_0)\le\Pr(A_i\cap\overline{D_1})\le\sum_{j<i,\,j\sim i}\Pr(A_i\cap A_j)$. $\blacksquare$

:::

::: {#rmk-janson-1 .remark name="Matching lower bound and history"}

When $\Pr(A_i)=o(1)$, Harris' inequality gives $\Pr(X=0)\ge\prod(1-\Pr(A_i))=e^{-(1+o(1))\mu}$. So if $\Delta=o(\mu)$, $\Pr(X=0)=e^{-(1+o(1))\mu}$. Janson's original proof used analytic interpolation; the argument above follows Boppana–Spencer with a modification of Warnke, and uses only that the $A_i$ are increasing events.

:::

::: {#thm-janson-triangle-free .theorem name="Triangle-free probability for sparse $G(n,p)$"}

If $p=o(n^{-1/2})$, then $\Pr(G(n,p)\text{ is triangle-free})=e^{-(1+o(1))\mu}=e^{-(1+o(1))n^3p^3/6}$. Consequently $\Pr(G(n,c/n)\text{ is triangle-free})\to e^{-c^3/6}$ for a constant $c>0$.

:::

::: {.proof}

1. Let $[N]$ be the set of edges of $K_n$ and $S_1,\dots,S_{\binom n3}$ the edge sets of the triangles. Then $\mu=\binom n3p^3\asymp n^3p^3$.

2. A pair of triangles sharing an edge spans $5$ edges, so $\Delta\asymp n^4p^5$, which is $o(\mu)$ when $p=o(n^{-1/2})$.

3. Janson I and Harris' lower bound (the remark above) give $e^{-(1+o(1))\mu}$. $\blacksquare$

:::

::: {#thm-janson-2 .theorem name="Janson inequality II"}

In the setting of @def-janson-setup, if $\Delta\ge\mu$ then $\Pr(X=0)\le e^{-\mu^2/(2\Delta)}$.

:::

::: {.proof}

1. For $T\subseteq[k]$ put $X_T=\sum_{i\in T}\mathbf 1_{A_i}$, $\mu_T=\sum_{i\in T}\Pr(A_i)$ and $\Delta_T=\sum_{(i,j)\in T^2,i\sim j}\Pr(A_i\cap A_j)$. Then $\Pr(X=0)\le\Pr(X_T=0)\le e^{-\mu_T+\Delta_T/2}$ by Janson I.

2. Choose $T$ randomly, including each index independently with probability $q\in[0,1]$. Then $E[-\mu_T+\Delta_T/2]=-q\mu+q^2\Delta/2$, so some $T$ does at least as well: $\Pr(X=0)\le e^{-q\mu+q^2\Delta/2}$ for every $q$.

3. Take $q=\mu/\Delta\in[0,1]$. $\blacksquare$

:::

::: {#thm-janson-triangle-free-dense .theorem name="Triangle-free probability, all densities"}

For $p=p_n\le0.99$,
$$
\Pr(G(n,p)\text{ is triangle-free})=\begin{cases}\exp\bigl(-\Theta(n^3p^3)\bigr)&p\lesssim n^{-1/2},\\\exp\bigl(-\Theta(n^2p)\bigr)&p\gtrsim n^{-1/2}.\end{cases}
$$

:::

::: {.proof}

1. *Lower bounds.* By @thm-triangle-free-lower, $\Pr\ge(1-p^3)^{\binom n3}=e^{-\Theta(n^3p^3)}$. Also $\Pr\ge\Pr(G(n,p)\text{ empty})=(1-p)^{\binom n2}=e^{-\Theta(n^2p)}$.

2. *Upper bound for $p\gg n^{-1/2}$.* Here $\mu\asymp n^3p^3\ll\Delta\asymp n^4p^5$, and Janson II gives $e^{-\mu^2/(2\Delta)}=e^{-\Theta(n^2p)}$.

3. *Upper bound for $p\lesssim n^{-1/2}$.* Janson I gives $e^{-\Theta(\mu)}$ (the boundary $p\asymp n^{-1/2}$ is checked with either inequality).

4. The matching lower bounds from step 1 are the larger of the two in the respective ranges. $\blacksquare$

:::

::: {#rmk-janson-2 .remark name="Sharper results"}

The number of triangle-free graphs on $n$ vertices is $2^{(1+o(1))n^2/4}$, and almost all of them are bipartite (Erdős–Kleitman–Rothschild 1976). For $n^{-1/2}\ll p\ll1$ one has $-\log\Pr(G(n,p)\text{ triangle-free})\sim n^2p/4$ (Łuczak 2000); the general $H$-free case uses hypergraph containers (Balogh–Morris–Samotij).

:::

::: {#thm-janson-3 .theorem name="Janson inequality III"}

In the setting of @def-janson-setup, for $0\le t\le\mu$,
$$
\Pr(X\le\mu-t)\le\exp\Bigl(-\frac{t^2}{2(\mu+\Delta)}\Bigr).
$$

:::

::: {.proof}

1. Let $\lambda\ge0$ and $q=1-e^{-\lambda}$. By Markov's inequality, $\Pr(X\le\mu-t)=\Pr(e^{-\lambda X}\ge e^{-\lambda(\mu-t)})\le e^{\lambda(\mu-t)}E[(1-q)^X]$.

2. Let $W_1,\dots,W_k$ be independent Bernoulli$(q)$ variables and $Y=\sum_i\mathbf 1_{A_i}W_i$. Given $X$, $\Pr(Y=0)=(1-q)^X$, so $\Pr(Y=0)=E[(1-q)^X]$.

3. $Y$ fits @def-janson-setup, adding to the ground set one new element per $i$, included with probability $q$, and enlarging $S_i$ by it. Then $\mu_Y=q\mu$ and $\Delta_Y=q^2\Delta$.

4. Janson I gives $E[(1-q)^X]=\Pr(Y=0)\le e^{-q\mu+q^2\Delta/2}$.

5. Using $\lambda-\lambda^2/2\le q\le\lambda$, the exponent is at most $\lambda(\mu-t)-(\lambda-\lambda^2/2)\mu+\lambda^2\Delta/2=-\lambda t+\lambda^2(\mu+\Delta)/2$. Choose $\lambda=t/(\mu+\Delta)$. $\blacksquare$

:::

::: {#exm-triangle-lower-tail .example name="Lower tail of the triangle count"}

Let $X$ count triangles in $G(n,p)$, so $\mu\asymp n^3p^3$, $\Delta\asymp n^4p^5$, and fix $\delta\in(0,1]$. With $t=\delta\mu$, @thm-janson-3 gives $\Pr(X\le(1-\delta)\mu)\le\exp\bigl(-\Theta(\delta^2n^6p^6/(n^3p^3+n^4p^5))\bigr)$, which is $\exp(-\Theta_\delta(n^2p))$ for $p\gtrsim n^{-1/2}$ and $\exp(-\Theta_\delta(n^3p^3))$ for $p\lesssim n^{-1/2}$. This is tight up to the constant in the exponent, since $\Pr(X\le(1-\delta)\mu)\ge\Pr(X=0)$.

:::

::: {#rmk-janson-3 .remark name="No upper-tail analogue"}

For upper tails the analogous bound $\exp(-\Theta(n^2p))$ is false: planting a clique of size $\Theta(np)$ forces $X\ge(1+\delta)\mu$ with probability $p^{\Theta_\delta(n^2p^2)}\gg\exp(-\Theta(n^2p))$. This is the truth for $p\gtrsim\log n/n$ (Kahn–DeMarco, Chatterjee). The exact rate is $-\log\Pr(X\ge(1+\delta)\mu)\sim\min\{\delta/3,\delta^{2/3}/2\}n^2p^2\log(1/p)$ for $n^{-1/2}\ll p\ll1$ (Harel–Mousset–Samotij, with the constants from Lubetzky–Zhao).

:::

::: {#fig-janson-inequalities-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {}; \node[small vertex] (b) at (1.6,0) {};
\node[small vertex] (c) at (0.8,1.3) {}; \node[small vertex] (d) at (2.4,1.3) {};
\draw[hl] (a)--(b)--(c)--(a);
\draw[faint] (b)--(d)--(c);
\node[lab] at (1.2,-0.6) {$S_i\cap S_j\ne\emptyset$};
\end{tikzpicture}
\end{center}
```

Two triangles sharing an edge: $i\sim j$ in @def-janson-setup. These pairs, of which there are $\asymp n^4$, make up $\Delta\asymp n^4p^5$.

:::
