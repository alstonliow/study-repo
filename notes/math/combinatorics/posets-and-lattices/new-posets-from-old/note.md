---
title: "New Posets from Old"
sources: [stanley-ec1-3.2]
requires: [math/combinatorics/posets-and-lattices/linear-extensions]
status: draft
---

<!-- Added 2026-11-30 from Stanley, Enumerative Combinatorics vol. 1 (2nd ed.), Section 3.2, in our own wording; proofs written out in steps. -->

::: {#def-dual-poset .definition name="Dual poset"}

The *dual* $P^*$ of a poset $P$ has the same elements and the reversed order: $x\le_{P^*}y$ iff $y\le_Px$. Its Hasse diagram is that of $P$ turned upside down.

:::

::: {#def-disjoint-union-ordinal-sum .definition name="Disjoint union and ordinal sum"}

Let $P,Q$ be posets on disjoint sets.

- The *disjoint union* $P+Q$ has $x\le y$ iff both lie in $P$ and $x\le_Py$, or both lie in $Q$ and $x\le_Qy$. No element of $P$ is comparable to an element of $Q$.
- The *ordinal sum* $P\oplus Q$ keeps the orders of $P$ and $Q$ and puts every element of $P$ below every element of $Q$.

:::

::: {#prp-poset-product-covers .proposition name="Covers in a product"}

Let $P\times Q$ be the product poset (@def-product-poset), with $(p,q)\le(p',q')$ iff $p\le p'$ and $q\le q'$. Then $(p',q')$ covers $(p,q)$ (@def-cover-hasse) iff either $p=p'$ and $q'$ covers $q$ in $Q$, or $q=q'$ and $p'$ covers $p$ in $P$.

:::

::: {.proof}

1. If $p=p'$ and $q'$ covers $q$, any element strictly between $(p,q)$ and $(p',q')$ would have the form $(p,q'')$ with $q<q''<q'$, which does not exist. The other case is symmetric.

2. Conversely, suppose $(p',q')$ covers $(p,q)$ and $p<p'$ and $q<q'$ hold. Then $(p,q)<(p',q)<(p',q')$ has an element strictly between, a contradiction. So one coordinate is unchanged, say $q=q'$.

3. If $p'$ did not cover $p$ in $P$, there would be $p<p''<p'$ and $(p,q)<(p'',q)<(p',q)$, again a contradiction. $\blacksquare$

:::

::: {#fig-new-posets-from-old-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.1cm,y=1.1cm]
  % chain 2 x chain 3 (product), drawn on a grid
  \foreach \i in {0,1} { \foreach \j in {0,1,2} { \node[dot] (p\i\j) at (\i+0.5*\j, \j+0.5*\i) {}; } }
  \foreach \j in {0,1,2} { \draw (p0\j) -- (p1\j); }
  \foreach \i in {0,1} { \draw (p\i0) -- (p\i1) -- (p\i2); }
  \node[lbl] at (1.2,-0.6) {$[2]\times[3]$};
  % ordinal sum of antichain of 2 and a point
  \begin{scope}[xshift=4.5cm]
    \node[dot] (a) at (0,0) {}; \node[dot] (b) at (1,0) {}; \node[dot] (c) at (0.5,1.2) {};
    \draw (a) -- (c) -- (b);
    \node[lbl] at (0.5,-0.6) {$(1+1)\oplus1$};
  \end{scope}
\end{tikzpicture}
\end{center}
```

Left: the product of a $2$-chain and a $3$-chain, whose Hasse diagram is a grid of covers changing one coordinate (@prp-poset-product-covers). Right: the ordinal sum of a two-element antichain and a point

:::

::: {#prp-boolean-product .proposition name="Boolean lattices are products of chains"}

The Boolean lattice $B_n$ of subsets of $[n]$ is isomorphic to the product of $n$ copies of the $2$-chain $\{0<1\}$.

:::

::: {.proof}

1. Send $A\subseteq[n]$ to its indicator vector $(\chi_A(1),\dots,\chi_A(n))\in\{0,1\}^n$. This is a bijection.

2. $A\subseteq B$ iff $\chi_A(i)\le\chi_B(i)$ for every $i$, which is the order of the product. $\blacksquare$

:::
