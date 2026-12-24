---
title: "Soft Margins and the SMO Algorithm"
sources: [cs229-6]
requires: [ai/kernel-methods/support-vector-machines]
status: draft
---

<!-- Added 2026-11-21 from Stanford CS229 lecture notes (version of 23 August 2026), Chapter 6.7-6.8 (regularization and the non-separable case, the KKT conditions of the soft-margin dual, coordinate ascent, SMO), in our own wording. The derivation of the SMO step through the errors E_i, the hinge-loss form and the worked SMO step are our own; proofs written out in steps. The support vector classifier of @def-support-vector-classifier (EE364A) is the same primal problem in another notation. -->

<!-- Added 2026-12-24: the choice of the pair by the maximal violating pair, its stop rule, the case eta = 0 and the formula for b (standard SMO practice, in our own words); the run in example.md is our own. -->

Real data are rarely separable, and one outlier can swing the optimal margin classifier a long way. The soft-margin SVM lets points violate the margin at a price.

::: {#def-soft-margin-svm .definition name="Soft-margin SVM" related="def-support-vector-classifier"}

For training examples $(\mathbf{x}^{(i)},y^{(i)})$ with $y^{(i)}\in\{-1,+1\}$ and a constant $C>0$, the *soft-margin SVM* solves

$$
\begin{aligned}
&\min_{\mathbf{w},b,\boldsymbol\xi}\quad\tfrac12\lVert\mathbf{w}\rVert^2+C\sum_{i=1}^N\xi_i\\
&\text{subject to, for }i=1,\dots,N:\\
&\quad y^{(i)}(\mathbf{w}^{\mathsf T}\mathbf{x}^{(i)}+b)\ge1-\xi_i,\\
&\quad\xi_i\ge0.
\end{aligned}
$$

The *slack* $\xi_i$ is how far point $i$ falls short of functional margin $1$. A large $C$ makes violations expensive; as $C\to\infty$ the problem tends to the optimal margin classifier (@def-optimal-margin-classifier).

:::

::: {#prp-soft-margin-hinge .proposition name="Hinge loss form"}

The soft-margin SVM is equivalent to the unconstrained problem

$$
\begin{aligned}
&\min_{\mathbf{w},b}\ \tfrac12\lVert\mathbf{w}\rVert^2+C\sum_{i=1}^N\\
&\quad\max\bigl(0,\,1-y^{(i)}(\mathbf{w}^{\mathsf T}\mathbf{x}^{(i)}+b)\bigr),
\end{aligned}
$$

that is, the *hinge loss* $\max(0,1-m)$ of the margin $m$ plus a squared-norm penalty.

:::

::: {.proof}

1. For fixed $(\mathbf{w},b)$, the constraints on $\xi_i$ are $\xi_i\ge1-m_i$ and $\xi_i\ge0$ with $m_i=y^{(i)}(\mathbf{w}^{\mathsf T}\mathbf{x}^{(i)}+b)$.

2. The objective increases with each $\xi_i$, so the best choice is the smallest allowed, $\xi_i=\max(0,1-m_i)$.

3. Substituting it leaves the stated problem in $(\mathbf{w},b)$ alone.

:::

::: {#fig-soft-margin-svm-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=0.8cm]
\draw[->] (-2.3,0) -- (3.3,0) node[lab,anchor=west] {$m$};
\draw[->] (0,-0.2) -- (0,3.4) node[lab,anchor=south] {loss};
\draw[hl] (-2.2,3.2) -- (1,0) -- (3.1,0);
\node[lab,emph,anchor=north east] at (0.6,0.4) {hinge};
\draw (-2.20,3.326) -- (-2.10,3.196) -- (-2.00,3.069) -- (-1.90,2.942) -- (-1.80,2.818) -- (-1.70,2.695) -- (-1.60,2.574) -- (-1.50,2.455) -- (-1.40,2.338) -- (-1.30,2.223) -- (-1.20,2.111) -- (-1.10,2.002) -- (-1.00,1.895) -- (-0.90,1.791) -- (-0.80,1.690) -- (-0.70,1.592) -- (-0.60,1.497) -- (-0.50,1.405) -- (-0.40,1.317) -- (-0.30,1.233) -- (-0.20,1.151) -- (-0.10,1.074) -- (0.00,1.000) -- (0.10,0.930) -- (0.20,0.863) -- (0.30,0.800) -- (0.40,0.740) -- (0.50,0.684) -- (0.60,0.631) -- (0.70,0.582) -- (0.80,0.535) -- (0.90,0.492) -- (1.00,0.452) -- (1.10,0.415) -- (1.20,0.380) -- (1.30,0.348) -- (1.40,0.318) -- (1.50,0.291) -- (1.60,0.265) -- (1.70,0.242) -- (1.80,0.221) -- (1.90,0.201) -- (2.00,0.183) -- (2.10,0.167) -- (2.20,0.152) -- (2.30,0.138) -- (2.40,0.125) -- (2.50,0.114) -- (2.60,0.103) -- (2.70,0.094) -- (2.80,0.085) -- (2.90,0.077) -- (3.00,0.070) -- (3.10,0.064) ;
\node[lab,anchor=south east] at (3.1,0.2) {logistic};
\draw[faint] (-2.2,1) -- (0,1) -- (0,0) -- (3.1,0);
\node[lab,anchor=south] at (-1.6,1) {zero-one};
\draw[tick] (1,0) -- (1,-0.1) node[lab,anchor=north] {$1$};
\end{tikzpicture}
\end{center}
```

The hinge loss $\max(0,1-m)$ of @prp-soft-margin-hinge, the logistic loss $\log_2(1+e^{-m})$ and the zero-one loss as functions of the margin $m$. The hinge loss is exactly $0$ once $m\ge1$, which is why only points on or inside the margin become support vectors.

:::

::: {#thm-soft-margin-dual .theorem name="The soft-margin dual and its KKT conditions"}

The dual of the soft-margin SVM is

$$
\begin{gathered}
\max_{\boldsymbol\alpha}\ W(\boldsymbol\alpha)=\sum_i\alpha_i\\
-\frac12\sum_{i,j}y^{(i)}y^{(j)}\alpha_i\alpha_jK_{ij}\\
\text{subject to}\quad0\le\alpha_i\le C,\\
\sum_i\alpha_iy^{(i)}=0,
\end{gathered}
$$

with $K_{ij}=\langle\mathbf{x}^{(i)},\mathbf{x}^{(j)}\rangle$ (or any kernel). Strong duality holds, $\mathbf{w}^\star=\sum_i\alpha_i^\star y^{(i)}\mathbf{x}^{(i)}$, and with $f(\mathbf{x})=\mathbf{w}^{\star\mathsf T}\mathbf{x}+b^\star$ the optimal $\boldsymbol\alpha^\star$ satisfies

$$
\begin{gathered}
\alpha_i^\star=0\Rightarrow y^{(i)}f(\mathbf{x}^{(i)})\ge1, \\
\alpha_i^\star=C\Rightarrow y^{(i)}f(\mathbf{x}^{(i)})\le1, \\
0<\alpha_i^\star<C\Rightarrow y^{(i)}f(\mathbf{x}^{(i)})=1.
\end{gathered}
$$

:::

::: {.proof}

1. Take multipliers $\alpha_i\ge0$ for the margin constraints and $r_i\ge0$ for $\xi_i\ge0$:

   $$
   \begin{aligned}
   L={}&\tfrac12\lVert\mathbf{w}\rVert^2+C\sum_i\xi_i\\
   &-\sum_i\alpha_i\bigl(y^{(i)}(\mathbf{w}^{\mathsf T}\mathbf{x}^{(i)}+b)\\
   &\qquad\quad-1+\xi_i\bigr)\\
   &-\sum_ir_i\xi_i.
   \end{aligned}
   $$

2. $L$ is linear in each $\xi_i$ with coefficient $C-\alpha_i-r_i$ and linear in $b$ with coefficient $-\sum_i\alpha_iy^{(i)}$; the infimum is $-\infty$ unless both vanish. The condition $r_i=C-\alpha_i\ge0$ is $\alpha_i\le C$.

3. With those conditions the $\xi$ and $b$ terms disappear and the minimization in $\mathbf{w}$ is the one of @thm-svm-dual, giving $\mathbf{w}=\sum_i\alpha_iy^{(i)}\mathbf{x}^{(i)}$ and the dual objective $W(\boldsymbol\alpha)$.

4. The problem is a convex QP with affine constraints and a strictly feasible point (take $\mathbf{w}=\mathbf{0}$, $b=0$, $\xi_i=2$), so by @thm-slater strong duality holds and the KKT conditions (@thm-kkt) hold at the optimum.

5. Complementary slackness gives $\alpha_i^\star\bigl(y^{(i)}f(\mathbf{x}^{(i)})-1+\xi_i^\star\bigr)=0$ and $r_i^\star\xi_i^\star=0$ with $r_i^\star=C-\alpha_i^\star$.

6. If $\alpha_i^\star=0$ then $r_i^\star=C>0$, so $\xi_i^\star=0$ and feasibility gives $y^{(i)}f(\mathbf{x}^{(i)})\ge1$.

7. If $\alpha_i^\star=C$ the first condition gives $y^{(i)}f(\mathbf{x}^{(i)})=1-\xi_i^\star\le1$.

8. If $0<\alpha_i^\star<C$ then $r_i^\star>0$ forces $\xi_i^\star=0$, and $\alpha_i^\star>0$ forces $y^{(i)}f(\mathbf{x}^{(i)})=1-\xi_i^\star=1$.

:::

The only change from the separable dual is the upper bound $\alpha_i\le C$: no single point can pull on the boundary with weight more than $C$. Points with $0<\alpha_i^\star<C$ lie exactly on the margin and give $b^\star=y^{(i)}-\mathbf{w}^{\star\mathsf T}\mathbf{x}^{(i)}$.

::: {#def-coordinate-ascent .definition name="Coordinate ascent"}

*Coordinate ascent* maximizes $W(\alpha_1,\dots,\alpha_N)$ by repeatedly choosing one index $i$ and setting $\alpha_i$ to the value that maximizes $W$ with all other coordinates held fixed. Each step cannot decrease $W$.

:::

Coordinate ascent cannot be applied to the SVM dual directly: the constraint $\sum_i\alpha_iy^{(i)}=0$ determines any one $\alpha_i$ from the others. The fix is to change two coordinates at a time.

::: {#def-smo .definition name="Sequential minimal optimization (SMO)"}

Write $f(\mathbf{x})=\sum_k\alpha_ky^{(k)}K(\mathbf{x}^{(k)},\mathbf{x})+b$ for the current classifier and $F_k=\sum_l\alpha_ly^{(l)}K_{kl}-y^{(k)}$ for its error $f(\mathbf{x}^{(k)})-y^{(k)}$ on example $k$ without the term $b$. Let

- $I_{\rm up}$ be the indices with $\alpha_k<C,\ y^{(k)}=1$ or $\alpha_k>0,\ y^{(k)}=-1$,
- $I_{\rm low}$ those with $\alpha_k<C,\ y^{(k)}=-1$ or $\alpha_k>0,\ y^{(k)}=1$.

Start from $\boldsymbol\alpha=\mathbf{0}$, so $F_k=-y^{(k)}$, and repeat:

1. Take $i\in I_{\rm up}$ with the smallest $F_i$ and $j\in I_{\rm low}$ with the largest $F_j$, the *maximal violating pair*. Stop if $F_j-F_i\le\epsilon$.
2. Put $s=y^{(i)}y^{(j)}$ and $\eta=K_{ii}+K_{jj}-2K_{ij}\ge0$. The ends of the feasible segment are, if $s=-1$, $L=\max(0,\alpha_j-\alpha_i)$ and $H=\min(C,C+\alpha_j-\alpha_i)$; if $s=1$, $L=\max(0,\alpha_i+\alpha_j-C)$ and $H=\min(C,\alpha_i+\alpha_j)$.
3. Set $\alpha_j^{\text{new}}=\alpha_j+y^{(j)}(F_i-F_j)/\eta$, clipped to $[L,H]$. If $\eta=0$, $W$ is linear along the segment: take $H$ when $y^{(j)}(F_i-F_j)>0$, else $L$.
4. Set $\alpha_i^{\text{new}}=\alpha_i+s\,(\alpha_j-\alpha_j^{\text{new}})$ and update every $F_k$.

:::

**Why this pair.** Since $y^{(k)}f(\mathbf x^{(k)})-1=y^{(k)}(F_k+b)$, the three conditions of @thm-soft-margin-dual say that $F_k+b\ge0$ for $k\in I_{\rm up}$ and $F_k+b\le0$ for $k\in I_{\rm low}$. Some $b$ satisfies all of them exactly when $\max_{I_{\rm low}}F\le\min_{I_{\rm up}}F$. So the pair of step 1 violates the conditions most, and $F_j-F_i\le\epsilon$ is the KKT conditions up to $\epsilon$. At the end $-b$ is the mean of $F_k$ over the $k$ with $0<\alpha_k<C$; if there is none, take $b=-(F_i+F_j)/2$.

In floating point, set an $\alpha$ that is within $10^{-12}$ of $0$ or $C$ to that value. Otherwise it stays in a set it should have left, and the loop may never end. Count values of $F$ that differ by less than $10^{-12}$ as equal and take the smallest index among them; the runs below do the same.

```{=latex}
\begin{algorithm}
\caption{SMO for the soft-margin SVM dual}
\begin{algorithmic}
\INPUT Kernel matrix $K$, labels $y^{(1)},\dots,y^{(N)}\in\{\pm1\}$ (both present), $C>0$, tolerance $\epsilon$
\STATE $\alpha_k\gets0$, $F_k\gets-y^{(k)}$ for all $k$
\STATE $i\gets$ index of the smallest $F$ in $I_{\rm up}$
\STATE $j\gets$ index of the largest $F$ in $I_{\rm low}$
\WHILE{$F_j-F_i>\epsilon$}
    \STATE $s\gets y^{(i)}y^{(j)}$
    \STATE $\eta\gets K_{ii}+K_{jj}-2K_{ij}$
    \STATE compute $L,H$ from $s$, $\alpha_i$, $\alpha_j$ and $C$
    \IF{$\eta>10^{-12}$}
        \STATE $a\gets\min\bigl(H,\max\bigl(L,\ \alpha_j+y^{(j)}(F_i-F_j)/\eta\bigr)\bigr)$
    \ELSIF{$y^{(j)}(F_i-F_j)>0$}
        \STATE $a\gets H$
    \ELSE
        \STATE $a\gets L$
    \ENDIF
    \STATE $\delta_i\gets s\,(\alpha_j-a)$
    \STATE $\delta_j\gets a-\alpha_j$
    \STATE $\alpha_i\gets\alpha_i+\delta_i$
    \STATE $\alpha_j\gets a$
    \STATE set $\alpha_i$, $\alpha_j$ to $0$ or $C$ where they are within $10^{-12}$ of it
    \STATE $F_k\gets F_k+\delta_i\,y^{(i)}K_{ik}+\delta_j\,y^{(j)}K_{jk}$ for all $k$
    \STATE choose $i$ and $j$ again as above
\ENDWHILE
\STATE $b\gets-{}$mean of $F_k$ over $0<\alpha_k<C$, or $-(F_i+F_j)/2$ if there is no such $k$
\RETURN $\boldsymbol\alpha$, $b$
\end{algorithmic}
\end{algorithm}
```

::: {#thm-smo-step .theorem name="The SMO step is an exact pairwise maximization"}

With all coordinates except $\alpha_i,\alpha_j$ fixed, the SMO step of @def-smo returns the feasible pair that maximizes $W$. In particular SMO never decreases $W$.

:::

::: {.proof}

1. The equality constraint fixes $\alpha_iy^{(i)}+\alpha_jy^{(j)}$, so the feasible pairs lie on the line $\alpha_i=\text{const}-s\,\alpha_j$; intersecting it with the box $[0,C]^2$ gives exactly $\alpha_j\in[L,H]$ with the stated ends.

2. Along this line, $W$ is a quadratic function $w(\alpha_j)$. Its derivative is $\partial W/\partial\alpha_j-s\,\partial W/\partial\alpha_i$. Since $\partial W/\partial\alpha_k=1-y^{(k)}\sum_l\alpha_ly^{(l)}K_{kl}=1-y^{(k)}\bigl(f(\mathbf{x}^{(k)})-b\bigr)$ and $s\,y^{(i)}=y^{(j)}$, the derivative at the current point is

   $$
   \begin{aligned}
   &1-s+y^{(j)}\bigl(f(\mathbf{x}^{(i)})-f(\mathbf{x}^{(j)})\bigr) \\
   &\quad =y^{(j)}(F_i-F_j),
   \end{aligned}
   $$

   using $F_i-F_j=f(\mathbf{x}^{(i)})-f(\mathbf{x}^{(j)})+y^{(j)}-y^{(i)}$ and $y^{(j)}\bigl(y^{(j)}-y^{(i)}\bigr)=1-s$.

3. The Hessian of $W$ is $-Q$ with $Q_{kl}=y^{(k)}y^{(l)}K_{kl}$. The direction of the line is $(-s,1)$ in $(\alpha_i,\alpha_j)$, so $w''=-(Q_{ii}-2sQ_{ij}+Q_{jj})=-(K_{ii}+K_{jj}-2K_{ij})=-\eta$.

4. A quadratic with $w'=y^{(j)}(F_i-F_j)$ at the current point and $w''=-\eta<0$ is maximized at $\alpha_j+y^{(j)}(F_i-F_j)/\eta$. (For $\eta=0$ it is linear with that slope, and an end of the interval is a maximiser.)

5. A concave function of one variable restricted to an interval is maximized at the unconstrained maximizer clipped to the interval. Step 4 of @def-smo then restores the equality constraint.

:::

::: {#exm-smo-one-step .example name="One SMO step"}

Take the three points of @exm-svm-three-points, the linear kernel, $C=1$ and the start $\boldsymbol\alpha=\mathbf{0}$, $b=0$. Then $F_k=-y^{(k)}$, that is $(-1,-1,1)$. The set $I_{\rm up}$ is $\{1,2\}$ and $I_{\rm low}$ is $\{3\}$, so the pair is $(i,j)=(1,3)$, the tie between $1$ and $2$ going to the smaller index: $s=-1$, $\eta=K_{11}+K_{33}-2K_{13}=8$, $L=0$, $H=1$, and

$$
\begin{gathered}
\alpha_3^{\text{new}}=0+(-1)\frac{-1-1}{8}=\tfrac14, \\
\alpha_1^{\text{new}}=0+(-1)\bigl(0-\tfrac14\bigr)=\tfrac14.
\end{gathered}
$$

Now $\mathbf{w}=\tfrac14(2,2)=\bigl(\tfrac12,\tfrac12\bigr)$ and $W=\tfrac12-\tfrac12\cdot\tfrac12=\tfrac14$, up from $0$; the optimum is $\tfrac5{18}\approx0.278$, and the steps that follow are in @exm-soft-margin-svm-smo-run. Since every optimal $\alpha_i^\star$ there is below $C=1$, the soft-margin and hard-margin solutions coincide for this data.

:::

**Why SMO is fast.** Each step is solved in closed form and changes two coordinates, so updating the $F_k$ afterwards costs $O(N)$ (with a cached kernel matrix). No general solver for quadratic programs is needed, and the memory is $O(N)$ beyond the kernel values.
