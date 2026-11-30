---
title: "Point-Line Incidences and Elekes' Sum-Product Bound"
sources: [mit18225-8.2]
requires: [math/combinatorics/additive-structure/multiplication-table-problem, math/combinatorics/probabilistic-method/crossing-number-inequality]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 8.2, in our own wording; proofs written out in steps. The crossing number inequality (Theorem 8.2.3 of the lectures) is the existing note on the crossing number inequality and is used by reference; the unit distance exercise is not included. -->

::: {#def-incidences .definition name="Incidences"}

For a finite set $\mathcal P$ of points and a finite set $\mathcal L$ of lines, $I(\mathcal P,\mathcal L)=|\{(p,\ell)\in\mathcal P\times\mathcal L:p\in\ell\}|$.

:::

::: {#prp-incidence-trivial .proposition name="The trivial incidence bound"}

$I(\mathcal P,\mathcal L)\le|\mathcal P||\mathcal L|^{1/2}+|\mathcal L|$, and by duality $I(\mathcal P,\mathcal L)\le|\mathcal L||\mathcal P|^{1/2}+|\mathcal P|$. In particular $n$ points and $n$ lines have $O(n^{3/2})$ incidences, tight over $\mathbb F_q$ (projective plane, $q^2+q+1$ points and lines).

:::

::: {.proof}

Two points determine at most one line, so $|\mathcal P|^2\ge\sum_{\ell}|\mathcal P\cap\ell|(|\mathcal P\cap\ell|-1)\ge\frac{I^2}{|\mathcal L|}-I$ by Cauchy–Schwarz. Solving the quadratic inequality for $I$ gives the claim. This is the $K_{2,2}$-free bound for the incidence graph. $\blacksquare$

:::

::: {#thm-szemeredi-trotter .theorem name="Szemerédi–Trotter theorem"}

For points $\mathcal P$ and lines $\mathcal L$ in $\mathbb R^2$, $I(\mathcal P,\mathcal L)\lesssim|\mathcal P|^{2/3}|\mathcal L|^{2/3}+|\mathcal P|+|\mathcal L|$. In particular $n$ points and $n$ lines have $O(n^{4/3})$ incidences.

:::

::: {.proof}

1. Remove lines with at most one point of $\mathcal P$; they account for at most $|\mathcal L|$ incidences. Assume $I\ge8|\mathcal P|$, else $I\lesssim|\mathcal P|$.

2. Draw the graph $G$ whose vertices are the points and whose edges join consecutive points on each line. A line with $k$ incidences gives $k-1\ge k/2$ edges, so $|E|\ge I/2\ge4|V|$.

3. By the crossing number inequality $\operatorname{cr}(G)\gtrsim|E|^3/|V|^2\gtrsim I^3/|\mathcal P|^2$. Two lines cross in at most one point, so $\operatorname{cr}(G)\le|\mathcal L|^2$.

4. Therefore $I^3\lesssim|\mathcal P|^2|\mathcal L|^2$, i.e. $I\lesssim|\mathcal P|^{2/3}|\mathcal L|^{2/3}$. Add back the discarded terms. $\blacksquare$

:::

::: {#exm-szemeredi-trotter-tight .example name="Tightness"}

$\mathcal P=[k]\times[2k^2]$ and $\mathcal L=\{y=mx+b:m\in[k],b\in[k^2]\}$: every line contains $k$ points of $\mathcal P$, so $I=k^4=\Theta(n^{4/3})$ with $n\approx k^3$. The theorem is false over finite fields, so any proof must use the topology of the plane (Euler's formula inside the crossing number inequality).

:::

::: {#thm-elekes .theorem name="Elekes' sum-product bound"}

For every finite $A\subseteq\mathbb R$, $|A+A||AA|\gtrsim|A|^{5/2}$. Hence $\max\{|A+A|,|AA|\}\gtrsim|A|^{5/4}$.

:::

::: {.proof}

1. Let $\mathcal P=\{(x,y):x\in A+A,\ y\in AA\}$ and $\mathcal L=\{y=a(x-a'):a,a'\in A\}$, so $|\mathcal P|=|A+A||AA|$ and $|\mathcal L|=|A|^2$.

2. The line $y=a(x-a')$ contains the points $(a'+b,ab)\in\mathcal P$ for every $b\in A$, so $I(\mathcal P,\mathcal L)\ge|A||\mathcal L|=|A|^3$.

3. By Szemerédi–Trotter, $|A|^3\lesssim|A+A|^{2/3}|AA|^{2/3}|A|^{4/3}+|\mathcal P|+|\mathcal L|$. The last two terms are lower order since $|\mathcal P|\le|A|^4=|\mathcal L|^2$ and $|\mathcal L|=|A|^2\le|\mathcal P|^2$.

4. Rearranging, $|A+A|^{2/3}|AA|^{2/3}\gtrsim|A|^{5/3}$, i.e. $|A+A||AA|\gtrsim|A|^{5/2}$. $\blacksquare$

:::

::: {#fig-szemeredi-trotter-and-elekes-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.8]
\foreach \i in {0,...,3}{\foreach \j in {0,...,5}{\node[dot] at (\i,\j*0.5) {};}}
\foreach \m/\b in {0/0.5,0.5/0,0.5/1,1/0}{\draw[faint] (-0.3,{\b-0.3*\m}) -- (3.3,{\b+3.3*\m});}
\draw[hl] (-0.3,0.0) -- (3.3,1.8);
\node[tick] at (1.5,-0.7) {many lines pass through many grid points};
\end{tikzpicture}
\end{center}
```

A grid of points and lines of small integer slopes: the extremal configuration for Szemerédi–Trotter.

:::
