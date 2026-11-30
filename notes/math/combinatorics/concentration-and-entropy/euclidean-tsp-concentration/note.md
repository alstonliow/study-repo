---
title: "Concentration of the Euclidean Travelling Salesman Tour"
sources: [mit18226-9]
requires: [math/combinatorics/concentration-and-entropy/talagrand-inequality]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 9, Section 9.6, in our own wording; proofs written out in steps. -->

For points $x_1,\dots,x_n\in[0,1]^2$ let $L(x_1,\dots,x_n)$ be the length of the shortest closed tour through them. Computing $L$ is NP-hard, although a $(1+\varepsilon)$-approximation exists in polynomial time (Arora 1998). Let $L_n$ be the value for $n$ i.i.d. uniform points. Then $E[L_n]=\Theta(\sqrt n)$, and $L_n/\sqrt n$ converges to a constant (Beardwood–Halton–Hammersley 1959). We study the fluctuations.

::: {#lem-tsp-monotone .lemma name="Adding a point"}

For $S\subseteq[0,1]^2$ and $x\in[0,1]^2$, $L(S)\le L(S\cup\{x\})\le L(S)+2\operatorname{dist}(x,S)$.

:::

::: {.proof}

1. The first inequality holds because shortcutting a tour through $S\cup\{x\}$ past $x$ does not lengthen it (triangle inequality).

2. For the second, let $y$ be the point of $S$ nearest to $x$ and take an optimal tour of $S$; on reaching $y$ make an excursion $y\to x\to y$ of length $2\operatorname{dist}(x,S)$. $\blacksquare$

:::

By bounded differences, changing one point changes $L_n$ by $O(1)$, so $L_n$ is $O(\sqrt n)$-subGaussian, which is trivial since $L_n\approx\sqrt n$. Both methods below do much better.

::: {#lem-tsp-nearest .lemma name="Distance to a random sample"}

If $S$ is a set of $k$ i.i.d. uniform points in $[0,1]^2$ and $y\in[0,1]^2$ is fixed, then $E[\operatorname{dist}(y,S)]=O(1/\sqrt k)$.

:::

::: {.proof}

$E[\operatorname{dist}(y,S)]=\int_0^{\sqrt2}\Pr(\operatorname{dist}(y,S)\ge t)\,dt=\int_0^{\sqrt2}\bigl(1-\operatorname{area}(B(y,t)\cap[0,1]^2)\bigr)^k\,dt\le\int_0^\infty e^{-\Omega(kt^2)}\,dt=O(1/\sqrt k)$, since the quarter-disc inside the square has area $\ge\pi t^2/4$. $\blacksquare$

:::

::: {#thm-tsp-azuma .theorem name="Martingale bound (Rhee–Talagrand 1987)"}

$L_n$ is $O(\sqrt{\log n})$-subGaussian: $\Pr(|L_n-E[L_n]|\ge t)\le2\exp(-ct^2/\log n)$.

:::

::: {.proof}

1. Let $Z_i=E[L_n\mid x_1,\dots,x_i]$ be the Doob martingale.

2. *Claim:* for fixed $x_1,\dots,x_{i-1}$ the function $Z_i$ changes by $O(1/\sqrt{n-i+1})$ when $x_i$ is replaced by another point. By @lem-tsp-monotone, $L(x_1,\dots,x_i,\dots,x_n)\le L(\dots,x_i',\dots)+2\operatorname{dist}(x_i,\{x_{i+1},\dots,x_n\})$ (dropping the point $x_i'$ and adding $x_i$). Taking expectation over $x_{i+1},\dots,x_n$ and using @lem-tsp-nearest, the change is $O(1/\sqrt{n-i})$ for $i<n$ and $O(1)$ for $i=n$.

3. Hence $|Z_i-Z_{i-1}|\lesssim1/\sqrt{n-i+1}$, and $\sum_ic_i^2\lesssim\sum_{i=1}^n\frac1{n-i+1}=O(\log n)$.

4. Apply @thm-azuma-doob. $\blacksquare$

:::

The next result removes the logarithm. It uses Talagrand's inequality and a space-filling curve.

::: {#lem-hilbert-holder .lemma name="The Hilbert curve is Hölder-$\tfrac12$ (sketch)"}

The Hilbert space-filling curve $H:[0,1]\to[0,1]^2$ satisfies $|H(s)-H(t)|\lesssim|s-t|^{1/2}$. (It maps each interval $[(i-1)/4^m,i/4^m]$ to a square of side $2^{-m}$; for $s,t$ in adjacent such intervals with $|s-t|=\Theta(4^{-m})$ the images are within $O(2^{-m})$.) The exponent $\frac12$ cannot be improved for a space-filling curve: the images of $k$ intervals of length $1/k$ cover the square, so one image has diameter $\gtrsim1/\sqrt k$.

:::

::: {#lem-space-filling-order .lemma name="Space-filling curve heuristic"}

For any $x_1,\dots,x_n\in[0,1]^2$ there is a permutation $\sigma$ with $\sum_{i=1}^n|x_{\sigma(i)}-x_{\sigma(i+1)}|^2=O(1)$ (indices mod $n$).

:::

::: {.proof}

Order the points as they occur along the Hilbert curve: $x_{\sigma(i)}=H(t_i)$ with $t_1\le\dots\le t_n$. By @lem-hilbert-holder, $|x_{\sigma(i)}-x_{\sigma(i+1)}|^2\lesssim|t_i-t_{i+1}|$, and the sum of these gaps (with the wrap-around) is at most $2$. $\blacksquare$

:::

::: {#thm-tsp-talagrand .theorem name="Sharp concentration (Rhee–Talagrand 1989)"}

$L_n$ is $O(1)$-subGaussian about its mean: $\Pr(|L_n-E[L_n]|\ge t)\le Ce^{-ct^2}$.

:::

::: {.proof}

1. We verify the hypothesis of @thm-talagrand-certificates. For $x=(x_1,\dots,x_n)$ let $\sigma$ be the order of @lem-space-filling-order and let $\alpha_i(x)$ be twice the sum of the lengths of the two edges at $x_i$ in the tour $x_{\sigma(1)},x_{\sigma(2)},\dots$.

2. *Certificate.* For any $y$, take an optimal tour of $y$ and, for every $i$ with $x_i\ne y_i$, make excursions along the two tour edges at $x_i$ so as to visit $x_i$; each new edge is used at most twice. This gives a tour through $x$ of length at most $L(y)+\sum_{i:x_i\ne y_i}\alpha_i(x)$. If $x_i\ne y_i$ for all $i$ then simply $L(x)\le\sum_i|x_{\sigma(i)}-x_{\sigma(i+1)}|=\frac12\sum_i\alpha_i(x)$. So $L(x)\le L(y)+\sum_{x_i\ne y_i}\alpha_i(x)$.

3. *Size.* $\sum_i\alpha_i^2\le4\sum_j\bigl(|x_{\sigma(j)}-x_{\sigma(j+1)}|+|x_{\sigma(j-1)}-x_{\sigma(j)}|\bigr)^2\le8\sum_j\bigl(|x_{\sigma(j)}-x_{\sigma(j+1)}|^2+|x_{\sigma(j-1)}-x_{\sigma(j)}|^2\bigr)=O(1)$ by @lem-space-filling-order.

4. Now apply @thm-talagrand-certificates: $K^2=4\sup_x\sum_i\alpha_i(x)^2=O(1)$, so $L_n$ is $O(1)$-subGaussian about a median, and hence about the mean (the median and mean of a sub-Gaussian variable differ by $O(1)$). $\blacksquare$

:::

::: {#rmk-tsp-1 .remark name="Sharpness and the role of weights"}

Rhee (1991) showed that the sub-Gaussian bound is sharp. It is essential that the weights $\alpha(x)$ depend on $x$; with constant weights one only recovers the bounded differences inequality.

:::

::: {#fig-euclidean-tsp-concentration-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[box] (0,0) rectangle (3,3);
\coordinate (a) at (0.4,0.5); \coordinate (b) at (1.0,2.3); \coordinate (c) at (2.2,2.7);
\coordinate (d) at (2.6,1.4); \coordinate (e) at (1.6,0.4);
\foreach \p in {a,b,c,d,e} { \node[small vertex] at (\p) {}; }
\draw[hl] (a)--(b)--(c)--(d)--(e)--(a);
\end{tikzpicture}
\end{center}
```

A tour through five points of the unit square. Moving one point changes the shortest tour by at most twice its distance to the nearest other point.

:::
