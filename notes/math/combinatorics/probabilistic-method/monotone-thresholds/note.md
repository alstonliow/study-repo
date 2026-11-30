---
title: "Thresholds of Monotone Properties: Existence, Sharp and Coarse"
sources: [mit18226-4]
requires: [math/combinatorics/probabilistic-method/subgraph-thresholds]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 4, Section 4.3, in our own wording; proofs written out in steps. -->

Let $\Omega$ be a finite set and $\Omega_p$ the random subset containing each element independently with probability $p$. A property of subsets of $\Omega$ is *monotone* (increasing) if every superset of a set with the property also has it; it is *non-trivial* if it is neither true nor false for all subsets. For graphs take $\Omega=\binom{[n]}2$ and properties invariant under isomorphism, such as containing a given subgraph, being connected, having a perfect matching, being Hamiltonian, or being non-$3$-colourable.

::: {#def-threshold .definition name="Threshold"}

Let $\mathcal F=\mathcal F(n)$ be a monotone property of subsets of $\Omega=\Omega(n)$. A sequence $q_n$ is a *threshold* for $\mathcal F$ if
$$
\Pr(\Omega_{p_n}\in\mathcal F)\to\begin{cases}0&\text{if }p_n/q_n\to0,\\1&\text{if }p_n/q_n\to\infty.\end{cases}
$$
Two thresholds of the same property differ by at most a constant factor, so one speaks of *the* threshold.

:::

::: {#thm-monotone-probability .theorem name="Monotonicity of the satisfying probability"}

For a non-trivial monotone $\mathcal F$, the map $p\mapsto\Pr(\Omega_p\in\mathcal F)$ is strictly increasing on $[0,1]$.

:::

::: {.proof}

1. Let $0\le p<q\le1$. Give each $x\in\Omega$ an independent uniform number $t_x\in[0,1]$ and put $A=\{x:t_x\le p\}$, $B=\{x:t_x\le q\}$.

2. Then $A\sim\Omega_p$, $B\sim\Omega_q$, and $A\subseteq B$ always. By monotonicity $A\in\mathcal F$ implies $B\in\mathcal F$, so $\Pr(\Omega_p\in\mathcal F)\le\Pr(\Omega_q\in\mathcal F)$.

3. With positive probability all $t_x\in(p,q]$, so $A=\emptyset$ and $B=\Omega$. Non-triviality gives $\emptyset\notin\mathcal F$ and $\Omega\in\mathcal F$ (for a monotone non-trivial property), so the inequality is strict. $\blacksquare$

:::

::: {#lem-multiple-round-exposure .lemma name="Multiple round exposure"}

For $p\in[0,1]$ and an integer $m\ge1$, $\Pr(\Omega_p\notin\mathcal F)\le\Pr(\Omega_{p/m}\notin\mathcal F)^m$.

:::

::: {.proof}

1. Let $Y$ be the union of $m$ independent copies of $\Omega_{p/m}$. Then $Y\sim\Omega_q$ with $1-q=(1-p/m)^m$, so $q\le p$.

2. If $Y\notin\mathcal F$, then by monotonicity none of the $m$ copies lies in $\mathcal F$. So $\Pr(Y\notin\mathcal F)\le\Pr(\Omega_{p/m}\notin\mathcal F)^m$.

3. By @thm-monotone-probability, $\Pr(\Omega_p\notin\mathcal F)\le\Pr(\Omega_q\notin\mathcal F)=\Pr(Y\notin\mathcal F)$. $\blacksquare$

:::

::: {#thm-bollobas-thomason .theorem name="Existence of thresholds (Bollobás–Thomason 1987)"}

Every sequence of non-trivial monotone properties has a threshold.

:::

::: {.proof}

1. By @thm-monotone-probability and continuity (the probability is a polynomial in $p$ going from $0$ to $1$), there is a unique $p_c$ with $\Pr(\Omega_{p_c}\in\mathcal F)=1/2$.

2. Let $\varepsilon>0$ and $m\ge\max\{\ln2/\varepsilon,\log_2(1/\varepsilon)\}$, a number independent of the property. Apply @lem-multiple-round-exposure with $p=p_c$:
$$
\Pr(\Omega_{p_c/m}\notin\mathcal F)\ge\Pr(\Omega_{p_c}\notin\mathcal F)^{1/m}=2^{-1/m}\ge1-\varepsilon.
$$

3. Apply it with $p=mp_c$ (writing $\Omega_t=\Omega$ if $t>1$):
$$
\Pr(\Omega_{mp_c}\notin\mathcal F)\le\Pr(\Omega_{p_c}\notin\mathcal F)^m=2^{-m}\le\varepsilon.
$$

4. Hence for $p_n\le p_{c}/m$ the property fails with probability at least $1-\varepsilon$ (monotonicity in $p$), and for $p_n\ge mp_c$ it holds with probability at least $1-\varepsilon$. So $p_c$ is a threshold. $\blacksquare$

:::

::: {#def-sharp-coarse .definition name="Sharp and coarse thresholds"}

A threshold $r_n$ is *sharp* if for every $\delta>0$: the probability tends to $0$ if $p_n/r_n\le1-\delta$ and to $1$ if $p_n/r_n\ge1+\delta$. It is *coarse* if there are $\varepsilon>0$ and $0<c<C$ with $\Pr(\Omega_{p_n}\in\mathcal F)\in[\varepsilon,1-\varepsilon]$ whenever $c\le p_n/r_n\le C$. Thus the transition window, always of width $O(r_n)$ by @thm-bollobas-thomason, has width $\Theta(r_n)$ for a coarse threshold and $o(r_n)$ for a sharp one.

:::

::: {#exm-triangle-coarse .example name="Triangles: a coarse threshold"}

The threshold of @thm-triangle-threshold is $1/n$. For $np\to c\in(0,\infty)$ the probability of a triangle tends to $1-e^{-c^3/6}$, which increases continuously from $0$ to $1$ with $c$. So the transition window has width $\Theta(1/n)$, comparable to the threshold: coarse. The same holds for every fixed subgraph, with threshold $n^{-1/m(H)}$ (@thm-bollobas-subgraph-threshold).

:::

::: {#exm-isolated-connected .example name="Isolated vertices and connectivity: sharp thresholds"}

Let $p=(\ln n+c_n)/n$. The probability that $G(n,p)$ has no isolated vertex, and also the probability that it is connected, tends to $0$ if $c_n\to-\infty$, to $1$ if $c_n\to\infty$, and to $\exp(-e^{-c})$ if $c_n\to c$. The threshold $(\ln n)/n$ is sharp, with window of width $\Theta(1/n)$, much narrower than $(\ln n)/n$. The sharp connectivity threshold is also in @thm-connectivity-threshold. In fact, in the random graph process that adds edges one at a time, the graph becomes connected exactly when the last isolated vertex disappears, whp (a *hitting time* result); the same holds for perfect matchings.

:::

::: {#rmk-monotone-thresholds-1 .remark name="Friedgut's theorem and open problems"}

Every monotone graph property is "contains some member of a family $\mathcal H$ of graphs". Friedgut's sharp threshold theorem (1999) says roughly that a property with a coarse threshold is close to a local property such as containing a fixed list of subgraphs. A consequence is that every coarse threshold has the form $n^{-\alpha}$ with $\alpha$ rational on each of finitely many infinite subsets of $\mathbb N$; so $(\ln n)/n$, or $n^{-\alpha}$ with $\alpha$ irrational, is automatically sharp. Sharpness can be known without knowing the location: for $k\ge3$ there is a sharp threshold for $G(n,d/n)$ to be $k$-colourable (Achlioptas–Friedgut), though it is unknown that $d_k=\lim d_k(n)$ exists. For Shamir's problem, perfect matchings in the random $3$-uniform hypergraph, the threshold is $\Theta(n^{-2}\ln n)$ (Johansson–Kahn–Vu).

:::

::: {#fig-monotone-thresholds-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1.6cm]
\draw[->] (0,0)--(6.4,0) node[right] {$p$}; \draw[->] (0,0)--(0,1.2);
\draw[faint] (0,1)--(6,1);
\draw[hl] (0.2,0.02) .. controls (2.8,0.02) and (2.9,0.98) .. (3.2,0.98);
\draw[faint] (0.2,0.02) .. controls (3.4,0.1) and (3.5,0.9) .. (6,0.98);
\end{tikzpicture}
\end{center}
```

Schematic probability of the property against $p$: the highlighted curve is a sharp threshold, rising over a narrow window, and the faint curve a coarse one, rising over a window comparable to its location.

:::
