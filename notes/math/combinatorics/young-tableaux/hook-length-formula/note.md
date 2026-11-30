---
title: "The Hook Length Formula"
sources: [mit18212-3, mit18212-5]
requires: [math/combinatorics/young-tableaux/young-diagrams-and-tableaux]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 3 and 5, in our own wording. The proof is in the next note. -->

::: {#def-hook .definition name="Hook length"}

For a box $x=(i,j)$ of $\lambda$ the *arm* is the number of boxes to its right in the row, the *leg* the number of boxes below it in the column, and the *hook length* is
$$
h(x)=\text{arm}+\text{leg}+1=\lambda_i-j+\lambda'_j-i+1 .
$$
Put $H(\lambda)=\prod_{x\in\lambda}h(x)$.

:::

::: {#fig-hook-length-formula-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[hl cell] (0.00,-0.55) rectangle (0.55,0.00);
\node[lab] at (0.28,-0.28) {$6$};
\draw[hl cell] (0.55,-0.55) rectangle (1.10,0.00);
\node[lab] at (0.83,-0.28) {$4$};
\draw[hl cell] (1.10,-0.55) rectangle (1.65,0.00);
\node[lab] at (1.38,-0.28) {$3$};
\draw[hl cell] (1.65,-0.55) rectangle (2.20,0.00);
\node[lab] at (1.93,-0.28) {$1$};
\draw[hl cell] (0.00,-1.10) rectangle (0.55,-0.55);
\node[lab] at (0.28,-0.83) {$4$};
\draw[cell frame] (0.55,-1.10) rectangle (1.10,-0.55);
\node[lab] at (0.83,-0.83) {$2$};
\draw[cell frame] (1.10,-1.10) rectangle (1.65,-0.55);
\node[lab] at (1.38,-0.83) {$1$};
\draw[hl cell] (0.00,-1.65) rectangle (0.55,-1.10);
\node[lab] at (0.28,-1.38) {$1$};
\end{tikzpicture}
\end{center}
```

The hook lengths of the shape $(4,3,1)$. The highlighted boxes form the hook of the box $(1,1)$: the box itself, its arm of $3$ boxes and its leg of $2$ boxes, so $h(1,1)=6$.

:::

::: {#thm-hook-length .theorem name="Hook length formula (Frame, Robinson, Thrall)"}

The number of standard Young tableaux of shape $\lambda\vdash n$ is
$$
f^\lambda=\frac{n!}{\prod_{x\in\lambda}h(x)}=\frac{n!}{H(\lambda)}.
$$

:::

A proof by a random walk is in @sec-math-combinatorics-young-tableaux-hook-walk.

::: {#exm-hook-length-32 .example name="Shape (3,2)"}

The hook lengths are $4,3,1$ in the first row and $2,1$ in the second, so $f^{(3,2)}=\dfrac{5!}{4\cdot3\cdot1\cdot2\cdot1}=5$, as in @exm-syt-32.

:::

::: {#exm-hook-length-catalan .example name="Two rows give Catalan numbers"}

For $\lambda=(n,n)$ the hook lengths are $n+1,n,\dots,2$ in the first row and $n,\dots,1$ in the second, so $f^{(n,n)}=\dfrac{(2n)!}{(n+1)!\,n!}=\dfrac1{n+1}\binom{2n}{n}$, in agreement with @thm-syt-two-rows.

:::

::: {#prp-hook-rectangle .proposition name="Hook identity in a rectangle"}

If $a=(i,j)$, $b=(i,j')$, $c=(i',j)$, $d=(i',j')$ with $i<i'$, $j<j'$ are the corners of a rectangle inside $\lambda$, then $h(a)+h(d)=h(b)+h(c)$.

:::

::: {.proof}

1. Insert $h(i,j)=\lambda_i-j+\lambda'_j-i+1$ into both sides.

2. $h(a)+h(d)-h(b)-h(c)=(\lambda_i-j+\lambda'_j-i)+(\lambda_{i'}-j'+\lambda'_{j'}-i')-(\lambda_i-j'+\lambda'_{j'}-i)-(\lambda_{i'}-j+\lambda'_j-i')$, and all terms cancel. $\blacksquare$

:::
