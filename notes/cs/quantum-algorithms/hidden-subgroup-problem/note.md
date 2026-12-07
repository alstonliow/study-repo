---
title: "The Hidden Subgroup Problem"
sources: [dewolfqc-6]
requires: [cs/quantum-algorithms/simon, cs/quantum-algorithms/shor-period-finding, math/algebra/cosets-and-quotients/lagrange-theorem]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 6, in our own wording. Representation theory is used only for characters of Abelian groups; the non-Abelian Fourier transform and the query-efficient algorithm are described, not proved. Groups, subgroups and cosets as in @def-coset and @thm-lagrange. -->

Simon's problem and period-finding have the same shape: a function that is constant exactly on the cosets of a hidden subgroup. The same Fourier-sampling algorithm solves all such problems over Abelian groups, including discrete logarithm.

::: {#def-hsp .definition name="Hidden subgroup problem"}

Given a known group $G$ and a function $f:G\to S$ for a finite set $S$, such that for some subgroup $H\le G$ we have $f(g)=f(g')$ iff $gH=g'H$ (so $f$ is constant on the cosets of $H$ and distinct on distinct cosets), find $H$, in practice a generating set of $H$. The function $f$ is assumed computable in time polynomial in $\log|G|$.

:::

::: {#exm-hsp-instances .example name="Instances of the hidden subgroup problem"}

1. *Simon's problem:* $G=\mathbb Z_2^n$, $H=\{0,s\}$, $f(x)=f(y)$ iff $x-y\in H$.

2. *Period-finding:* for $f(a)=x^a\bmod N$ with $x\in\mathbb Z_N^*$ of order $r$, $r$ divides $|\mathbb Z_N^*|=\varphi(N)$, so $f$ can be restricted to $G=\mathbb Z_{\varphi(N)}$ and $H=\langle r\rangle=\{0,r,2r,\dots\}$.

3. *Discrete logarithm:* given a generator $\gamma$ of a cyclic group $C$ of size $N$ and $A=\gamma^a\in C$, find $a$. Take $G=\mathbb Z_N\times\mathbb Z_N$ and $f(u,v)=\gamma^uA^{-v}$. For $g_1=(u_1,v_1)$ and $g_2=(u_2,v_2)$ we get $f(g_1)=f(g_2)$ iff $\gamma^{u_1-av_1}=\gamma^{u_2-av_2}$ iff $u_1-u_2\equiv a(v_1-v_2)\pmod N$ iff $g_1-g_2\in\langle(a,1)\rangle$. So $H=\langle(a,1)\rangle$ and finding a generator of $H$ gives $a$.

4. *Graph isomorphism:* for $n$-vertex graphs $\mathcal G_1,\mathcal G_2$ let $\mathcal G$ be their disjoint union on $2n$ vertices, $G=S_{2n}$, $f(\pi)=\pi(\mathcal G)$ and $H=\mathrm{Aut}(\mathcal G)$. If both graphs are connected, $H$ contains a permutation exchanging the two parts iff $\mathcal G_1\cong\mathcal G_2$; otherwise $H=\mathrm{Aut}(\mathcal G_1)\times\mathrm{Aut}(\mathcal G_2)$. This is a *non-Abelian* instance.

:::

::: {#fig-hidden-subgroup-problem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[hl cell] (0.0,0) rectangle (1.0,0.8);
\node[lab] at (0.5,0.4) {$\mathsf a$};
\node[lab, note] at (0.5,-0.3) {$0$};
\draw[cell frame] (1.0,0) rectangle (2.0,0.8);
\node[lab] at (1.5,0.4) {$\mathsf b$};
\node[lab, note] at (1.5,-0.3) {$1$};
\draw[cell frame] (2.0,0) rectangle (3.0,0.8);
\node[lab] at (2.5,0.4) {$\mathsf c$};
\node[lab, note] at (2.5,-0.3) {$2$};
\draw[cell frame] (3.0,0) rectangle (4.0,0.8);
\node[lab] at (3.5,0.4) {$\mathsf d$};
\node[lab, note] at (3.5,-0.3) {$3$};
\draw[hl cell] (4.0,0) rectangle (5.0,0.8);
\node[lab] at (4.5,0.4) {$\mathsf a$};
\node[lab, note] at (4.5,-0.3) {$4$};
\draw[cell frame] (5.0,0) rectangle (6.0,0.8);
\node[lab] at (5.5,0.4) {$\mathsf b$};
\node[lab, note] at (5.5,-0.3) {$5$};
\draw[cell frame] (6.0,0) rectangle (7.0,0.8);
\node[lab] at (6.5,0.4) {$\mathsf c$};
\node[lab, note] at (6.5,-0.3) {$6$};
\draw[cell frame] (7.0,0) rectangle (8.0,0.8);
\node[lab] at (7.5,0.4) {$\mathsf d$};
\node[lab, note] at (7.5,-0.3) {$7$};
\draw[hl cell] (8.0,0) rectangle (9.0,0.8);
\node[lab] at (8.5,0.4) {$\mathsf a$};
\node[lab, note] at (8.5,-0.3) {$8$};
\draw[cell frame] (9.0,0) rectangle (10.0,0.8);
\node[lab] at (9.5,0.4) {$\mathsf b$};
\node[lab, note] at (9.5,-0.3) {$9$};
\draw[cell frame] (10.0,0) rectangle (11.0,0.8);
\node[lab] at (10.5,0.4) {$\mathsf c$};
\node[lab, note] at (10.5,-0.3) {$10$};
\draw[cell frame] (11.0,0) rectangle (12.0,0.8);
\node[lab] at (11.5,0.4) {$\mathsf d$};
\node[lab, note] at (11.5,-0.3) {$11$};
\node[lab, anchor=east] at (-0.2,0.4) {$f(g)$};
\node[lab, anchor=east] at (-0.2,-0.3) {$g$};
\end{tikzpicture}
\end{center}
```

$G=\mathbb Z_{12}$ with hidden subgroup $H=\{0,4,8\}$: $f$ takes a different value (a letter) on each of the four cosets $s+H$. The highlighted cells form the coset $H$.

:::

## Abelian groups

::: {#def-character .definition name="Characters and the dual group"}

A *character* of a finite Abelian group $G\cong\mathbb Z_{N_1}\times\cdots\times\mathbb Z_{N_\ell}$ is a homomorphism $\chi:G\to\{z\in\mathbb C:|z|=1\}$. The characters are $\chi_g(h)=\prod_{i}e^{2\pi ig_ih_i/N_i}$ for $g\in G$ (written additively), form a group $\widehat G\cong G$ under pointwise multiplication, and the *quantum Fourier transform of $G$* is the tensor product of the transforms $F_{N_i}$; it maps $|g\rangle$ to $|\chi_g\rangle=\frac1{\sqrt{|G|}}\sum_h\chi_g(h)|h\rangle$. For $H\le G$ put

$$
H^\perp=\{g\in G:\chi_g(h)=1\text{ for all }h\in H\}.
$$

:::

For $\mathbb Z_2^n$ the transform is $H^{\otimes n}$ and $\chi_g(h)=(-1)^{g\cdot h}$. The key orthogonality fact: $\sum_{h\in H}\chi_g(h)=|H|$ if $g\in H^\perp$ and $0$ otherwise (if $\chi_g(h_0)\ne1$ for some $h_0\in H$, multiplying the sum by $\chi_g(h_0)$ permutes its terms, so the sum is $0$).

::: {#thm-abelian-hsp .theorem name="Standard algorithm for the Abelian hidden subgroup problem"}

Let $G$ be a finite Abelian group and $f$ as in @def-hsp. The following procedure outputs a uniformly random element of $H^\perp$, and $O(\log|G|)$ repetitions yield $H$ with high probability (given an efficient quantum Fourier transform for $G$ and an efficient circuit for $f$).

1. Start with $|0\rangle|0\rangle$ and create $\frac1{\sqrt{|G|}}\sum_{g\in G}|g\rangle|0\rangle$.
2. Compute $f$: $\frac1{\sqrt{|G|}}\sum_g|g\rangle|f(g)\rangle$.
3. Measure the second register. The first collapses to a coset state $\frac1{\sqrt{|H|}}\sum_{h\in H}|s+h\rangle$ for an unknown $s$.
4. Apply the quantum Fourier transform of $G$ and measure.

:::

::: {.proof}

1. After step 4 the state is $\frac1{\sqrt{|H|}}\sum_{h}|\chi_{s+h}\rangle=\frac1{\sqrt{|H||G|}}\sum_{g\in G}\sum_{h\in H}\chi_{s+h}(g)|g\rangle$.

2. Since $\chi_{s+h}(g)=\chi_s(g)\chi_h(g)=\chi_s(g)\chi_g(h)$, the inner sum is $\chi_s(g)\sum_h\chi_g(h)$, which equals $\chi_s(g)|H|$ if $g\in H^\perp$ and $0$ otherwise.

3. So the final state is $\sqrt{|H|/|G|}\sum_{g\in H^\perp}\chi_s(g)|g\rangle$. The phases $\chi_s(g)$ have modulus $1$, so every $g\in H^\perp$ is seen with probability $|H|/|G|$; as the state has norm 1, $|H^\perp|=|G|/|H|$.

4. *Repetition.* Let $K$ be the subgroup generated by the samples so far. If $K\ne H^\perp$, then $K$ has index at least $2$ in $H^\perp$ and a new sample falls outside $K$ with probability at least $\frac12$, at least doubling $|K|$. After an expected $O(\log|G|)$ samples $K=H^\perp$.

5. *Recovering $H$.* $H\subseteq(H^\perp)^\perp$, and $|(H^\perp)^\perp|=|G|/|H^\perp|=|H|$ by step 3 applied to $H^\perp$, so $H=(H^\perp)^\perp$, computed from the equations $\chi_g(h)=1$ for $g\in H^\perp$ (linear equations over the $\mathbb Z_{N_i}$).

:::

Each sample $g\in H^\perp$ is a linear constraint on $H$.

1. *Simon.* $H^\perp=\{g:g\cdot s=0\}$, and the algorithm is Simon's: samples give $n-1$ independent equations (@thm-simon).
2. *Period-finding.* $H^\perp=\{\chi_b:br/\varphi(N)\in\mathbb Z\}$, so $b$ is a multiple $c\varphi(N)/r$. The unknown $\varphi(N)$ is replaced by a power of $2$ and the problem handled by continued fractions: this is Shor's algorithm (@thm-shor-period-finding).
3. *Discrete log.* $H^\perp=\{\chi_{(c,-ac)}:c\in\mathbb Z_N\}$, because $\chi_{(u,v)}(a,1)=e^{2\pi i(ua+v)/N}=1$ iff $ua+v\equiv0\pmod N$. A sample $(c,-ac)$ with $c$ invertible mod $N$ gives $a=-(-ac)c^{-1}$ (an exercise).

The same approach extends to infinite groups such as $\mathbb Z$ and $\mathbb R^d$ (Pell's equation, number-field computations).

## Non-Abelian groups

For non-Abelian $G$ one can still form coset states by steps 1–3 and apply a Fourier transform $|g\rangle\mapsto\sum_{\rho\in\widehat G}\sqrt{\dim\rho/|G|}\,|\rho\rangle\sum_{i,j}\rho(g)_{ij}|i,j\rangle$ over the irreducible representations $\rho$, which is unitary because $|G|=\sum_\rho(\dim\rho)^2$. It can be implemented efficiently for $S_{2n}$, but measuring the result does not give enough information about $H=\mathrm{Aut}(\mathcal G)$, and no efficient algorithm for graph isomorphism along these lines is known; efficient algorithms exist only for special cases (normal, solvable or nil-2 subgroups).

There is, however, a *query-efficient* algorithm (Ettinger, Høyer, Knill). Steps 1–3 repeated $m$ times give a tensor product $|\psi_H\rangle$ of $m$ coset states. For different candidate subgroups $H\ne H'$ these are almost orthogonal, $|\langle\psi_H|\psi_{H'}\rangle|$ being exponentially small in $m$. There are at most $\binom{|G|}{\log|G|}\le2^{(\log|G|)^2}$ candidates, since $H$ has a generating set of at most $\log|G|$ elements, so $m=O(\log^2|G|)$ copies suffice to define a POVM $\{E_H\}$ that identifies $H$ with probability at least $2/3$ (the construction is the subject of an exercise). It uses only $O(\log^2|G|)$ evaluations of $f$, but the POVM may need exponential time.
