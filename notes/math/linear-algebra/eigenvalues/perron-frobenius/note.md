---
title: "The Perron–Frobenius Theorem for Positive Matrices"
sources: [mit18s096fin-2]
requires: [math/linear-algebra/eigenvalues/markov-matrices, math/linear-algebra/eigenvalues/similar-matrices-and-jordan-form]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 2 (Linear Algebra, section 4), in our own wording. The lecture sketches a proof for symmetric matrices only; the proof here, for all positive matrices, is our own, written out in steps. It generalises the positivity step of markov-matrices. Placed after the Jordan form note, whose growth bound for powers is used. -->

A matrix all of whose entries are positive has a dominant eigenvalue with a positive eigenvector. This one fact explains the steady state of a Markov chain, the long-run growth rate of a population model and, in finance, the recovery of state prices (@sec-math-finance-derivatives-pricing-ross-recovery). Write $A>0$ ($A\ge0$) when every entry is positive (non-negative), the same for vectors, and $|\mathbf z|$ for the vector of moduli $|z_i|$.

::: {#thm-perron-frobenius .theorem name="Perron–Frobenius (Perron's theorem)"}

Let $A$ be an $n\times n$ real matrix with $A>0$ and let $\rho$ be its spectral radius, the largest modulus of an eigenvalue. Then

1. $\rho>0$ is an eigenvalue of $A$, with an eigenvector $\mathbf x>0$;
2. every other eigenvalue $\lambda$ satisfies $|\lambda|<\rho$;
3. $\rho$ is a simple eigenvalue: its algebraic multiplicity is $1$.

:::

::: {.proof}

1. Let $\lambda$ be an eigenvalue with $|\lambda|=\rho$ and $A\mathbf z=\lambda\mathbf z$, $\mathbf z\ne\mathbf0$ (possibly complex). By the triangle inequality, $A|\mathbf z|\ge|A\mathbf z|=\rho|\mathbf z|$ entrywise.

2. Suppose $\mathbf y=A|\mathbf z|-\rho|\mathbf z|$ is not zero. Then $\mathbf y\ge0$, so $A\mathbf y>0$ and also $\mathbf w=A|\mathbf z|>0$. Now $A\mathbf w-\rho\mathbf w=A\mathbf y>0$, so $A\mathbf w\ge(\rho+\varepsilon)\mathbf w$ for some $\varepsilon>0$, and by induction (using $A\ge0$) $A^k\mathbf w\ge(\rho+\varepsilon)^k\mathbf w$.

3. The Jordan form $A=PJP^{-1}$ gives $\|A^k\|\le Ck^n\rho^k$ for a constant $C$, since each power of a Jordan block with eigenvalue of modulus at most $\rho$ has entries $\binom kj\lambda^{k-j}$. This contradicts step 2 for large $k$. Hence $\mathbf y=0$: $A|\mathbf z|=\rho|\mathbf z|$.

4. Then $\rho|\mathbf z|=A|\mathbf z|>0$, so $\rho>0$ and $\mathbf x=|\mathbf z|>0$ is an eigenvector for $\rho$. This proves item 1.

5. For item 2, steps 1–3 give $|A\mathbf z|=A|\mathbf z|$, i.e. $\big|\sum_ja_{ij}z_j\big|=\sum_ja_{ij}|z_j|$ for each $i$. With all $a_{ij}>0$, equality in the triangle inequality forces all $z_j$ to have a common argument: $\mathbf z=e^{i\theta}|\mathbf z|$. Then $\lambda\mathbf z=A\mathbf z=e^{i\theta}A|\mathbf z|=\rho\mathbf z$, so $\lambda=\rho$. Every eigenvalue of modulus $\rho$ is $\rho$ itself.

6. Geometric multiplicity: let $\mathbf v$ be a real eigenvector for $\rho$ (real and imaginary parts of a complex one are real ones). If $\mathbf v$ is not a multiple of $\mathbf x$, replacing $\mathbf v$ by $-\mathbf v$ if needed, some $v_i>0$; let $c=\min\{x_i/v_i:v_i>0\}$. Then $\mathbf u=\mathbf x-c\mathbf v\ge0$ has a zero entry and is not $\mathbf 0$. But $\mathbf u$ is an eigenvector for $\rho$ and $\rho\mathbf u=A\mathbf u>0$, a contradiction. So the eigenspace is spanned by $\mathbf x$.

7. Algebraic multiplicity: $A^{\mathsf T}>0$ has the same eigenvalues, so by item 1 there is $\mathbf y>0$ with $\mathbf y^{\mathsf T}A=\rho\mathbf y^{\mathsf T}$. If the Jordan block of $\rho$ had size at least $2$, there would be $\mathbf u$ with $(A-\rho I)\mathbf u=\mathbf x$. Multiplying on the left by $\mathbf y^{\mathsf T}$ gives $0=\mathbf y^{\mathsf T}\mathbf x>0$, impossible. With step 6, the block has size $1$.

:::

<!-- Flow revision 2026-12-22: introduction, order of blocks, visible reasons; motivation from the source lecture. -->

The vector $\mathbf x$ normalised to sum $1$ is the *Perron vector*. For a Markov matrix with positive entries $\rho=1$, and the theorem gives @thm-markov-eigenvalue-one.

The theorem extends (not proved here) to $A\ge0$ that are *irreducible* (some power of $A+I$ is positive), except that item 2 then allows other eigenvalues of modulus $\rho$ when $A$ is periodic.

Since every other eigenvalue is smaller than $\rho$ in modulus, $\rho$ alone decides what high powers of $A$ look like.

::: {#cor-perron-power-iteration .corollary name="Powers of a positive matrix"}

Let $\mathbf x>0$ be an eigenvector of $A$ for $\rho$ and $\mathbf y>0$ one of $A^{\mathsf T}$, scaled so that $\mathbf y^{\mathsf T}\mathbf x=1$. Then
$$\lim_{k\to\infty}\frac{A^k}{\rho^k}=\mathbf x\mathbf y^{\mathsf T}.$$
So for any $\mathbf v\ge0$, $\mathbf v\ne\mathbf0$, the direction of $A^k\mathbf v$ converges to that of $\mathbf x$.

:::

::: {.proof}

1. In a Jordan basis, $A=\rho\,\mathbf x\mathbf y^{\mathsf T}+B$ where $B$ acts on the complementary invariant subspace, $B\mathbf x=\mathbf0$ and $\mathbf y^{\mathsf T}B=\mathbf0^{\mathsf T}$ (item 3 and the left eigenvector), and the spectral radius of $B$ is less than $\rho$ (item 2).

2. Then $A^k=\rho^k\mathbf x\mathbf y^{\mathsf T}+B^k$ because the cross terms vanish, and $\|B^k\|/\rho^k\to0$ by the Jordan bound in step 3 of the proof of @thm-perron-frobenius, applied to $B$.

3. For $\mathbf v\ge0$, $\mathbf v\ne0$, the limit $\mathbf x(\mathbf y^{\mathsf T}\mathbf v)$ is a positive multiple of $\mathbf x$, because $\mathbf y>0$.

:::

::: {#exm-perron-two-by-two .example name="A positive 2 by 2 matrix"}

For $A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$ the characteristic polynomial is $\lambda^2-5\lambda+5$, so $\rho=\frac{5+\sqrt5}2\approx3.618$ and the other eigenvalue is $\frac{5-\sqrt5}2\approx1.382$. From $(2-\rho)x_1+x_2=0$ the Perron vector is $\mathbf x=(1,\rho-2)=(1,\tfrac{1+\sqrt5}2)\approx(1,1.618)$, positive as the theorem says.

:::

::: {#fig-perron-frobenius-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.1cm,y=1.1cm]
\fill[faint] (0,0) -- (3.4,0) -- (3.4,3.4) -- (0,3.4) -- cycle;
\fill[regionA] (0,0) -- (3.4,1.7) -- (3.4,3.4) -- (1.133,3.4) -- cycle;
\draw[->, muted] (0,0) -- (3.6,0) node[lab, right] {$x_1$};
\draw[->, muted] (0,0) -- (0,3.6) node[lab, above] {$x_2$};
\draw[->] (0,0) -- (2,1) node[lab, right] {$A\mathbf e_1$};
\draw[->] (0,0) -- (1,3) node[lab, above] {$A\mathbf e_2$};
\draw[emph, primary] (0,0) -- (2.1,3.4) node[lab, primary, above] {$\mathbf x$};
\end{tikzpicture}
\end{center}
```

The matrix $A$ of @exm-perron-two-by-two maps the non-negative quadrant (light) into the narrower cone spanned by $A\mathbf e_1=(2,1)$ and $A\mathbf e_2=(1,3)$ (shaded). Repeating shrinks the cone to the single ray of the Perron vector $\mathbf x$.

:::
