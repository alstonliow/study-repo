---
title: "Fourier Analysis on Finite Field Vector Spaces"
sources: [mit18225-6.1]
requires: [math/combinatorics/pseudorandom-graphs/abelian-cayley-graphs, math/combinatorics/fourier-and-roth/progressions-and-szemeredi]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 6.1, in our own wording; proofs written out in steps. Only F_p^n is treated; the same holds on every finite abelian group. -->

::: {#def-ff-fourier-transform .definition name="Fourier transform on $\mathbb F_p^n$"}

Fix a prime $p$, $\omega=e^{2\pi i/p}$. For $f:\mathbb F_p^n\to\mathbb C$ its *Fourier transform* is $\widehat f:\mathbb F_p^n\to\mathbb C$,
$$
\widehat f(r)=\mathbb E_{x\in\mathbb F_p^n}f(x)\,\omega^{-r\cdot x}=\langle\gamma_r,f\rangle,\qquad\gamma_r(x)=\omega^{r\cdot x}.
$$
The convention is to *average* in physical space ($\langle f,g\rangle=\mathbb E_xf(x)\overline{g(x)}$, $\|f\|_2^2=\mathbb E|f|^2$) and *sum* in frequency space ($\langle\alpha,\beta\rangle_{\ell^2}=\sum\alpha(r)\overline{\beta(r)}$). Note $\widehat f(0)=\mathbb Ef$.

:::

::: {#thm-ff-inversion-parseval .theorem name="Fourier inversion and Parseval"}

1. (Inversion) $f(x)=\sum_r\widehat f(r)\omega^{r\cdot x}$.

2. (Parseval/Plancherel) $\langle f,g\rangle=\sum_r\widehat f(r)\overline{\widehat g(r)}$; in particular $\mathbb E|f|^2=\sum_r|\widehat f(r)|^2$.

:::

::: {.proof}

1. $\langle\gamma_r,\gamma_s\rangle=\mathbb E_x\omega^{(r-s)\cdot x}$ is $1$ if $r=s$ and $0$ otherwise, so the $p^n$ characters $\gamma_r$ form an orthonormal basis of the $p^n$-dimensional space of functions $\mathbb F_p^n\to\mathbb C$.

2. The coordinate of $f$ along $\gamma_r$ is $\langle f,\gamma_r\rangle=\widehat f(r)$, so $f=\sum_r\widehat f(r)\gamma_r$. Parseval is the statement that inner products can be computed in an orthonormal basis. $\blacksquare$

:::

::: {#def-ff-convolution .definition name="Convolution"}

$(f*g)(x)=\mathbb E_{y}f(y)g(x-y)$, the average of $f(y)g(z)$ over $y+z=x$. If $f,g$ are supported on $A,B$ then $f*g$ is supported on $A+B$. For a subspace $W$ let $\mu_W=\frac{p^n}{|W|}1_W$; then $f*\mu_W(x)$ is the average of $f$ on the coset $x+W$, and $\widehat{\mu_W}(r)=1$ if $r\in W^\perp$, $0$ otherwise.

:::

::: {#thm-ff-convolution-identity .theorem name="Convolution identity"}

$\widehat{f*g}(r)=\widehat f(r)\widehat g(r)$.

:::

::: {.proof}

$\widehat{f*g}(r)=\mathbb E_x\mathbb E_{y+z=x}f(y)g(z)\omega^{-r\cdot(y+z)}=\mathbb E_yf(y)\omega^{-r\cdot y}\,\mathbb E_zg(z)\omega^{-r\cdot z}$. $\blacksquare$

:::

::: {#def-ff-3ap-density .definition name="$3$-AP density"}

For $f,g,h:\mathbb F_p^n\to\mathbb C$ put $\Lambda(f,g,h)=\mathbb E_{x,y}f(x)g(x+y)h(x+2y)$ and $\Lambda_3(f)=\Lambda(f,f,f)$. For $A\subseteq\mathbb F_p^n$, $\Lambda_3(1_A)=p^{-2n}|\{(x,y):x,x+y,x+2y\in A\}|$, the $3$-AP density including trivial progressions $y=0$.

:::

::: {#prp-ff-fourier-3ap .proposition name="Fourier and $3$-APs"}

For odd $p$, $\Lambda(f,g,h)=\sum_r\widehat f(r)\widehat g(-2r)\widehat h(r)$.

:::

::: {.proof}

1. Put $g_1(y)=g(-y/2)$, so $\widehat{g_1}(r)=\widehat g(-2r)$. Put $a=x$, $b=x+y$, $c=x+2y$, so $a-2b+c=0$, and $b'=-2b$. Then $\Lambda(f,g,h)=\mathbb E_{a+b'+c=0}f(a)g_1(b')h(c)=(f*g_1*h)(0)$.

2. By inversion $(f*g_1*h)(0)=\sum_r\widehat{f*g_1*h}(r)$, and by the convolution identity this is $\sum_r\widehat f(r)\widehat{g_1}(r)\widehat h(r)$. $\blacksquare$

:::

::: {#rmk-ff-closed-walks .remark name="Link with Cayley graphs"}

In $\mathbb F_3^n$, $-2=1$, so $\Lambda_3(1_A)=\sum_r\widehat{1_A}(r)^3$, with $3^{2n}\Lambda_3(1_A)=\#\{x+y+z=0\}$. When $A=-A$ the eigenvalues of $\mathrm{Cay}(\mathbb F_3^n,A)$ are $3^n\widehat{1_A}(r)$ (@thm-cayley-eigenvalues generalised), and the identity says the number of closed walks of length $3$ is the third moment of the spectrum, a general fact about graphs.

:::

::: {#fig-fourier-analysis-on-finite-field-spaces-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (f) at (0,0) {$f,\;g$}; \node[box] (F) at (5,0) {$\widehat f,\;\widehat g$};
\draw[->,emph] (f.north east) to[bend left=20] node[above,tick] {$\widehat{\ }$ (average over $x$)} (F.north west);
\draw[->,emph] (F.south west) to[bend left=20] node[below,tick] {inversion (sum over $r$)} (f.south east);
\node[box] (c) at (0,-1.8) {$f*g$}; \node[box] (p) at (5,-1.8) {$\widehat f\cdot\widehat g$};
\draw[<->] (c)--(p) node[midway,above,tick] {$\widehat{\ }$};
\end{tikzpicture}
\end{center}
```

The Fourier transform turns convolution in physical space into pointwise multiplication in frequency space.

:::
