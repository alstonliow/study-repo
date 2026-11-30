---
title: "Roth's Theorem in the Finite Field Model"
sources: [mit18225-6.2]
requires: [math/combinatorics/fourier-and-roth/fourier-analysis-on-finite-field-spaces]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 6.2, in our own wording; proofs written out in steps. The exercises on Gowers uniformity norms, linearity testing and the 4-AP counterexample in F_5^n are not included. -->

::: {#def-cap-set .definition name="Cap set"}

A subset of $\mathbb F_3^n$ with no three distinct elements $x,x+y,x+2y$ is *$3$-AP-free* or a *cap set*. In $\mathbb F_3^n$ the following are equivalent for $x,y,z$ (allowing the trivial case): $(x,y,z)=(x,x+d,x+2d)$; $x-2y+z=0$; $x+y+z=0$; the three points lie on a line or coincide; in every coordinate the entries are all equal or all distinct. The card game SET is $\mathbb F_3^4$: a "set" is a $3$-AP, and the largest cap set in $\mathbb F_3^4$ has $20$ cards (Pellegrino).

:::

::: {#thm-roth-ff .theorem name="Roth's theorem in $\mathbb F_3^n$ (Meshulam)"}

Every $3$-AP-free subset of $\mathbb F_3^n$ has size $O(3^n/n)$. For every odd prime $p$ the same argument gives $O_p(p^n/n)$.

:::

::: {#lem-ff-3ap-counting .lemma name="$3$-AP counting lemma"}

For $f:\mathbb F_3^n\to[0,1]$, $|\Lambda_3(f)-(\mathbb Ef)^3|\le\max_{r\ne0}|\widehat f(r)|\,\|f\|_2^2$.

:::

::: {.proof}

By @prp-ff-fourier-3ap, $\Lambda_3(f)=\sum_r\widehat f(r)^3=\widehat f(0)^3+\sum_{r\ne0}\widehat f(r)^3$ and $\widehat f(0)=\mathbb Ef$. So $|\Lambda_3(f)-(\mathbb Ef)^3|\le\sum_{r\ne0}|\widehat f(r)|^3\le\max_{r\ne0}|\widehat f(r)|\sum_r|\widehat f(r)|^2=\max_{r\ne0}|\widehat f(r)|\,\|f\|_2^2$ by Parseval. (Bounding each term by $\|\widehat f\|_\infty^3$ would be too weak.) $\blacksquare$

:::

::: {#lem-ff-large-coefficient .lemma name="A $3$-AP-free set has a large Fourier coefficient"}

Let $A\subseteq\mathbb F_3^n$ be $3$-AP-free of density $\alpha$ with $3^n\ge2\alpha^{-2}$. Then $|\widehat{1_A}(r)|\ge\alpha^2/2$ for some $r\ne0$.

:::

::: {.proof}

1. All $3$-APs in $A$ are trivial, so $\Lambda_3(1_A)=|A|/3^{2n}=\alpha/3^n$.

2. By @lem-ff-3ap-counting, $\alpha^3-\alpha/3^n\le\max_{r\ne0}|\widehat{1_A}(r)|\cdot\alpha$.

3. As $3^n\ge2\alpha^{-2}$ the left side is at least $\alpha^3/2$, so some $r\ne0$ has $|\widehat{1_A}(r)|\ge\alpha^2/2$. $\blacksquare$

:::

::: {#lem-ff-density-increment-from-fourier .lemma name="Large Fourier coefficient gives a density increment"}

If $|\widehat{1_A}(r)|\ge\delta>0$ for some $r\ne0$, then $A$ has density at least $\alpha+\delta/2$ on some coset of the hyperplane $r^\perp$.

:::

::: {.proof}

1. Let $\alpha_0,\alpha_1,\alpha_2$ be the densities of $A$ on the cosets of $r^\perp$ where $r\cdot x=0,1,2$. Then $\widehat{1_A}(r)=\frac13(\alpha_0+\alpha_1\omega+\alpha_2\omega^2)$ and $\alpha=\frac13(\alpha_0+\alpha_1+\alpha_2)$.

2. Since $1+\omega+\omega^2=0$, $3\delta\le|\sum_j(\alpha_j-\alpha)\omega^j|\le\sum_j|\alpha_j-\alpha|=\sum_j\bigl(|\alpha_j-\alpha|+(\alpha_j-\alpha)\bigr)$, because $\sum_j(\alpha_j-\alpha)=0$.

3. So some $j$ has $|\alpha_j-\alpha|+(\alpha_j-\alpha)\ge\delta$. As $|t|+t$ is $2t$ for $t>0$ and $0$ otherwise, $\alpha_j-\alpha\ge\delta/2$. $\blacksquare$

:::

::: {#cor-ff-increment .corollary name="$3$-AP-free sets have a density increment"}

If $A\subseteq\mathbb F_3^n$ is $3$-AP-free of density $\alpha$ and $3^n\ge2\alpha^{-2}$, then $A$ has density at least $\alpha+\alpha^2/4$ on some affine hyperplane. This is again a $3$-AP-free set in $\mathbb F_3^{n-1}$ (the forbidden pattern is translation invariant).

:::

::: {.proof}

Combine @lem-ff-large-coefficient and @lem-ff-density-increment-from-fourier with $\delta=\alpha^2/2$. $\blacksquare$

:::

::: {.proof name="Proof of @thm-roth-ff (iterating the increment)"}

1. Start with $V_0=\mathbb F_3^n$ and $\alpha_0=\alpha$. While $|V_i|=3^{n-i}\ge2\alpha_i^{-2}$ apply @cor-ff-increment to get an affine subspace $V_{i+1}$ of codimension one more in $V_i$ with $\alpha_{i+1}\ge\alpha_i+\alpha_i^2/4$.

2. The density reaches $2\alpha$ after at most $\lceil4/\alpha\rceil$ steps; after it is at least $2^k\alpha$, doubling again takes at most $\lceil4/(2^{k}\alpha)\rceil$ steps. There are at most $\log_2(1/\alpha)$ doublings, so the number of steps is $m=O(1/\alpha)$.

3. The process stops when $3^{n-m}<2\alpha_m^{-2}\le2\alpha^{-2}$, so $n<m+\log_3(2\alpha^{-2})=O(1/\alpha)$, i.e. $\alpha=O(1/n)$. $\blacksquare$

:::

::: {#rmk-translation-invariance .remark name="Translation invariance"}

The argument needs the pattern to be translation invariant. For $x+y=z$ it fails: $\{x:x_1=2\}$ has density $\frac13$ and no solutions.

:::

::: {#rmk-cap-set-bounds .remark name="Bounds"}

Edel's construction gives cap sets of size $\ge2.21^n$. Bateman–Katz improved the Fourier method to $3^n/n^{1+c}$; the polynomial method (Croot–Lev–Pach, Ellenberg–Gijswijt) then gave $O(2.76^n)$, see the note on the polynomial method. Fourier uniformity does not control $4$-APs: in $\mathbb F_5^n$ the set $\{x:x\cdot x=0\}$ has density $\frac15+o(1)$ and all nontrivial Fourier coefficients $o(1)$, but the wrong number of $4$-APs; Gowers' $U^3$ norm is the right tool.

:::

::: {#fig-roth-in-the-finite-field-model-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.9]
\foreach \i in {0,1,2}{\foreach \j in {0,1,2}{\node[dot] at (\i,\j) {};}}
\foreach \i/\j in {0/0,0/1,1/0,1/1}{\node[hl dot] at (\i,\j) {};}
\draw[faint] (0,-0.4)--(0,2.4); \draw[faint] (1,-0.4)--(1,2.4); \draw[faint] (2,-0.4)--(2,2.4);
\node[tick] at (0,-0.7) {$\alpha_0$}; \node[tick] at (1,-0.7) {$\alpha_1$}; \node[tick] at (2,-0.7) {$\alpha_2$};
\end{tikzpicture}
\end{center}
```

$\mathbb F_3^2$ with a cap set of size $4$ (large dots) and the three cosets of the line $r^\perp$, $r=(1,0)$, on which the densities $\alpha_0,\alpha_1,\alpha_2$ are compared.

:::
