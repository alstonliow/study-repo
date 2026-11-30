---
title: "Hypergraph Colouring by the Local Lemma, and Compactness"
sources: [mit18226-6]
requires: [math/combinatorics/local-lemma-and-correlation/lovasz-local-lemma, math/combinatorics/probabilistic-method/property-b]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 6, Section 6.2, in our own wording; proofs written out in steps. -->

@thm-m-k-lower says a $k$-uniform hypergraph with fewer than $2^{k-1}$ edges is $2$-colourable. The local lemma gives a local condition instead.

::: {#thm-lll-2-colourable .theorem name="Local condition for $2$-colourability"}

A $k$-uniform hypergraph in which every edge meets at most $e^{-1}2^{k-1}-1$ other edges is $2$-colourable.

:::

::: {.proof}

1. Colour the vertices uniformly at random. Let $A_f$ be the event that the edge $f$ is monochromatic; $\Pr(A_f)=p:=2^{1-k}$.

2. $A_f$ is independent of the events $A_{f'}$ for the edges $f'$ disjoint from $f$ (random variable model). So $d\le e^{-1}2^{k-1}-1$ and $ep(d+1)\le1$.

3. By @thm-lll-symmetric some colouring has no monochromatic edge. $\blacksquare$

:::

::: {#cor-k-regular-2-colourable .corollary name="$k$-regular $k$-uniform hypergraphs"}

For $k\ge9$, every $k$-uniform hypergraph in which every vertex lies in exactly $k$ edges is $2$-colourable.

:::

::: {.proof}

Each edge meets at most $k(k-1)$ others, and $e(k(k-1)+1)2^{1-k}<1$ for $k\ge9$; apply @thm-lll-2-colourable. $\blacksquare$

:::

::: {#rmk-lll-hypergraph-colouring-1 .remark name="Small cases"}

The statement fails for $k=2$ (a triangle) and $k=3$ (the Fano plane) but holds for all $k\ge4$ (Thomassen 1992).

:::

::: {#thm-lll-non-uniform .theorem name="A non-uniform hypergraph"}

Let $H$ be a hypergraph all of whose edges have size at least $3$ and suppose that for every edge $e$,
$$
\sum_{f\ne e,\ f\cap e\ne\emptyset}2^{-|f|}\le\frac18.
$$
Then $H$ is $2$-colourable.

:::

::: {.proof}

1. In a uniform random colouring, $A_e$ (edge $e$ monochromatic) has probability $2^{1-|e|}\le\frac14$.

2. For each $e$, $\sum_{f\ne e,f\cap e\ne\emptyset}\Pr(A_f)=2\sum2^{-|f|}\le\frac14$.

3. The canonical dependency graph joins intersecting edges, so @cor-lll-neighbourhood-sum gives a colouring with no monochromatic edge. $\blacksquare$

:::

::: {#rmk-lll-hypergraph-colouring-2 .remark name="When the symmetric form is too weak"}

In @thm-lll-non-uniform edges of very different sizes (hence probabilities) appear, so no single $p$ and $d$ describe the system; this is the situation in which one needs the general form of the local lemma.

:::

The local lemma applies to finite systems of events. The following compactness argument transfers it to infinite ones.

::: {#lem-lll-compactness .lemma name="Compactness"}

Consider the random variable model with possibly infinitely many events, each depending on finitely many variables, each variable taking finitely many values. If every finite subfamily of events can be avoided simultaneously, then all of the events can be avoided simultaneously.

:::

::: {.proof}

1. The space $\prod_x\Omega_x$ of all assignments (each $\Omega_x$ finite) is compact in the product topology by Tikhonov's theorem.

2. For a finite set $F$ of events let $C_F$ be the set of assignments avoiding all events in $F$. Each event depends on finitely many variables, so $C_F$ is closed, and non-empty by assumption.

3. $C_{F_1}\cap\dots\cap C_{F_\ell}\supseteq C_{F_1\cup\dots\cup F_\ell}\ne\emptyset$, so the closed sets $C_F$ have the finite intersection property. By compactness $\bigcap_FC_F\ne\emptyset$, and any assignment in it avoids every event. $\blacksquare$

:::

::: {#thm-lll-infinite-hypergraph .theorem name="Infinite hypergraphs"}

Let $H$ be a hypergraph on a possibly infinite vertex set in which every edge is finite with at least $k$ vertices and meets at most $d$ other edges. If $e2^{1-k}(d+1)\le1$, then $H$ has a proper $2$-colouring.

:::

::: {.proof}

For every finite vertex set $X$, the symmetric local lemma gives a colouring of $X$ with no monochromatic edge contained in $X$. So every finite set of the bad events can be avoided, and @lem-lll-compactness finishes. $\blacksquare$

:::

::: {#thm-translate-colouring .theorem name="Multicoloured translates (Erdős–Lovász)"}

If $e\bigl(m(m-1)+1\bigr)k\bigl(1-\frac1k\bigr)^m\le1$, then for every $S\subseteq\mathbb R$ with $|S|=m$ there is a $k$-colouring of $\mathbb R$ in which every translate $S+t$ contains all $k$ colours.

:::

::: {.proof}

1. Colour each real independently and uniformly with one of $k$ colours. For each translate $T=S+t$, the event that some colour is missing from $T$ has probability at most $k(1-\frac1k)^m$ (union bound over colours).

2. The event for $T$ depends on the colours of the points of $T$ only. A translate $T$ meets at most $m(m-1)$ other translates, because $x\in T\cap T'$ with $x=s+t=s'+t'$ determines $t'$ from $t$ and the pair $(s,s')$ with $s\ne s'$.

3. By the symmetric local lemma any finite family of these events can be avoided; by @lem-lll-compactness all of them can. $\blacksquare$

:::

::: {#thm-beck-aps .theorem name="Avoiding long arithmetic progressions (Beck 1980)"}

For every $\varepsilon>0$ there are $k_0$ and a $2$-colouring of $\mathbb Z$ with no monochromatic $k$-term arithmetic progression with $k\ge k_0$ and common difference less than $2^{(1-\varepsilon)k}$.

:::

::: {.proof}

1. Colour the integers uniformly at random. For every $k$-AP $P$ ($k\ge k_0$, difference $<2^{(1-\varepsilon)k}$) let $A_P$ be the event that $P$ is monochromatic, with probability $2^{1-k}$. By @lem-lll-compactness it suffices to avoid every finite family. The probabilities depend on $k$, so use the general form (@thm-lll-general).

2. Take $x_P=2^{-(1-\varepsilon/2)k}$ for a $k$-AP $P$. A fixed $k$-AP meets at most $k\ell\,2^{(1-\varepsilon)\ell}$ progressions of length $\ell\ge k_0$ and difference less than $2^{(1-\varepsilon)\ell}$ (choose a point of $P$, a position in the new progression, and a difference).

3. We must check $2^{1-k}\le2^{-(1-\varepsilon/2)k}\prod_{\ell\ge k_0}\bigl(1-2^{-(1-\varepsilon/2)\ell}\bigr)^{k\ell2^{(1-\varepsilon)\ell}}$, i.e. $2^{1-\varepsilon k/2}\le\prod\cdots$.

4. Use $1-x\ge e^{-2x}$ for $x\in[0,\frac12]$. The product is at least $\exp\bigl(-k\sum_{\ell\ge k_0}\ell\,2^{1-\varepsilon\ell/2}\bigr)$. For $k_0=k_0(\varepsilon)$ large the sum is below $\varepsilon/4$, so the product is at least $e^{-\varepsilon k/4}\ge2^{1-\varepsilon k/2}$ for $k\ge k_0$ large.

5. So the general local lemma applies. $\blacksquare$

:::

::: {#rmk-lll-hypergraph-colouring-3 .remark name="Decomposing coverings"}

A family of unit balls is a *$k$-fold covering* of $\mathbb R^d$ if every point lies in at least $k$ balls, and is *decomposable* if it splits into two coverings. Mani-Levitska and Pach (1986) showed that every $33$-fold covering of $\mathbb R^2$ is decomposable, but for every $k$ there is an indecomposable $k$-fold covering of $\mathbb R^3$. Their theorem says an indecomposable $k$-fold covering of $\mathbb R^3$ by open unit balls must cover some point at least $c\,2^{k/3}$ times. The proof applies @thm-lll-infinite-hypergraph to the hypergraph whose vertices are the balls and whose edges are the sets $E_x$ of balls through a point $x$: if every point lies in at most $t$ balls, a fixed edge meets $O(t^3)$ others, because the at most $O(t)$ relevant spheres cut a ball of radius $2$ into $O(t^3)$ regions and $E_x$ is constant on a region.

:::

::: {#fig-lll-hypergraph-colouring-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \x in {0,1,2,3} { \node[small vertex] (v\x) at (\x*1.2,0) {}; }
\draw[hl box] (-0.3,-0.35) rectangle (2.5,0.35);
\draw[box] (1.0,-0.45) rectangle (3.9,0.45);
\node[lab] at (1.8,-0.9) {two intersecting edges};
\end{tikzpicture}
\end{center}
```

Two intersecting hyperedges: the local lemma only needs the number of edges meeting a given edge to be small, here at most $2^{k-1}/e-1$.

:::
