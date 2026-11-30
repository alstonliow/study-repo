---
title: "Roth's Theorem in the Integers"
sources: [mit18225-6.4]
requires: [math/combinatorics/fourier-and-roth/fourier-analysis-on-the-integers, math/combinatorics/fourier-and-roth/roth-in-the-finite-field-model]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 6.4, in our own wording; proofs written out in steps. Exercise 6.4.8 (the quadratic residue example for 4-APs) is not included. -->

::: {#thm-roth-integers .theorem name="Roth's theorem"}

Every $3$-AP-free subset of $[N]$ has size $O(N/\log\log N)$.

:::

::: {#prp-z-3ap-counting .proposition name="$3$-AP counting lemma on $\mathbb Z$"}

For finitely supported $f,g:\mathbb Z\to\mathbb C$,
$$
|\Lambda_3(f)-\Lambda_3(g)|\le3\|\widehat{f-g}\|_\infty\max\{\|f\|_{\ell^2}^2,\|g\|_{\ell^2}^2\}.
$$

:::

::: {.proof}

1. $\Lambda_3(f)-\Lambda_3(g)=\Lambda(f-g,f,f)+\Lambda(g,f-g,f)+\Lambda(g,g,f-g)$ by trilinearity.

2. By @prp-z-fourier-3ap, the triangle inequality, Cauchy–Schwarz and Parseval, $|\Lambda(f-g,f,f)|\le\|\widehat{f-g}\|_\infty\int|\widehat f(-2\theta)||\widehat f(\theta)|\,d\theta\le\|\widehat{f-g}\|_\infty\|f\|_{\ell^2}^2$. The other two terms are bounded in the same way. $\blacksquare$

:::

::: {#lem-z-large-coefficient .lemma name="A $3$-AP-free set has a large Fourier coefficient"}

Let $A\subseteq[N]$ be $3$-AP-free with $|A|=\alpha N$ and $N\ge5\alpha^{-2}$. Then there is $\theta$ with $\bigl|\sum_{x=1}^N(1_A-\alpha)(x)e(\theta x)\bigr|\ge\frac{\alpha^2}{10}N$.

:::

::: {.proof}

1. Study the demeaned function $1_A-\alpha1_{[N]}$ (its transform vanishes at $0$, the analogue of $r\ne0$).

2. $\Lambda_3(1_A)=|A|=\alpha N$, and $\Lambda_3(1_{[N]})=\lfloor N/2\rfloor^2+\lceil N/2\rceil^2\ge N^2/2$ (choose the first and third term of equal parity).

3. Apply @prp-z-3ap-counting to $f=1_A$, $g=\alpha1_{[N]}$, with $\|1_A\|_{\ell^2}^2=\alpha N$ and $\|g\|_{\ell^2}^2=\alpha^2N$: $\frac{\alpha^3N^2}2-\alpha N\le\alpha^3\Lambda_3(1_{[N]})-\Lambda_3(1_A)\le3\alpha N\|\widehat{1_A-\alpha1_{[N]}}\|_\infty$.

4. Hence $\|\cdot\|_\infty\ge\frac{\alpha^2N}6-\frac13\ge\frac{\alpha^2N}{10}$ when $N\ge5\alpha^{-2}$. $\blacksquare$

:::

::: {#lem-dirichlet .lemma name="Dirichlet's lemma"}

For $\theta\in\mathbb R$ and $0<\delta<1$ there is an integer $1\le d\le1/\delta$ with $\|d\theta\|_{\mathbb R/\mathbb Z}\le\delta$.

:::

::: {.proof}

Among the $m+1$ numbers $0,\theta,\dots,m\theta$ with $m=\lfloor1/\delta\rfloor$, two have fractional parts within $\delta$ (pigeonhole). If they are $i\theta,j\theta$ take $d=|i-j|$. $\blacksquare$

:::

::: {#lem-progression-partition .lemma name="Partition into progressions on which $e(x\theta)$ is almost constant"}

Let $0<\eta<1$, $\theta\in\mathbb R$, $N\ge(4\pi/\eta)^6$. Then $[N]$ can be partitioned into arithmetic progressions $P_i$ with $N^{1/3}\le|P_i|\le2N^{1/3}$ and $|e(x\theta)-e(y\theta)|<\eta$ for all $x,y\in P_i$.

:::

::: {.proof}

1. By @lem-dirichlet there is $d<\sqrt N$ with $\|d\theta\|\le1/\sqrt N$. Greedily partition $[N]$ into progressions of common difference $d$ and lengths in $[N^{1/3},2N^{1/3}]$.

2. For $x,y$ in one progression, $|e(x\theta)-e(y\theta)|\le|P_i|\,|e(d\theta)-1|\le2N^{1/3}\cdot2\pi\|d\theta\|\le4\pi N^{-1/6}\le\eta$, using that a chord is shorter than its arc. $\blacksquare$

:::

::: {#lem-z-density-increment .lemma name="Density increment on a subprogression"}

If $A\subseteq[N]$ is $3$-AP-free, $|A|=\alpha N$ and $N\ge(16/\alpha)^{12}$, then there is an arithmetic progression $P\subseteq[N]$ with $|P|\ge N^{1/3}$ and $|A\cap P|\ge(\alpha+\alpha^2/40)|P|$.

:::

::: {.proof}

1. Take $\theta$ from @lem-z-large-coefficient and apply @lem-progression-partition with $\eta=\alpha^2/20$ (the hypothesis holds since $(16/\alpha)^{12}\ge(80\pi/\alpha^2)^6$).

2. Fix $x_i\in P_i$. For $x\in P_i$, $|e(x\theta)-e(x_i\theta)|<\frac{\alpha^2}{20}$, and $|1_A-\alpha|\le1$, so $\bigl|\sum_{x\in P_i}(1_A-\alpha)(x)e(x\theta)\bigr|\le\bigl|\sum_{x\in P_i}(1_A-\alpha)(x)\bigr|+\frac{\alpha^2}{20}|P_i|$. Summing over $i$ and using step 1, $\frac{\alpha^2}{10}N\le\sum_i\bigl|\sum_{x\in P_i}(1_A-\alpha)(x)\bigr|+\frac{\alpha^2}{20}N$, i.e. $\frac{\alpha^2}{20}\sum_i|P_i|\le\sum_i\bigl||A\cap P_i|-\alpha|P_i|\bigr|$.

3. Since $\sum_i(|A\cap P_i|-\alpha|P_i|)=0$, we can add it: $\frac{\alpha^2}{20}\sum|P_i|\le\sum_i\bigl(\bigl||A\cap P_i|-\alpha|P_i|\bigr|+(|A\cap P_i|-\alpha|P_i|)\bigr)$. So some $i$ satisfies $\frac{\alpha^2}{20}|P_i|\le2(|A\cap P_i|-\alpha|P_i|)$, i.e. $|A\cap P_i|\ge(\alpha+\frac{\alpha^2}{40})|P_i|$. $\blacksquare$

:::

::: {.proof name="Proof of @thm-roth-integers (iteration)"}

1. Identify the progression $P$ with $[N']$, $N'=|P|\ge N^{1/3}$: $A\cap P$ becomes a $3$-AP-free set (translation and dilation invariance of $3$-APs). Iterate, $N_{i+1}\ge N_i^{1/3}$, $\alpha_{i+1}\ge\alpha_i+\alpha_i^2/40$, as long as $N_i\ge(16/\alpha_i)^{12}$.

2. Doubling the density from $2^{k}\alpha$ takes at most $\lceil40\cdot2^{-k}/\alpha\rceil$ steps and there are at most $\log_2(1/\alpha)$ doublings, so the total number of iterations is $m=O(1/\alpha)$.

3. At the stop, $N^{1/3^m}\le N_m<(16/\alpha_m)^{12}\le(16/\alpha)^{12}$, so $N\le(16/\alpha)^{12\cdot3^m}$. With $m=O(1/\alpha)$ this gives $\log\log N\le O(1/\alpha)+\log\log(16/\alpha)=O(1/\alpha)$, i.e. $\alpha=O(1/\log\log N)$. $\blacksquare$

:::

::: {#rmk-bohr-sets .remark name="Why $\log\log N$ and Bohr sets"}

In $\mathbb F_3^n$ every step keeps a $\frac13$ fraction of the space, giving $N/\log N$. In $\mathbb Z$ each step replaces the interval by a progression of length only $N^{1/3}$, which costs an extra logarithm. Bourgain (1999) used *Bohr sets* $\{x\in[N]:\|x\theta_j\|\le\varepsilon,\ j=1..k\}$, the analogue of subspaces $\{r_j\cdot x=0\}$, to get $N/(\log N)^{1/2+o(1)}$; Bohr sets also underlie the current record $N/(\log N)^{1+c}$ of Bloom–Sisask, and reappear in Freiman's theorem.

:::

::: {#fig-roth-in-the-integers-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,11}{\node[dot] at (\i*0.5,0) {};}
\foreach \i in {0,3,6,9}{\node[hl dot] at (\i*0.5,0) {};}
\draw[->,emph] (0,0.35) to[bend left=30] node[above,tick] {$d$} (1.5,0.35);
\foreach \i in {1,4,7,10}{\node[small vertex,inner sep=0pt] at (\i*0.5,-0.7) {};}
\node[tick] at (2.8,-1.2) {$e(x\theta)$ is almost constant along each progression of difference $d$};
\end{tikzpicture}
\end{center}
```

Partitioning $[N]$ into progressions with common difference $d$ chosen by Dirichlet's lemma, so that $x\mapsto e(x\theta)$ barely changes along a progression.

:::
