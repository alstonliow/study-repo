---
title: "The Ruzsa Modeling Lemma"
sources: [mit18225-7.7]
requires: [math/combinatorics/additive-structure/freiman-homomorphisms, math/discrete/number-theory/modular-arithmetic]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 7.7, in our own wording; proofs written out in steps. Exercises are not included. -->

::: {#prp-modeling-f2 .proposition name="Modeling lemma in $\mathbb F_2^n$"}

If $A\subseteq\mathbb F_2^n$ and $|sA-sA|\le2^m$ then $A$ is Freiman $s$-isomorphic to a subset of $\mathbb F_2^m$.

:::

::: {.proof}

1. For a linear $\phi:\mathbb F_2^n\to\mathbb F_2^m$ the following are equivalent: $\phi|_A$ is a Freiman $s$-isomorphism; $\phi$ is injective on $sA$; $\phi(x)\ne0$ for every nonzero $x\in sA-sA$.

2. For a uniformly random linear $\phi$ each fixed nonzero $x$ has $\phi(x)=0$ with probability $2^{-m}$, and there are $<2^m$ nonzero elements in $sA-sA$, so with positive probability no one is violated. $\blacksquare$

:::

::: {#thm-ruzsa-modeling .theorem name="Ruzsa modeling lemma"}

Let $A\subseteq\mathbb Z$, $s\ge2$, and $|sA-sA|\le N$. Then there is $A'\subseteq A$ with $|A'|\ge|A|/s$ that is Freiman $s$-isomorphic to a subset of $\mathbb Z/N\mathbb Z$.

:::

::: {.proof}

1. Pick a prime $q>\max(sA-sA)$. For $\lambda\in[q-1]$ let $\phi_\lambda:\mathbb Z\to\{0,\dots,q-1\}$ be $x\mapsto\lambda x\bmod q$, taken as an integer representative.

2. Each nonzero $x\in sA-sA$ maps to a uniformly random nonzero residue as $\lambda$ varies, so it is divisible by $N$ with probability at most $1/N$. There are fewer than $N$ nonzero such $x$, so there is $\lambda$ with $N\nmid\phi(x)$ for all nonzero $x\in sA-sA$. Fix it.

3. $x\mapsto\lambda x\bmod q$ is a homomorphism; the lift to $\{0..q-1\}$ is a Freiman $s$-homomorphism on any set of diameter $<q/s$ (@prp-small-diameter). By pigeonhole there is an interval $I$ of diameter $<q/s$ such that $A'=\{a\in A:\phi(a)\in I\}$ has $|A'|\ge|A|/s$.

4. Put $\psi=\phi\bmod N:A'\to\mathbb Z/N\mathbb Z$, a Freiman $s$-homomorphism. Suppose $\psi(a_1)+\dots+\psi(a_s)=\psi(a_1')+\dots+\psi(a_s')$. Then $N\mid y=\sum\phi(a_i)-\sum\phi(a_i')$, and WLOG $0\le y<q$ since $\phi(a_i),\phi(a_i')\in I$.

5. With $x=\sum a_i-\sum a_i'\in sA-sA$, $\phi(x)\equiv y\pmod q$ and both lie in $[0,q)$, so $\phi(x)=y$, divisible by $N$. By step 2, $x=0$. So $\psi$ is a Freiman $s$-isomorphism on $A'$. $\blacksquare$

:::

::: {#rmk-modeling-size .remark name="Use"}

If $|A+A|\le K|A|$ then Plünnecke gives $|sA-sA|\le K^{2s}|A|$; take $N$ a prime in $[K^{2s}|A|,2K^{2s}|A|]$. A large part of $A$ is then modelled in a cyclic group of size comparable to $|A|$, where Fourier analysis is available; the covering lemma later recovers all of $A$.

:::

::: {#fig-ruzsa-modeling-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0)--(6.4,0) node[right,tick] {$\mathbb Z$};
\foreach \x/\y in {0.2/1,0.6/0,1.1/0,1.8/1,3.2/0,3.5/0,4.4/1,5.9/0}{\node[dot] at (\x,0) {};}
\draw[->,emph] (3.2,-0.3)--(3.2,-1.0) node[midway,right,tick] {$\lambda x\bmod q$, then $\bmod N$};
\draw[cell frame] (1.2,-1.9) circle (0.7);
\foreach \a in {0,45,100,150,200,250,300}{\node[dot] at ({1.2+0.7*cos(\a)},{-1.9+0.7*sin(\a)}) {};}
\node[tick] at (3.8,-1.9) {a large part of $A$ sits in $\mathbb Z/N\mathbb Z$};
\end{tikzpicture}
\end{center}
```

A set of integers of very different magnitudes is mapped, after dilation mod a prime, into a cyclic group of comparable size.

:::
