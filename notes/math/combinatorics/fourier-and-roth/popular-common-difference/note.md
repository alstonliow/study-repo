---
title: "Roth's Theorem with a Popular Common Difference"
sources: [mit18225-6.7]
requires: [math/combinatorics/fourier-and-roth/arithmetic-regularity-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 6.7, in our own wording; proofs written out in steps. -->

::: {#thm-popular-difference-ff .theorem name="Popular common difference in $\mathbb F_3^n$ (Green)"}

For all $\varepsilon>0$ there is $n_0(\varepsilon)$ such that for $n\ge n_0$ and every $A\subseteq\mathbb F_3^n$ of density $\alpha$ there is $y\ne0$ with $|\{x:x,x+y,x+2y\in A\}|\ge(\alpha^3-\varepsilon)3^n$, the number one expects for a random set of density $\alpha$. In particular every $3$-AP-free subset of $\mathbb F_3^n$ has size $o(3^n)$.

:::

::: {#rmk-popular-not-average .remark name="A popular difference is needed"}

The statement is about one good $y$: it is false that the *average* number over all $y$ is at least $(\alpha^3-o(1))3^n$ (an exercise in the lectures). Only a popular difference, found by regularity, exists.

:::

::: {#thm-3ap-common-difference-subspace .theorem name="$3$-APs with common difference in a subspace"}

For every $\varepsilon>0$ there is $M$ such that for every $A\subseteq\mathbb F_3^n$ of density $\alpha$ there is a subspace $W$ of codimension at most $M$ with
$$
|\{(x,y)\in\mathbb F_3^n\times W:x,x+y,x+2y\in A\}|\ge(\alpha^3-\varepsilon)3^n|W|.
$$

:::

::: {.proof}

1. By @thm-arithmetic-regularity there is $W$ of codimension $\le M(\varepsilon)$ such that $A$ is $\varepsilon$-uniform on all but an $\varepsilon$-fraction of $W$-cosets.

2. On a coset $u+W$ where $A$ is $\varepsilon$-uniform, with density $\alpha_u$, the counting lemma (@lem-ff-3ap-counting, applied inside $u+W$) gives at least $(\alpha_u^3-\varepsilon)|W|^2$ triples $(x,y)\in(u+W)\times W$.

3. Summing over the good cosets, and using that the bad cosets are an $\varepsilon$-fraction and $\mathbb E_u\alpha_u^3\ge(\mathbb E_u\alpha_u)^3=\alpha^3$ (convexity), the total is at least $(1-\varepsilon)(\alpha^3-\varepsilon)3^n|W|$; replace $\varepsilon$ by $2\varepsilon$. $\blacksquare$

:::

::: {.proof name="Proof of @thm-popular-difference-ff"}

1. Take $W$ from @thm-3ap-common-difference-subspace and $n_0=M+\log_3(1/\varepsilon)$, so $|W|\ge1/\varepsilon$ for $n\ge n_0$.

2. Trivial progressions ($y=0$) contribute at most $|A|\le3^n\le\varepsilon3^n|W|$ to the count, so $(\alpha^3-2\varepsilon)3^n|W|\le|\{(x,y):y\in W\setminus\{0\},\dots\}|$.

3. By averaging over the $|W|-1$ nonzero $y$ there is a $y\in W\setminus\{0\}$ with at least $(\alpha^3-2\varepsilon)3^n$ progressions. $\blacksquare$

:::

::: {#thm-popular-difference-others .theorem name="Popular differences elsewhere"}

The analogous statements hold (with tower-type $N_0(\varepsilon)$) for finite abelian groups of odd order (Green, using Bohr sets), for subsets of $[N]$ (Green; Tao's proof via Bohr sets), and for $4$-APs in $[N]$ with $\alpha^4$ (Green–Tao, quadratic Fourier analysis). Surprisingly, for $5$-APs it fails (Bergelson–Host–Kra with Ruzsa): for $0<\alpha<\frac12$ there are $A\subseteq[N]$ of density $\ge\alpha$ in which every nonzero difference has at most $\alpha^{c\log(1/\alpha)}N$ progressions, by a modified Behrend construction.

:::

::: {#rmk-popular-bounds .remark name="Bounds"}

The proof gives $n_0=\mathrm{tower}(\varepsilon^{-O(1)})$. Fox–Pham (finite fields) and Fox–Pham–Zhao (integers) showed $\mathrm{tower}(\Theta(\log(1/\varepsilon)))$ is the truth, the first regularity application with a provably tower-type bound.

:::

::: {#fig-popular-common-difference-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0,0) rectangle (6,0.6);
\foreach \x in {0.8,2.3,3.8}{\node[hl dot] at (\x,0.3) {};}
\draw[->,emph] (0.8,0.9) to[bend left=25] node[above,tick] {$y$} (2.3,0.9);
\draw[->,emph] (2.3,0.9) to[bend left=25] node[above,tick] {$y$} (3.8,0.9);
\node[tick] at (3,-0.4) {one difference $y\in W\setminus\{0\}$ with $\ge(\alpha^3-\varepsilon)3^n$ progressions};
\end{tikzpicture}
\end{center}
```

A $3$-AP $x,x+y,x+2y$ with popular difference $y$.

:::
