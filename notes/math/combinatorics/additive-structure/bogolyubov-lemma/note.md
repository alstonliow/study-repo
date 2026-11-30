---
title: "Bogolyubov's Lemma"
sources: [mit18225-7.8]
requires: [math/combinatorics/fourier-and-roth/fourier-analysis-on-finite-field-spaces]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 7.8, in our own wording; proofs written out in steps. Exercises (three-fold sums, better bounds) are not included. -->

::: {#exm-niveau-set .example name="A large set whose sumset has no large subspace"}

Let $A\subseteq\mathbb F_2^n$ be the points of Hamming weight at most $(n-c\sqrt n)/2$. By the central limit theorem $|A|=(\alpha+o(1))2^n$ for a constant $\alpha(c)\in(0,1)$. Then $A+A$ consists of points of weight at most $n-c\sqrt n$, which contains no subspace of codimension below $c\sqrt n$ (@lem-large-support-vector). So $A+A$ need not contain a bounded-codimension subspace, but $2A-2A$ always does.

:::

::: {#thm-bogolyubov-fpn .theorem name="Bogolyubov's lemma in $\mathbb F_p^n$"}

If $A\subseteq\mathbb F_p^n$ has $|A|=\alpha p^n>0$ then $2A-2A$ contains a subspace of codimension less than $1/\alpha^2$.

:::

::: {.proof}

1. Let $f=1_A*1_A*1_{-A}*1_{-A}$, supported on $2A-2A$. Since $\widehat{1_{-A}}=\overline{\widehat{1_A}}$, $\widehat f(r)=|\widehat{1_A}(r)|^4$, and by inversion $f(x)=\sum_r|\widehat{1_A}(r)|^4\omega^{r\cdot x}$.

2. Let $R=\{r\ne0:|\widehat{1_A}(r)|>\alpha^{3/2}\}$. By Parseval $|R|\alpha^3<\sum|\widehat{1_A}|^2=\alpha$ so $|R|<1/\alpha^2$ (nothing to prove if $R=\emptyset$).

3. For $r\notin R\cup\{0\}$, $\sum|\widehat{1_A}(r)|^4\le\alpha^3\sum_r|\widehat{1_A}(r)|^2=\alpha^4$ (strictly less, as $\widehat{1_A}(0)^2=\alpha^2>0$ is not in this sum).

4. For $x\in R^\perp$, $r\cdot x=0$ for $r\in R$ and $\operatorname{Re}\omega^{r\cdot x}\ge-1$ otherwise, so $f(x)\ge\alpha^4+\sum_{r\in R}|\widehat{1_A}(r)|^4-\sum_{r\notin R\cup\{0\}}|\widehat{1_A}(r)|^4>\alpha^4-\alpha^4=0$.

5. So $R^\perp\subseteq\operatorname{supp}f\subseteq2A-2A$, and $R^\perp$ has codimension at most $|R|<1/\alpha^2$. $\blacksquare$

:::

::: {#def-bohr-set .definition name="Bohr set in $\mathbb Z/N\mathbb Z$"}

For $R\subseteq\mathbb Z/N\mathbb Z$ and $\varepsilon>0$, $\mathrm{Bohr}(R,\varepsilon)=\{x\in\mathbb Z/N\mathbb Z:\|rx/N\|_{\mathbb R/\mathbb Z}\le\varepsilon\ \forall r\in R\}$. Its *dimension* is $|R|$ and its *width* is $\varepsilon$. (Dimension corresponds to codimension of a subspace.)

:::

::: {#thm-bogolyubov-cyclic .theorem name="Bogolyubov's lemma in $\mathbb Z/N\mathbb Z$"}

If $A\subseteq\mathbb Z/N\mathbb Z$, $|A|=\alpha N$, then $2A-2A$ contains a Bohr set $\mathrm{Bohr}(R,\frac14)$ with $|R|<1/\alpha^2$.

:::

::: {.proof}

1. Use the Fourier transform on $\mathbb Z/N\mathbb Z$ with $\omega=e^{2\pi i/N}$; inversion, Parseval and the convolution identity hold as before. With $f=1_A*1_A*1_{-A}*1_{-A}$ again $f(x)=\sum_r|\widehat{1_A}(r)|^4\omega^{rx}$ is real.

2. Define $R$ and bound $|R|<1/\alpha^2$ and $\sum_{r\notin R\cup\{0\}}|\widehat{1_A}(r)|^4<\alpha^4$ exactly as before.

3. If $x\in\mathrm{Bohr}(R,\frac14)$ then $\|rx/N\|\le\frac14$ for $r\in R$, so $\cos(2\pi rx/N)\ge0$ and $\operatorname{Re}\omega^{rx}\ge0$. Then $f(x)\ge\alpha^4+0-\sum_{r\notin R\cup\{0\}}|\widehat{1_A}(r)|^4>0$.

4. So $\mathrm{Bohr}(R,\frac14)\subseteq\operatorname{supp}f\subseteq2A-2A$. $\blacksquare$

:::

::: {#rmk-goldbach .remark name="Why iterate, and Goldbach"}

Sumsets smooth a set as convolution smooths a function, and two convolutions are needed just to apply Parseval, which is why $2A-2A$ works but $A+A$ does not. Similarly Vinogradov proved $P+P+P$ contains all large odd integers (ternary Goldbach) while $P+P$ containing all large even integers is still open.

:::

::: {#fig-bogolyubov-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.1]
\foreach \k/\c in {0/1,1/2,2/3,3/4}{
 \draw[emph,domain=0:3,samples=30] plot (\x,{0.2+exp(-\c*(\x-1.5)*(\x-1.5)*1.0)*(1.1-0.1*\k)+0.0});
}
\node[tick] at (1.5,-0.4) {$f,\ f*f,\ f*f*f,\ f*f*f*f$ become smoother};
\end{tikzpicture}
\end{center}
```

Repeated convolution smooths a function; the support of $1_A*1_A*1_{-A}*1_{-A}$ contains a structured set.

:::
