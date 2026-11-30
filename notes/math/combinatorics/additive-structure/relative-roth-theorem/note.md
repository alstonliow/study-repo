---
title: "Proof of the Relative Roth Theorem"
sources: [mit18225-9.6]
requires: [math/combinatorics/additive-structure/sparse-triangle-counting-lemma, math/combinatorics/fourier-and-roth/roth-in-the-integers]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 9.6, in our own wording; proofs written out in steps. The extension to k-APs only changes notation (hypergraphs). -->

::: {#thm-roth-functional .theorem name="Roth's theorem, functional version"}

For every $\delta>0$ there is $c=c(\delta)>0$ such that every $f:\mathbb Z/N\mathbb Z\to[0,1]$ with $\mathbb Ef\ge\delta$ has $\Lambda_3(f)=\mathbb E_{x,d}f(x)f(x+d)f(x+2d)\ge c$. (It follows from the existence version of Roth's theorem by a supersaturation argument.)

:::

::: {.proof name="Proof of @thm-relative-roth"}

1. *Set up.* Let $p=|S|/N$ and $\nu=p^{-1}1_S$. Let $X=Y=Z=\mathbb Z/N\mathbb Z$ and define $\nu'(x,y)=\nu(2x+y)$, $\nu'(x,z)=\nu(x-z)$, $\nu'(y,z)=\nu(-y-2z)$. The $3$-linear forms condition on $S$ is the one for $\nu'$ in the sense of @def-sparse-counting-setup. Since $N$ is odd, $x\mapsto2x$ is a bijection, so $\|\nu'-1\|_\square=\|\nu-1\|_\square$ (the group cut norm), and by two Cauchy–Schwarz steps (@lem-strong-linear-forms) $\|\nu-1\|_\square\le\varepsilon^{\Omega(1)}$.

2. *Dense model.* Let $A\subseteq S$ with $|A|\ge\delta|S|$ and $f=p^{-1}1_A$, so $0\le f\le\nu$ and $\mathbb Ef\ge\delta$. By the dense model theorem there is $g:\mathbb Z/N\mathbb Z\to[0,1]$ with $\|f-g\|_\square\le\eta$, where $\eta=\eta(\varepsilon)\to0$ as $\varepsilon\to0$. Define $f',g'$ on the tripartite graph in the same way as $\nu'$; then $\|f'-g'\|_\square=\|f-g\|_\square\le\eta$ and $0\le g'\le1$.

3. *Counting.* By the sparse triangle counting lemma, $|t(K_3,f')-t(K_3,g')|\le\eta^{\Omega(1)}$. But $t(K_3,f')=\mathbb E_{x,y,z}f(2x+y)f(x-z)f(-y-2z)=\Lambda_3(f)$ (substituting $a=2x+y$, difference $d=-x-y-z$), and likewise $t(K_3,g')=\Lambda_3(g)$. So $|\Lambda_3(f)-\Lambda_3(g)|\le\eta^{\Omega(1)}$.

4. $\mathbb Eg\ge\mathbb Ef-\eta\ge\delta/2$ for $\varepsilon$ small, so by @thm-roth-functional $\Lambda_3(g)\ge c(\delta/2)$, hence $p^{-3}N^{-2}|\{(x,d):x,x+d,x+2d\in A\}|=\Lambda_3(f)\ge c(\delta/2)/2$.

5. If $A$ were $3$-AP-free the left side would count only trivial progressions: $|A|\le|S|=pN$. Then $p^{-2}N^{-1}\gtrsim_\delta1$, i.e. $p\lesssim_\delta N^{-1/2}$.

6. But the $3$-linear forms condition forces $p\gtrsim N^{-4/11}$: the probability that all $12$ forms take the same value in $S$ is at least $|S|/N^5=p/N^4$ (the lectures' count), while it is $\le(1+\varepsilon)p^{12}$, so $p^{11}\gtrsim N^{-4}$. For large $N$ this contradicts step 5. Hence $A$ contains a nontrivial $3$-AP. $\blacksquare$

:::

::: {#rmk-relative-szemeredi-from-szemeredi .remark name="Generalization"}

The same proof, with $(k-1)$-uniform hypergraphs in place of tripartite graphs, deduces the relative Szemerédi theorem (@thm-relative-szemeredi) from Szemerédi's theorem used as a black box.

:::

::: {#fig-relative-roth-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (a) at (0,0) {$f=p^{-1}1_A\le\nu$}; \node[box] (b) at (4.2,0) {$g\in[0,1]$};
\draw[<->,emph] (a)--(b) node[midway,above,tick] {$\|f-g\|_\square\le\eta$};
\node[box] (c) at (0,-1.6) {$\Lambda_3(f)$}; \node[box] (d) at (4.2,-1.6) {$\Lambda_3(g)\ge c$};
\draw[<->,emph] (c)--(d) node[midway,above,tick] {sparse counting};
\draw[->] (a)--(c); \draw[->] (b)--(d);
\end{tikzpicture}
\end{center}
```

The proof of the relative Roth theorem: compare $A$ with its dense model, count $3$-APs on both sides.

:::
