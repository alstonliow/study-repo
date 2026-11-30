---
title: "Fourier Analysis on the Integers"
sources: [mit18225-6.3]
requires: [math/combinatorics/fourier-and-roth/fourier-analysis-on-finite-field-spaces, math/analysis/measure-theory/fourier-transform]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 6.3, in our own wording. The proofs are the same as in the finite field case and are left out, as in the lectures (stated as exercises there). -->

::: {#def-z-fourier-transform .definition name="Fourier transform on $\mathbb Z$"}

Let $e(t)=e^{2\pi it}$. For finitely supported $f:\mathbb Z\to\mathbb C$ define $\widehat f:\mathbb R/\mathbb Z\to\mathbb C$ by $\widehat f(\theta)=\sum_{x\in\mathbb Z}f(x)e(-x\theta)$. Convention: *sum* in $\mathbb Z$ (there is no sensible average), *average* (integrate) over $\mathbb R/\mathbb Z$. The convolution is $(f*g)(x)=\sum_yf(y)g(x-y)$.

:::

::: {#thm-z-fourier-identities .theorem name="Inversion, Parseval and convolution on $\mathbb Z$"}

For finitely supported $f,g$:

1. $f(x)=\int_0^1\widehat f(\theta)e(x\theta)\,d\theta$.

2. $\sum_xf(x)\overline{g(x)}=\int_0^1\widehat f(\theta)\overline{\widehat g(\theta)}\,d\theta$, in particular $\sum_x|f(x)|^2=\int_0^1|\widehat f(\theta)|^2d\theta$.

3. $\widehat{f*g}(\theta)=\widehat f(\theta)\widehat g(\theta)$.

:::

::: {#prp-z-fourier-3ap .proposition name="Fourier and $3$-APs in $\mathbb Z$"}

Let $\Lambda(f,g,h)=\sum_{x,y\in\mathbb Z}f(x)g(x+y)h(x+2y)$ and $\Lambda_3(f)=\Lambda(f,f,f)$. Then
$$
\Lambda(f,g,h)=\int_0^1\widehat f(\theta)\widehat g(-2\theta)\widehat h(\theta)\,d\theta .
$$
For a finite $A\subseteq\mathbb Z$, $\Lambda_3(1_A)$ counts the pairs $(x,y)$ with $x,x+y,x+2y\in A$: each nontrivial $3$-AP twice (forward and backward) and each trivial one once.

:::

::: {#rmk-z-fourier-linear-equations .remark name="Linear equations"}

More generally, for integers $c_1,\dots,c_k$ the number of solutions of $c_1a_1+\dots+c_ka_k=0$ in a finite $A$ is $\int_0^1\prod_j\widehat{1_A}(c_j\theta)\,d\theta$. If $A$ has $\beta|A|^2$ solutions to $a+2b=3c$ then it has at least $\beta^2|A|^3$ solutions with the equation applied twice, by Cauchy–Schwarz (an exercise in the lectures).

:::

::: {#fig-fourier-analysis-on-the-integers-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0)--(6,0) node[right,tick] {$\theta$};
\draw[->] (0,0)--(0,1.7);
\draw[emph,domain=0:6,samples=80] plot (\x,{0.9+0.7*cos(\x*60)*exp(-0.2*\x)});
\draw[faint] (6,-0.1)--(6,0.2);
\node[tick] at (0,-0.3) {$0$}; \node[tick] at (6,-0.3) {$1$};
\node[tick] at (3,1.7) {$|\widehat{1_A}(\theta)|$ is largest near $\theta=0$};
\end{tikzpicture}
\end{center}
```

On $\mathbb R/\mathbb Z=[0,1)$ the transform of $1_A$ is always large near $0$, which is why one studies $1_A-\alpha1_{[N]}$ instead.

:::
