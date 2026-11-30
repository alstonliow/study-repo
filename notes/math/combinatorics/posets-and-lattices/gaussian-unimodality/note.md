---
title: "Unimodality of the Gaussian Coefficients"
sources: [mit18212-19, mit18212-20]
requires: [math/combinatorics/q-analogues/q-binomials-and-young-diagrams, math/combinatorics/posets-and-lattices/ranked-posets-and-sperner]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 19-20, in our own wording; proofs written out in steps. The identity for the weights is an exercise in the lecture (Problem Set 2, Problem 11); the proof below is ours. -->

::: {#thm-gaussian-unimodal .theorem name="Unimodality of q-binomial coefficients (Cayley 1856, Sylvester 1878)"}

Write $\binom{k+l}{k}_q=\sum_{n=0}^{kl}a_nq^n$. Then $a_0\le a_1\le\dots\le a_{\lfloor kl/2\rfloor}\ge\dots\ge a_{kl}$.

:::

::: {#fig-gaussian-unimodality-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[bar] (0.00,0) rectangle (0.22,0.09);
\draw[bar] (0.30,0) rectangle (0.52,0.09);
\draw[bar] (0.60,0) rectangle (0.82,0.18);
\draw[bar] (0.90,0) rectangle (1.12,0.27);
\draw[bar] (1.20,0) rectangle (1.42,0.45);
\draw[bar] (1.50,0) rectangle (1.72,0.45);
\draw[bar] (1.80,0) rectangle (2.02,0.63);
\draw[bar] (2.10,0) rectangle (2.32,0.63);
\draw[bar] (2.40,0) rectangle (2.62,0.72);
\draw[bar] (2.70,0) rectangle (2.92,0.63);
\draw[bar] (3.00,0) rectangle (3.22,0.63);
\draw[bar] (3.30,0) rectangle (3.52,0.45);
\draw[bar] (3.60,0) rectangle (3.82,0.45);
\draw[bar] (3.90,0) rectangle (4.12,0.27);
\draw[bar] (4.20,0) rectangle (4.42,0.18);
\draw[bar] (4.50,0) rectangle (4.72,0.09);
\draw[bar] (4.80,0) rectangle (5.02,0.09);
\node[lab,tick] at (2.4,-0.35) {$n$ from $0$ to $16$ (coefficient of $q^n$)};
\end{tikzpicture}
\end{center}
```

The coefficients $a_n$ of $\binom84_q$ for $n=0,\dots,16$ (tallest bar: $a_8=8$). They increase up to the middle and decrease symmetrically.

:::

Here $a_n$ is the number of Young diagrams with $n$ boxes in a $k\times l$ box (@thm-q-binomial-diagrams), and the coefficients are symmetric (@cor-q-binomial-symmetry), so it suffices to prove $a_n\le a_{n+1}$ for $n<kl/2$. Let $V_n$ be the real vector space with basis the diagrams with $n$ boxes in the box; $\dim V_n=a_n$.

::: {#def-weighted-ops .definition name="Weighted up and down operators"}

Let $w$ assign a positive number $w(x)$ to every cell $x$ of the $k\times l$ box. For a diagram $\lambda$ let $\mathrm{Add}(\lambda)$ and $\mathrm{Rem}(\lambda)$ be the sets of cells that can be added to, respectively removed from, $\lambda$ inside the box. Define $U_n\colon V_n\to V_{n+1}$ and $D_n\colon V_{n+1}\to V_n$ by
$$
U_n\lambda=\sum_{x\in\mathrm{Add}(\lambda)}\sqrt{w(x)}\;(\lambda\cup\{x\}),\qquad
D_n\mu=\sum_{y\in\mathrm{Rem}(\mu)}\sqrt{w(y)}\;(\mu\setminus\{y\}).
$$
In the diagram bases $D_n=U_n^{\mathsf T}$.

:::

::: {#lem-commutator .lemma name="The commutator is diagonal"}

On $V_n$, $D_nU_n-U_{n-1}D_{n-1}=H_n$ is diagonal with entries
$$
(H_n)_{\lambda\lambda}=\sum_{x\in\mathrm{Add}(\lambda)}w(x)-\sum_{y\in\mathrm{Rem}(\lambda)}w(y).
$$

:::

::: {.proof}

1. For $\lambda\ne\mu$ in $V_n$ the coefficient of $\mu$ in $D_nU_n\lambda$ is $\sum\sqrt{w(x)w(y)}$ over the pairs ($x$ added, $y\ne x$ removed) with $\mu=\lambda\cup\{x\}\setminus\{y\}$; in $U_{n-1}D_{n-1}\lambda$ the same pairs occur in the other order (the cell $x$ must be addable to $\lambda$ and $y$ removable from $\lambda$, and both orders are allowed exactly when $\mu$ is a diagram). So they cancel.

2. For $\mu=\lambda$ the coefficient in $D_nU_n\lambda$ is $\sum_{x\in\mathrm{Add}}\sqrt{w(x)}^{\,2}$ (add and remove the same cell), and in $U_{n-1}D_{n-1}\lambda$ it is $\sum_{y\in\mathrm{Rem}}w(y)$. $\blacksquare$

:::

::: {#lem-weights .lemma name="Good weights"}

Put $w(i,j)=(l+i-j)(k+j-i)$ for the cell in row $i\le k$ and column $j\le l$. Then for every diagram $\lambda$ in the box,
$$
\sum_{x\in\mathrm{Add}(\lambda)}w(x)-\sum_{y\in\mathrm{Rem}(\lambda)}w(y)=kl-2|\lambda| ,
$$
and all weights are positive.

:::

::: {.proof}

1. With content $c=j-i$ we have $w=(l-c)(k+c)=kl+(l-k)c-c^2$, which is positive since $-k<c<l$ in the box. Extend the definition of $\mathrm{Add}$ to all of $\mathbb Z_{>0}^2$ (the whole quadrant). The only addable cells outside the box are $(k+1,1)$ and $(1,l+1)$, of content $-k$ and $l$, where the same formula gives $0$. So the identity may be proved in the whole quadrant.

2. For a diagram $\lambda$ put $S_p(\lambda)=\sum_{x\ \text{addable}}c(x)^p-\sum_{y\ \text{removable}}c(y)^p$. We claim $S_0=1$, $S_1=0$ and $S_2=2|\lambda|$.

3. These hold for $\lambda=\emptyset$ ($S_p=0^p$). Let $\lambda'=\lambda\cup\{x\}$ with $x=(i,j)$ of content $c$. The cell $x$ stops being addable and becomes removable: change $-2c^p$.

4. The cell below $x$ (content $c-1$) becomes addable iff $j=1$ or $(i+1,j-1)\in\lambda$. The cell to the left of $x$ (content $c-1$), if $j>1$, stops being removable iff $(i+1,j-1)\notin\lambda$. Exactly one of these two happens, so together they change $S_p$ by $(c-1)^p$. In the same way the cell to the right of $x$ and the cell above $x$ together change $S_p$ by $(c+1)^p$.

5. Hence $S_p(\lambda')-S_p(\lambda)=(c-1)^p+(c+1)^p-2c^p$, which is $0$ for $p=0,1$ and $2$ for $p=2$. By induction on $|\lambda|$ the claims follow.

6. Therefore $\sum_{\rm Add}w-\sum_{\rm Rem}w=kl\,S_0+(l-k)S_1-S_2=kl-2|\lambda|$. $\blacksquare$

:::

::: {.proof}

1. Let $n<kl/2$. By @lem-weights the diagonal entries of $H_n$ are $kl-2n>0$, so $H_n$ is positive definite.

2. $D_nU_n=U_{n-1}D_{n-1}+H_n=U_{n-1}U_{n-1}^{\mathsf T}+H_n$ is the sum of a positive semidefinite and a positive definite matrix (for $n=0$ the first term is absent), hence positive definite and invertible.

3. $D_nU_n=U_n^{\mathsf T}U_n$ is an $a_n\times a_n$ matrix of rank $a_n$, and $\operatorname{rank}(U_n^{\mathsf T}U_n)\le\operatorname{rank}U_n\le\min(a_n,a_{n+1})$. So $a_n\le a_{n+1}$. $\blacksquare$

:::

::: {#cor-lmn-sperner .corollary name="Consequence"}

$L(k,l)=J([k]\times[l])$ is rank-symmetric and unimodal. In particular the number of partitions of $n$ with at most $k$ parts, each at most $l$, is unimodal in $n$.

:::

::: {#exm-weights .example name="Weights for k = 3, l = 4"}

The weights are $12,12,10,6$ / $10,12,12,10$ / $6,10,12,12$ (rows). For $\lambda=(2,1)$ the addable cells are $(1,3),(2,2),(3,1)$ with weights $10,12,6$ (sum $28$) and the removable cells are $(1,2),(2,1)$ with weights $12,10$ (sum $22$). The difference is $6=kl-2|\lambda|=12-6$.

:::
