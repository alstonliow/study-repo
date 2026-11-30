---
title: "Proof of Freiman's Theorem"
sources: [mit18225-7.11]
requires: [math/combinatorics/additive-structure/gap-in-bohr-set, math/combinatorics/additive-structure/ruzsa-modeling-lemma, math/combinatorics/additive-structure/freiman-bounded-exponent]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 7.11, in our own wording; proofs written out in steps. -->

::: {#thm-freiman-proof .theorem name="Freiman's theorem with bounds"}

If $A\subseteq\mathbb Z$ is finite with $|A+A|\le K|A|$ then $A$ is contained in a GAP of dimension at most $e^{K^{C}}$ and volume at most $e^{e^{K^{C}}}|A|$, for an absolute constant $C$. This proves @thm-freiman.

:::

::: {.proof}

1. By Plünnecke, $|8A-8A|\le K^{16}|A|$. Take a prime $N\in[K^{16}|A|,2K^{16}|A|]$ (Bertrand). By the modeling lemma there is $A'\subseteq A$, $|A'|\ge|A|/8$, Freiman $8$-isomorphic to some $B\subseteq\mathbb Z/N\mathbb Z$.

2. $B$ has density $\alpha\ge\frac{|A|}{8N}\ge\frac1{16K^{16}}$. By Bogolyubov, $2B-2B$ contains a Bohr set of dimension $d<256K^{32}$ and width $\frac14$, and by @thm-gap-in-bohr a proper GAP of dimension $\le d$ and volume at least $(4d)^{-d}N$.

3. A Freiman $8$-isomorphism $B\to A'$ induces a Freiman $2$-isomorphism $2B-2B\to2A'-2A'$, and GAPs are preserved by Freiman $2$-isomorphisms. So there is a proper GAP $Q\subseteq2A'-2A'\subseteq2A-2A$ with dimension $\le d$ and $|Q|\ge(4d)^{-d}N$. Hence $|A|\le8|A'|\le8N\le8(4d)^d|Q|$.

4. $Q+A\subseteq3A-2A$, so by Plünnecke $|Q+A|\le K^5|A|\le8K^5(4d)^d|Q|$. By the covering lemma there is $X\subseteq A$, $|X|\le8K^5(4d)^d$, with $A\subseteq X+Q-Q$.

5. $X$ is contained in a GAP of dimension $|X|-1$ and volume $\le2^{|X|-1}$ (two terms in each direction), and $Q-Q$ is a GAP of dimension $d$ and volume $\le2^d|Q|\le2^d|2A-2A|\le2^dK^4|A|$. So $A\subseteq X+Q-Q$ lies in a GAP of dimension at most $|X|-1+d=e^{K^{O(1)}}$ and volume at most $2^{|X|-1+d}K^4|A|=e^{e^{K^{O(1)}}}|A|$. $\blacksquare$

:::

::: {#rmk-freiman-better-bounds .remark name="Improving the bounds"}

Replacing the covering lemma by Chang's more efficient covering lemma (an exercise in the lectures) gives $d(K)=K^{O(1)}$ and $f(K)=e^{K^{O(1)}}$.

:::

::: {#fig-freiman-theorem-proof-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (a) at (0,0) {$A\subseteq\mathbb Z$}; \node[box] (b) at (3.4,0) {$B\subseteq\mathbb Z/N$};
\node[box] (c) at (6.8,0) {$2B-2B\supseteq$ Bohr set}; \node[box] (d) at (6.8,-1.5) {GAP $Q$};
\node[box] (e) at (3.4,-1.5) {$A\subseteq X+Q-Q$}; \node[box] (f) at (0,-1.5) {GAP $\supseteq A$};
\draw[->,emph] (a)--(b) node[midway,above,tick] {modeling};
\draw[->,emph] (b)--(c) node[midway,above,tick] {Bogolyubov};
\draw[->,emph] (c)--(d) node[midway,right,tick] {Minkowski};
\draw[->,emph] (d)--(e) node[midway,below,tick] {covering};
\draw[->,emph] (e)--(f);
\end{tikzpicture}
\end{center}
```

The proof chain: model in a cyclic group, find a Bohr set, extract a GAP, cover.

:::
