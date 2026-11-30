---
title: "The Incidence Algebra of a Poset"
sources: [stanley-ec1-3.6]
requires: [math/discrete/relations/partial-orders, math/linear-algebra/systems/matrix-multiplication]
status: draft
---

<!-- Added 2026-11-30 from Stanley, Enumerative Combinatorics vol. 1 (2nd ed.), Section 3.6, in our own wording; proofs written out in steps. -->

::: {#def-locally-finite-poset .definition name="Intervals and locally finite posets"}

For $s\le t$ in a poset $P$ the *interval* is $[s,t]=\{u:s\le u\le t\}$. The poset is *locally finite* if every interval is finite. Let $\operatorname{Int}(P)$ be the set of intervals, that is of pairs $(s,t)$ with $s\le t$.

:::

::: {#def-incidence-algebra .definition name="Incidence algebra"}

The *incidence algebra* $I(P)$ of a locally finite poset $P$ consists of all functions $f:\operatorname{Int}(P)\to\mathbb{R}$, written $f(s,t)$, with the usual sum and scalar multiples and the *convolution*
$$
(f*g)(s,u)=\sum_{s\le t\le u}f(s,t)\,g(t,u).
$$
The *identity* is $\delta(s,t)=1$ if $s=t$ and $0$ otherwise, and the *zeta function* is $\zeta(s,t)=1$ for all $s\le t$.

:::

::: {#prp-incidence-matrix .proposition name="Convolution is matrix multiplication"}

Let $P$ be finite. Extend $f\in I(P)$ by $f(s,t)=0$ unless $s\le t$ and view it as a $P\times P$ matrix $M_f=[f(s,t)]$. Then $M_{f*g}=M_fM_g$. Hence $I(P)$ is an associative algebra with unit $\delta$. If $P$ is listed in a linear extension (@def-linear-extension), the matrices $M_f$ are upper triangular, and $I(P)$ is the algebra of upper triangular matrices with zero entries wherever $s\not\le t$.

:::

::: {.proof}

1. The matrix product has entries $\sum_uM_f(s,u)M_g(u,t)$. A term is non-zero only if $s\le u\le t$, so this is exactly $(f*g)(s,t)$ for $s\le t$ and $0$ otherwise.

2. Matrix multiplication is associative and has the unit matrix $=M_\delta$.

3. If $s\le t$ then $s$ comes before $t$ in a linear extension, so all non-zero entries lie on or above the diagonal. $\blacksquare$

:::

::: {#prp-zeta-powers .proposition name="Powers of the zeta function"}

For $k\ge1$, $\zeta^k(s,t)$ is the number of *multichains* $s=t_0\le t_1\le\dots\le t_k=t$. In particular $\zeta^2(s,t)=\#[s,t]$ is the number of elements of the interval. The function $(\zeta-\delta)^k(s,t)$ counts the chains $s=t_0<t_1<\dots<t_k=t$ with strict inequalities.

:::

::: {.proof}

1. By induction, $\zeta^{k}(s,u)=\sum_{s\le t\le u}\zeta^{k-1}(s,t)\zeta(t,u)=\sum_{s\le t\le u}\zeta^{k-1}(s,t)$, which counts the multichains of length $k-1$ from $s$ to some $t\le u$ together with the last step $t\le u$.

2. For $\zeta-\delta$ the same recursion is used, and the factor $(\zeta-\delta)(t,u)$ is $1$ exactly when $t<u$. $\blacksquare$

:::

::: {#thm-invertible-incidence .theorem name="Invertibility"}

An element $f\in I(P)$ has a two-sided inverse in $I(P)$ iff $f(t,t)\ne0$ for all $t\in P$. The inverse $g$ satisfies $g(t,t)=1/f(t,t)$ and, for $s<u$,
$$
g(s,u)=-\frac1{f(u,u)}\sum_{s\le t<u}g(s,t)\,f(t,u).
$$

:::

::: {.proof}

1. If $f*g=\delta$ then $f(t,t)g(t,t)=1$, so all $f(t,t)\ne0$.

2. Conversely, assume all $f(t,t)\ne0$. Define $g(s,s)=1/f(s,s)$ and then $g(s,u)$ by the displayed recursion, by induction on $\#[s,u]$. The recursion is equivalent to $(g*f)(s,u)=0$ for $s<u$, so $g*f=\delta$.

3. The same argument from the other side gives a right inverse $g'$ with $f*g'=\delta$, and $g=g*(f*g')=(g*f)*g'=g'$. $\blacksquare$

:::

::: {#exm-incidence-diamond .example name="A small poset"}

Let $P=\{a<b,c<d\}$ with $b,c$ incomparable. In the order $a,b,c,d$,
$$
M_\zeta=\begin{pmatrix}1&1&1&1\\0&1&0&1\\0&0&1&1\\0&0&0&1\end{pmatrix},\qquad
M_{\zeta^2}=\begin{pmatrix}1&2&2&4\\0&1&0&2\\0&0&1&2\\0&0&0&1\end{pmatrix}.
$$
The entry $\zeta^2(a,d)=4$ is the number of elements of $[a,d]$ (@prp-zeta-powers).

:::

::: {#fig-incidence-algebra-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.2cm,y=1.2cm]
  \node[dot,label=below:{$a$}] (a) at (0,0) {};
  \node[dot,label=left:{$b$}] (b) at (-0.8,1) {};
  \node[dot,label=right:{$c$}] (c) at (0.8,1) {};
  \node[dot,label=above:{$d$}] (d) at (0,2) {};
  \draw (a) -- (b) -- (d) -- (c) -- (a);
\end{tikzpicture}
\end{center}
```

The Hasse diagram of the poset in @exm-incidence-diamond

:::
