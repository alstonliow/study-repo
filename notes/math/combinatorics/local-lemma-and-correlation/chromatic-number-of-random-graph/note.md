---
title: "The Chromatic Number of a Random Graph"
sources: [mit18226-8]
requires: [math/combinatorics/local-lemma-and-correlation/janson-inequalities, math/combinatorics/probabilistic-method/clique-number-of-random-graph]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 8, Section 8.3, in our own wording; proofs written out in steps. -->
<!-- TODO: lem-alpha-lower-tail states the Janson parameters mu and Delta for k-cliques without the full computation (the lecture omits it too); write out the termwise estimate of Delta. -->

Since $G(n,\frac12)$ and its complement have the same distribution, $\alpha(G(n,\tfrac12))\sim2\log_2n$ whp (@thm-clique-two-point). Each colour class is an independent set, so $\chi(G)\ge|V|/\alpha(G)$ and $\chi(G(n,\frac12))\ge(1+o(1))\,n/(2\log_2n)$ whp. This is asymptotically sharp.

::: {#thm-bollobas-chromatic .theorem name="Chromatic number of $G(n,\frac12)$ (Bollobás 1988)"}

With probability $1-o(1)$, $\chi(G(n,\tfrac12))\sim n/(2\log_2n)$.

:::

The lower bound is above. For the upper bound we colour greedily by removing independent sets of size about $2\log_2n$. After the first removal the rest of the graph is no longer distributed as $G(n,\frac12)$, since the removed set depended on the graph; so we need a statement about every large vertex subset, and union bounds over exponentially many subsets require an exponentially small failure probability, which Janson's inequality provides.

::: {#lem-alpha-lower-tail .lemma name="Independence number lower tail"}

Let $k_0=k_0(n)$ be the largest integer $k$ with $\binom nk2^{-\binom k2}\ge1$. Then $\Pr\bigl(\alpha(G(n,\tfrac12))<k_0-3\bigr)\le e^{-n^{2-o(1)}}$.

:::

::: {.proof}

1. By complementation it is enough to bound $\Pr(\omega<k_0-3)$. Let $\mu_k=\binom nk2^{-\binom k2}$ be the expected number of $k$-cliques. For $k\sim2\log_2n$, $\mu_{k+1}/\mu_k=\frac{n-k}{k+1}2^{-k}=n^{-1+o(1)}$.

2. Let $k=k_0-3$ and let $X$ count $k$-cliques, fitting @def-janson-setup with the edge set of $K_n$ as ground set. Then $\mu=\mu_k\ge n^{3-o(1)}$ since $\mu_{k_0}\ge1$.

3. A direct (omitted) estimate of the overlapping pairs gives $\Delta\sim\mu^2k^4/n^2=n^{4-o(1)}$, so $\Delta>\mu$ for large $n$.

4. Janson II gives $\Pr(\omega<k)=\Pr(X=0)\le e^{-\mu^2/(2\Delta)}=e^{-n^{2-o(1)}}$. $\blacksquare$

:::

::: {.proof}

*Proof of @thm-bollobas-chromatic (upper bound).*

1. Let $m=n/(\log n)^2$. For a fixed $m$-set $S$ of vertices, $G[S]\sim G(m,\frac12)$. By @lem-alpha-lower-tail with $k=k_0(m)-3\sim2\log_2n$, $\Pr(\alpha(G[S])<k)\le e^{-m^{2-o(1)}}=e^{-n^{2-o(1)}}$.

2. There are $\binom nm<2^n$ such sets, so by the union bound, whp: *every $m$-vertex subset contains an independent set of size $k$* $(\ast)$.

3. Assume $(\ast)$. While at least $m$ vertices remain, pick an independent set of size $k$ and give it its own colour; remove it. Then colour each of the fewer than $m$ remaining vertices with a new colour.

4. The number of colours used is at most $n/k+m\sim n/(2\log_2n)$. $\blacksquare$

:::

::: {#rmk-chromatic-number-of-random-graph-1 .remark name="Further results"}

In the next chapter martingale methods show that $\chi(G(n,p))$ is tightly concentrated without knowing where its mean is. The list chromatic number of $G(n,\frac12)$ is also $(1+o(1))\,n/(2\log_2n)$ whp (a starred exercise in the course).

:::

::: {#fig-chromatic-number-of-random-graph-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[box] (0,0) rectangle (6,0.6);
\foreach \x in {0,1.2,2.4,3.6} { \draw[hl box] (\x,0) rectangle (\x+1.1,0.6); }
\draw[faint] (4.8,0) rectangle (6,0.6);
\node[lab] at (3,-0.5) {independent sets of size $k$ peeled off, then fewer than $m$ vertices left};
\end{tikzpicture}
\end{center}
```

The colouring strategy: peel off colour classes of size $k\sim2\log_2n$ (highlighted) until fewer than $m$ vertices remain (faint block), which get one colour each.

:::
